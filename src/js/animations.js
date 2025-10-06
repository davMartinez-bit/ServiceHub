// Animaciones con GSAP
(function initGSAP(){
    if (typeof gsap === 'undefined') return;

    // Respeto a usuarios con reducción de movimiento
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Login: animaciones de entrada y microinteracciones
    const loginCard = document.getElementById('login-card');
    if (loginCard) {
        const introTitle = document.querySelector('h1');
        const introBullets = document.querySelectorAll('ul li');
        const glows = document.querySelectorAll('body > .pointer-events-none > div');

        if (!reduceMotion) {
            // Timeline de entrada
            const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
            tl.from(loginCard, { opacity: 0, y: 18, scale: 0.98, duration: 0.6 });
            if (introTitle) tl.from(introTitle, { opacity: 0, x: -12, duration: 0.45 }, '-=0.35');
            if (introBullets && introBullets.length) {
                tl.from(introBullets, { opacity: 0, x: -10, duration: 0.3, stagger: 0.06 }, '-=0.25');
            }

            // Flotación sutil de los glows de fondo
            if (glows.length) {
                gsap.to(glows, { y: 12, duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: 0.3 });
            }
        } else {
            // Estado acessible sin animaciones fuertes
            gsap.set(loginCard, { opacity: 1 });
        }

        // Microinteracciones: hover en botón principal
        const primaryBtn = loginCard.querySelector('button[type="submit"]');
        if (primaryBtn) {
            primaryBtn.addEventListener('mouseenter', () => {
                if (reduceMotion) return;
                gsap.to(primaryBtn, { y: -1, scale: 1.01, duration: 0.15, ease: 'power1.out' });
            });
            primaryBtn.addEventListener('mouseleave', () => {
                if (reduceMotion) return;
                gsap.to(primaryBtn, { y: 0, scale: 1, duration: 0.15, ease: 'power1.out' });
            });
        }

        // Enfoque de inputs
        loginCard.querySelectorAll('input, select').forEach((el) => {
            el.addEventListener('focus', () => {
                if (reduceMotion) return;
                gsap.to(el, { boxShadow: '0 0 0 3px rgba(59,130,246,0.25)', duration: 0.2, ease: 'power1.out' });
            });
            el.addEventListener('blur', () => {
                if (reduceMotion) return;
                gsap.to(el, { boxShadow: '0 0 0 0 rgba(0,0,0,0)', duration: 0.2, ease: 'power1.out' });
            });
        });
    }

    // Index: animación de entrada de secciones
    const sections = document.querySelectorAll('.content-section');
    if (sections.length && !document.getElementById('login-card')) {
        if (!reduceMotion) {
            gsap.from(sections, { opacity: 0, y: 12, duration: 0.5, stagger: 0.1, ease: 'power2.out' });
        } else {
            gsap.set(sections, { opacity: 1 });
        }
    }
})();
