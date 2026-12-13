(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) return;

    const revealTargets = document.querySelectorAll([
        '.hero-copy',
        '.hero-visual',
        '.hero-privacy-note',
        '.quick-start-section > .container > .section-title',
        '.quick-start-card',
        '.pricing-section > .container > .section-title',
        '.pricing-intro',
        '.subscription-status-panel',
        '.pricing-grid > .card',
        '.legal-footer-grid > *',
        '.legal-footer-bottom'
    ].join(','));

    if (!revealTargets.length) return;

    revealTargets.forEach((element) => element.classList.add('ys-scroll-reveal'));
    document.documentElement.classList.add('ys-scroll-reveal-enabled');

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px'
    });

    revealTargets.forEach((element) => observer.observe(element));
})();
