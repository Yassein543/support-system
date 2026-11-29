'use strict';

const crypto = require('node:crypto');
const express = require('express');
const axios = require('axios');
const { neon } = require('@neondatabase/serverless');
const path = require('node:path');

const router = express.Router();
router.use((req, res, next) => { res.set('Cache-Control', 'no-store'); res.set('X-Content-Type-Options', 'nosniff'); next(); });
const PROVIDERS = new Set(['discord', 'google', 'github']);
const MAX_SNAPSHOT_BYTES = 2_400_000;
const BLOCKED_PARTS = new Set(['.git', 'node_modules', '.workspaces', '.vercel', 'dist', 'build']);
const BLOCKED_NAMES = /(^|\/)(\.env(?:\..*)?|credentials?(?:\..*)?|secrets?(?:\..*)?|.*\.(?:pem|p12|pfx|key|keystore))$/i;
const BLOCKED_MEDIA = /\.(?:mp4|m4v|mov|mkv|webm|avi|mp3|m4a|wav|aac|ogg|flac|png|jpe?g|webp|gif|zip|7z|rar|exe|dll|bin)$/i;
const ALLOWED_EXTENSIONS = new Set(['.js','.mjs','.cjs','.ts','.tsx','.jsx','.html','.css','.json','.md','.txt','.yml','.yaml','.xml','.svg','.py','.sh','.bat','.ps1','.sql','.c','.h','.cpp','.hpp','.java','.go','.rs','.toml','.ini','.properties','.example']);
const ALLOWED_DOTFILES = new Set(['.gitignore','.dockerignore']);
const SENSITIVE_CONTENT = /(?:\b(?:DISCORD|BOT|CLIENT|OPENAI|GEMINI|GOOGLE|GITHUB)[A-Z0-9_]*(?:TOKEN|SECRET|API[_-]?KEY)\b\s*["']?\s*[:=]\s*["']?[^\s"',}]{8,}|["'](?:access_token|refresh_token|client_secret|apiKey|privateKey)["']\s*:\s*["'][^"']{8,}|\bmfa\.[A-Za-z0-9_-]{40,}|\b[A-Za-z0-9_-]{24,}\.[A-Za-z0-9_-]{6,}\.[A-Za-z0-9_-]{20,}|\bAIza[0-9A-Za-z_-]{30,}|\bsk-[A-Za-z0-9_-]{20,}|\bgh[pousr]_[A-Za-z0-9]{30,})/i;
const GENERIC_SECRET_VALUE = /["'](?:token|secret|password|api_key|api-key)["']\s*:\s*["'][^"']{12,}|(?:^|\n)\s*(?:TOKEN|SECRET|PASSWORD|API_KEY|ACCESS_TOKEN|CLIENT_SECRET)\s*=\s*["']?[A-Za-z0-9_.\/+\-]{12,}/i;
let sql;
let schemaPromise;
const oauthStartAttempts = new Map();

function database() {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not configured.');
    sql ||= neon(process.env.DATABASE_URL);
    if (!schemaPromise) schemaPromise = (async () => {
        await sql`CREATE TABLE IF NOT EXISTS ys_lab_accounts (
            account_id TEXT PRIMARY KEY,
            email TEXT,
            email_verified BOOLEAN NOT NULL DEFAULT FALSE,
            display_name TEXT NOT NULL DEFAULT '',
            avatar_url TEXT NOT NULL DEFAULT '',
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )`;
        await sql`CREATE UNIQUE INDEX IF NOT EXISTS ys_lab_accounts_verified_email_uq
            ON ys_lab_accounts (LOWER(email)) WHERE email_verified = TRUE AND email IS NOT NULL`;
        await sql`CREATE TABLE IF NOT EXISTS ys_lab_identities (
            provider TEXT NOT NULL,
            provider_user_id TEXT NOT NULL,
            account_id TEXT NOT NULL REFERENCES ys_lab_accounts(account_id) ON DELETE CASCADE,
            email TEXT,
            email_verified BOOLEAN NOT NULL DEFAULT FALSE,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            PRIMARY KEY(provider, provider_user_id)
        )`;
        await sql`CREATE TABLE IF NOT EXISTS ys_lab_oauth_states (
            state_hash TEXT PRIMARY KEY,
            provider TEXT NOT NULL,
            pkce_challenge TEXT NOT NULL,
            return_url TEXT NOT NULL,
            expires_at TIMESTAMPTZ NOT NULL
        )`;
        await sql`CREATE TABLE IF NOT EXISTS ys_lab_auth_codes (
            code_hash TEXT PRIMARY KEY,
            pkce_challenge TEXT NOT NULL,
            account_id TEXT NOT NULL REFERENCES ys_lab_accounts(account_id) ON DELETE CASCADE,
            expires_at TIMESTAMPTZ NOT NULL
        )`;
        await sql`CREATE TABLE IF NOT EXISTS ys_lab_sessions (
            token_hash TEXT PRIMARY KEY,
            account_id TEXT NOT NULL REFERENCES ys_lab_accounts(account_id) ON DELETE CASCADE,
            expires_at TIMESTAMPTZ NOT NULL,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )`;
        await sql`CREATE TABLE IF NOT EXISTS ys_lab_project_snapshots (
            account_id TEXT NOT NULL REFERENCES ys_lab_accounts(account_id) ON DELETE CASCADE,
            project_id TEXT NOT NULL,
            project_name TEXT NOT NULL DEFAULT '',
            snapshot JSONB NOT NULL,
            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            PRIMARY KEY(account_id, project_id)
        )`;
    })().catch(error => { schemaPromise = null; throw error; });
    return schemaPromise.then(() => sql);
}

function digest(value) { return crypto.createHash('sha256').update(String(value)).digest('hex'); }
function randomToken(bytes = 32) { return crypto.randomBytes(bytes).toString('base64url'); }
function publicOrigin() { return (process.env.YS_LAB_AUTH_ORIGIN || 'https://ys-bot.vercel.app').replace(/\/+$/, ''); }
function callbackUri(provider) { return `${publicOrigin()}/api/ys-lab/oauth/${provider}/callback`; }
function isAllowedSourcePath(relative) {
    const base = relative.split('/').at(-1).toLowerCase();
    return ALLOWED_EXTENSIONS.has(path.posix.extname(base)) || ALLOWED_DOTFILES.has(base);
}
function safeAvatarUrl(value) {
    try {
        const url = new URL(String(value || ''));
        const host = url.hostname.toLowerCase();
        if (url.protocol !== 'https:' || !(host === 'cdn.discordapp.com' || host === 'avatars.githubusercontent.com' || host.endsWith('.googleusercontent.com'))) return '';
        return url.toString().slice(0, 700);
    } catch { return ''; }
}
function providerConfig(provider) {
    const prefix = `YS_LAB_${provider.toUpperCase()}`;
    const clientId = process.env[`${prefix}_CLIENT_ID`];
    const clientSecret = process.env[`${prefix}_CLIENT_SECRET`];
    return clientId && clientSecret ? { clientId, clientSecret, redirectUri: callbackUri(provider) } : null;
}
function validLocalReturnUrl(value) {
    try {
        const url = new URL(String(value || ''));
        return ['http:', 'https:'].includes(url.protocol) && ['127.0.0.1', 'localhost'].includes(url.hostname)
            && Number(url.port) >= 1024 && Number(url.port) <= 65535 && url.pathname === '/api/ys-account/callback';
    } catch { return false; }
}

async function getProviderIdentity(provider, code) {
    const config = providerConfig(provider);
    if (!config) throw new Error('OAuth provider is not configured.');
    if (provider === 'discord') {
        const token = await axios.post('https://discord.com/api/oauth2/token', new URLSearchParams({
            client_id: config.clientId, client_secret: config.clientSecret, grant_type: 'authorization_code',
            code, redirect_uri: config.redirectUri
        }), { headers: { 'content-type': 'application/x-www-form-urlencoded' }, timeout: 12000 });
        const user = await axios.get('https://discord.com/api/users/@me', { headers: { authorization: `Bearer ${token.data.access_token}` }, timeout: 12000 });
        return { id: String(user.data.id), name: user.data.global_name || user.data.username || 'Discord user', email: user.data.email || null,
            emailVerified: Boolean(user.data.verified && user.data.email), avatar: user.data.avatar ? `https://cdn.discordapp.com/avatars/${user.data.id}/${user.data.avatar}.png` : '' };
    }
    if (provider === 'google') {
        const token = await axios.post('https://oauth2.googleapis.com/token', new URLSearchParams({
            client_id: config.clientId, client_secret: config.clientSecret, grant_type: 'authorization_code',
            code, redirect_uri: config.redirectUri
        }), { headers: { 'content-type': 'application/x-www-form-urlencoded' }, timeout: 12000 });
        const user = await axios.get('https://openidconnect.googleapis.com/v1/userinfo', { headers: { authorization: `Bearer ${token.data.access_token}` }, timeout: 12000 });
        return { id: String(user.data.sub), name: user.data.name || user.data.email || 'Google user', email: user.data.email || null,
            emailVerified: Boolean(user.data.email_verified), avatar: user.data.picture || '' };
    }
    const token = await axios.post('https://github.com/login/oauth/access_token', {
        client_id: config.clientId, client_secret: config.clientSecret, code, redirect_uri: config.redirectUri
    }, { headers: { accept: 'application/json' }, timeout: 12000 });
    const headers = { authorization: `Bearer ${token.data.access_token}`, accept: 'application/vnd.github+json', 'user-agent': 'YS-Bot-Lab' };
    const [user, emails] = await Promise.all([
        axios.get('https://api.github.com/user', { headers, timeout: 12000 }),
        axios.get('https://api.github.com/user/emails', { headers, timeout: 12000 })
    ]);
    const email = (emails.data || []).find(item => item.primary && item.verified) || (emails.data || []).find(item => item.verified);
    return { id: String(user.data.id), name: user.data.name || user.data.login || 'GitHub user', email: email?.email || null,
        emailVerified: Boolean(email), avatar: user.data.avatar_url || '' };
}

async function saveAccount(provider, identity) {
    const db = await database();
    const email = identity.emailVerified && identity.email ? String(identity.email).slice(0, 320) : null;
    const emailVerified = Boolean(email);
    const displayName = String(identity.name || 'YS-BOT user').slice(0, 120);
    const avatarUrl = safeAvatarUrl(identity.avatar);
    const existing = await db`SELECT account_id FROM ys_lab_identities WHERE provider = ${provider} AND provider_user_id = ${identity.id} LIMIT 1`;
    let accountId = existing[0]?.account_id;
    if (!accountId && email && emailVerified) {
        const matching = await db`SELECT account_id FROM ys_lab_accounts WHERE email_verified = TRUE AND LOWER(email) = LOWER(${email}) LIMIT 1`;
        accountId = matching[0]?.account_id;
    }
    accountId ||= crypto.randomUUID();
    await db`INSERT INTO ys_lab_accounts (account_id,email,email_verified,display_name,avatar_url)
        VALUES (${accountId},${email},${emailVerified},${displayName},${avatarUrl})
        ON CONFLICT (account_id) DO UPDATE SET
        email = CASE WHEN EXCLUDED.email_verified THEN EXCLUDED.email ELSE ys_lab_accounts.email END,
        email_verified = ys_lab_accounts.email_verified OR EXCLUDED.email_verified,
        display_name = EXCLUDED.display_name, avatar_url = EXCLUDED.avatar_url, updated_at = NOW()`;
    await db`INSERT INTO ys_lab_identities (provider,provider_user_id,account_id,email,email_verified)
        VALUES (${provider},${identity.id},${accountId},${email},${emailVerified})
        ON CONFLICT (provider,provider_user_id) DO UPDATE SET account_id = EXCLUDED.account_id,
        email = EXCLUDED.email, email_verified = EXCLUDED.email_verified, updated_at = NOW()`;
    const rows = await db`SELECT account_id,email,display_name,avatar_url FROM ys_lab_accounts WHERE account_id = ${accountId} LIMIT 1`;
    return rows[0];
}

async function authenticatedAccount(req) {
    const token = req.get('authorization')?.match(/^Bearer\s+(.+)$/i)?.[1];
    if (!token || token.length > 200) return null;
    const db = await database();
    const rows = await db`SELECT a.account_id,a.email,a.display_name,a.avatar_url,s.token_hash
        FROM ys_lab_sessions s JOIN ys_lab_accounts a ON a.account_id=s.account_id
        WHERE s.token_hash=${digest(token)} AND s.expires_at > NOW() LIMIT 1`;
    return rows[0] || null;
}

router.get('/auth/providers', (req, res) => {
    res.set('Cache-Control', 'no-store').json({ providers: Object.fromEntries([...PROVIDERS].map(provider => [provider, Boolean(process.env.DATABASE_URL && providerConfig(provider))])) });
});

router.get('/oauth/:provider/start', async (req, res) => {
    const provider = String(req.params.provider).toLowerCase();
    const config = PROVIDERS.has(provider) && providerConfig(provider);
    if (!config) return res.status(503).json({ error: 'مزود تسجيل الدخول غير مجهز بعد.' });
    const now = Date.now(); const client = String(req.ip || req.socket.remoteAddress || 'unknown');
    const attempts = (oauthStartAttempts.get(client) || []).filter(timestamp => now - timestamp < 15 * 60 * 1000);
    if (attempts.length >= 10) return res.status(429).json({ error: 'حاول تسجيل الدخول بعد قليل.' });
    attempts.push(now); oauthStartAttempts.set(client, attempts);
    if (oauthStartAttempts.size > 5000) {
        for (const [key, times] of oauthStartAttempts) if (!times.some(timestamp => now - timestamp < 15 * 60 * 1000)) oauthStartAttempts.delete(key);
        while (oauthStartAttempts.size > 5000) oauthStartAttempts.delete(oauthStartAttempts.keys().next().value);
    }
    const returnUrl = String(req.query.return_url || '');
    const challenge = String(req.query.challenge || '');
    if (!validLocalReturnUrl(returnUrl) || !/^[A-Za-z0-9_-]{43,128}$/.test(challenge)) return res.status(400).json({ error: 'بيانات بدء الدخول غير صالحة.' });
    try {
        const db = await database();
        await db`DELETE FROM ys_lab_oauth_states WHERE expires_at < NOW()`;
        await db`DELETE FROM ys_lab_auth_codes WHERE expires_at < NOW()`;
        await db`DELETE FROM ys_lab_sessions WHERE expires_at < NOW()`;
        const state = randomToken(32);
        await db`INSERT INTO ys_lab_oauth_states (state_hash,provider,pkce_challenge,return_url,expires_at)
            VALUES (${digest(state)},${provider},${challenge},${returnUrl},NOW()+INTERVAL '10 minutes')`;
        const authorize = provider === 'discord' ? new URL('https://discord.com/oauth2/authorize')
            : provider === 'google' ? new URL('https://accounts.google.com/o/oauth2/v2/auth')
                : new URL('https://github.com/login/oauth/authorize');
        authorize.searchParams.set('client_id', config.clientId); authorize.searchParams.set('redirect_uri', config.redirectUri);
        authorize.searchParams.set('response_type', 'code'); authorize.searchParams.set('state', state);
        authorize.searchParams.set('scope', provider === 'discord' ? 'identify email' : provider === 'google' ? 'openid email profile' : 'read:user user:email');
        res.set('Cache-Control', 'no-store').json({ url: authorize.toString(), state });
    } catch (error) { console.error('YS Lab OAuth start failed:', error.message); res.status(503).json({ error: 'تعذر بدء تسجيل الدخول الآن.' }); }
});

router.get('/oauth/:provider/callback', async (req, res) => {
    const provider = String(req.params.provider).toLowerCase();
    const state = String(req.query.state || ''); const code = String(req.query.code || '');
    if (!PROVIDERS.has(provider) || !state || !code) return res.status(400).send('تعذر إكمال تسجيل الدخول.');
    try {
        const db = await database();
        const states = await db`DELETE FROM ys_lab_oauth_states WHERE state_hash=${digest(state)} AND provider=${provider} AND expires_at > NOW() RETURNING pkce_challenge,return_url`;
        if (!states[0]) return res.status(400).send('انتهت جلسة تسجيل الدخول. ارجع للأداة وحاول مرة ثانية.');
        const identity = await getProviderIdentity(provider, code);
        if (!identity.id) throw new Error('Provider returned no account id.');
        const account = await saveAccount(provider, identity);
        const authCode = randomToken(32);
        await db`INSERT INTO ys_lab_auth_codes (code_hash,pkce_challenge,account_id,expires_at)
            VALUES (${digest(authCode)},${states[0].pkce_challenge},${account.account_id},NOW()+INTERVAL '2 minutes')`;
        const target = new URL(states[0].return_url);
        target.searchParams.set('code', authCode); target.searchParams.set('state', state);
        res.redirect(303, target.toString());
    } catch (error) { console.error('YS Lab OAuth callback failed:', error.response?.status || error.message); res.status(502).send('تعذر التحقق من الحساب. ارجع للأداة وحاول مرة ثانية.'); }
});

router.post('/oauth/exchange', async (req, res) => {
    const code = String(req.body?.code || ''); const verifier = String(req.body?.verifier || '');
    if (!code || !/^[A-Za-z0-9_-]{43,128}$/.test(verifier)) return res.status(400).json({ error: 'رمز الدخول غير صالح.' });
    try {
        const db = await database();
        const rows = await db`DELETE FROM ys_lab_auth_codes WHERE code_hash=${digest(code)} AND expires_at > NOW() RETURNING pkce_challenge,account_id`;
        const authorization = rows[0];
        const actual = crypto.createHash('sha256').update(verifier).digest('base64url');
        if (!authorization || actual !== authorization.pkce_challenge) return res.status(401).json({ error: 'انتهى رمز الدخول أو لا يطابق هذا الجهاز.' });
        const token = randomToken(48); const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
        await db`INSERT INTO ys_lab_sessions (token_hash,account_id,expires_at) VALUES (${digest(token)},${authorization.account_id},${expiresAt.toISOString()})`;
        const account = await db`SELECT account_id,email,display_name,avatar_url FROM ys_lab_accounts WHERE account_id=${authorization.account_id} LIMIT 1`;
        res.set('Cache-Control', 'no-store').json({ token, account: account[0], expiresAt: expiresAt.toISOString() });
    } catch (error) { console.error('YS Lab auth exchange failed:', error.message); res.status(503).json({ error: 'تعذر تفعيل جلسة الحساب الآن.' }); }
});

router.get('/auth/me', async (req, res) => {
    try { const account = await authenticatedAccount(req); if (!account) return res.status(401).json({ error: 'سجّل الدخول أولًا.' });
        const identities = await (await database())`SELECT provider,email,email_verified FROM ys_lab_identities WHERE account_id=${account.account_id} ORDER BY provider`;
        res.set('Cache-Control', 'no-store').json({ account: { id: account.account_id,email: account.email,name: account.display_name,avatar: account.avatar_url }, identities });
    } catch (error) { console.error('YS Lab account lookup failed:', error.message); res.status(503).json({ error: 'تعذر تحميل الحساب.' }); }
});

router.delete('/auth/session', async (req, res) => {
    try { const account = await authenticatedAccount(req); if (account) await (await database())`DELETE FROM ys_lab_sessions WHERE token_hash=${account.token_hash}`; res.json({ signedOut: true }); }
    catch (error) { console.error('YS Lab sign out failed:', error.message); res.status(503).json({ error: 'تعذر إنهاء الجلسة الآن.' }); }
});

function cleanSnapshot(input) {
    if (!input || typeof input !== 'object' || !Array.isArray(input.files) || !Array.isArray(input.chats)) throw new Error('نسخة المشروع غير صالحة.');
    const files = [];
    for (const file of input.files.slice(0, 500)) {
        const relative = String(file?.path || '').replace(/\\/g, '/').replace(/^\/+/, '');
        const parts = relative.split('/').filter(Boolean);
        if (!relative || parts.some(part => part === '.' || part === '..' || BLOCKED_PARTS.has(part.toLowerCase())) || BLOCKED_NAMES.test(relative) || BLOCKED_MEDIA.test(relative)) continue;
        if (!isAllowedSourcePath(relative) || typeof file.content !== 'string' || file.content.length > 250_000 || SENSITIVE_CONTENT.test(file.content) || GENERIC_SECRET_VALUE.test(file.content)) continue;
        files.push({ path: relative, content: file.content });
    }
    const chats = input.chats.slice(0, 100).map(chat => ({
        id: String(chat?.id || '').slice(0, 100), title: String(chat?.title || '').slice(0, 100),
        updatedAt: Number(chat?.updatedAt) || Date.now(),
        history: Array.isArray(chat?.history) ? chat.history.slice(-80).filter(item => ['user','assistant'].includes(item?.role) && typeof item.content === 'string' && !SENSITIVE_CONTENT.test(item.content) && !GENERIC_SECRET_VALUE.test(item.content)).map(item => ({ role: item.role,content: item.content.slice(0,12000) })) : []
    })).filter(chat => chat.id);
    const snapshot = { version: 1, files, chats, savedAt: new Date().toISOString() };
    if (Buffer.byteLength(JSON.stringify(snapshot)) > MAX_SNAPSHOT_BYTES) throw new Error('حجم النسخة يتجاوز الحد. استثنِ الوسائط والملفات الكبيرة ثم أعد المحاولة.');
    return snapshot;
}

router.get('/sync/:projectId', async (req, res) => {
    try { const account = await authenticatedAccount(req); if (!account) return res.status(401).json({ error: 'سجّل الدخول أولًا.' });
        const projectId = String(req.params.projectId || ''); if (!/^[\p{L}\p{N}][\p{L}\p{N}-]{0,39}$/u.test(projectId)) return res.status(400).json({ error: 'معرّف المشروع غير صالح.' });
        const rows = await (await database())`SELECT project_name,snapshot,updated_at FROM ys_lab_project_snapshots WHERE account_id=${account.account_id} AND project_id=${projectId} LIMIT 1`;
        res.set('Cache-Control', 'no-store').json(rows[0] || { snapshot: null });
    } catch (error) { console.error('YS Lab sync download failed:', error.message); res.status(503).json({ error: 'تعذر تنزيل نسخة المشروع.' }); }
});

router.get('/sync', async (req, res) => {
    try {
        const account = await authenticatedAccount(req); if (!account) return res.status(401).json({ error: 'سجّل الدخول أولًا.' });
        const projects = await (await database())`SELECT project_id,project_name,updated_at FROM ys_lab_project_snapshots WHERE account_id=${account.account_id} ORDER BY updated_at DESC LIMIT 100`;
        res.set('Cache-Control', 'no-store').json({ projects });
    } catch (error) { console.error('YS Lab cloud project listing failed:', error.message); res.status(503).json({ error: 'تعذر تحميل قائمة النسخ السحابية.' }); }
});

router.put('/sync/:projectId', async (req, res) => {
    try { const account = await authenticatedAccount(req); if (!account) return res.status(401).json({ error: 'سجّل الدخول أولًا.' });
        const projectId = String(req.params.projectId || ''); if (!/^[\p{L}\p{N}][\p{L}\p{N}-]{0,39}$/u.test(projectId)) return res.status(400).json({ error: 'معرّف المشروع غير صالح.' });
        const projectName = String(req.body?.projectName || projectId).trim().slice(0, 80); const snapshot = cleanSnapshot(req.body?.snapshot);
        const rows = await (await database())`INSERT INTO ys_lab_project_snapshots(account_id,project_id,project_name,snapshot,updated_at)
            VALUES(${account.account_id},${projectId},${projectName},${JSON.stringify(snapshot)}::jsonb,NOW())
            ON CONFLICT(account_id,project_id) DO UPDATE SET project_name=EXCLUDED.project_name,snapshot=EXCLUDED.snapshot,updated_at=NOW()
            RETURNING updated_at`;
        res.json({ saved: true, updatedAt: rows[0].updated_at, files: snapshot.files.length, chats: snapshot.chats.length });
    } catch (error) { console.error('YS Lab sync upload failed:', error.message); res.status(error.message.startsWith('حجم') ? 413 : 400).json({ error: error.message || 'تعذر رفع النسخة.' }); }
});

router.delete('/sync/:projectId', async (req, res) => {
    try { const account = await authenticatedAccount(req); if (!account) return res.status(401).json({ error: 'سجّل الدخول أولًا.' });
        const projectId = String(req.params.projectId || ''); if (!/^[\p{L}\p{N}][\p{L}\p{N}-]{0,39}$/u.test(projectId)) return res.status(400).json({ error: 'معرّف المشروع غير صالح.' });
        await (await database())`DELETE FROM ys_lab_project_snapshots WHERE account_id=${account.account_id} AND project_id=${projectId}`;
        res.json({ deleted: true });
    } catch (error) { console.error('YS Lab cloud copy deletion failed:', error.message); res.status(503).json({ error: 'تعذر حذف النسخة السحابية.' }); }
});

router.use((error, req, res, next) => {
    if (error) return res.status(400).json({ error: 'تعذر معالجة الطلب.' });
    next();
});

module.exports = router;
