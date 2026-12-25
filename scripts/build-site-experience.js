// Bundle the homepage experience into the existing homepage assets.
// Run with --check to verify that the checked-in bundles are current.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const start = '/* BEGIN YS HOME EXPERIENCE */';
const end = '/* END YS HOME EXPERIENCE */';
const bundles = [
    ['site-experience.css', 'scroll-reveal.css'],
    ['site-experience.js', 'scroll-reveal.js'],
    ['dashboard-experience.css', 'refresh.css']
];
let stale = false;
for (const [sourceName, targetName] of bundles) {
    const source = fs.readFileSync(path.join(root, sourceName), 'utf8').trim();
    const targetPath = path.join(root, targetName);
    const current = fs.readFileSync(targetPath, 'utf8');
    const marker = current.indexOf(start);
    const base = (marker < 0 ? current : current.slice(0, marker)).trimEnd();
    const next = `${base}\n\n${start}\n${source}\n${end}\n`;
    if (current === next) continue;
    if (process.argv.includes('--check')) {
        console.error(`${targetName} needs rebuilding`);
        stale = true;
    } else {
        fs.writeFileSync(targetPath, next, 'utf8');
        console.log(`Updated ${targetName}`);
    }
}
if (stale) process.exitCode = 1;
