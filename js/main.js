document.addEventListener('DOMContentLoaded', () => {

    const menuBtn = document.getElementById('menu-btn');
    const menu = document.getElementById('menu');

    if (menuBtn && menu) {
        menuBtn.setAttribute('aria-expanded', String(!menu.classList.contains('hidden')));

        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = !menu.classList.toggle('hidden');
            menuBtn.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', (e) => {
            if (!menu.contains(e.target) && !menuBtn.contains(e.target) && !menu.classList.contains('hidden')) {
                menu.classList.add('hidden');
                menuBtn.setAttribute('aria-expanded', 'false');
            }
        });

        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (!menu.classList.contains('hidden')) {
                    menu.classList.add('hidden');
                    menuBtn.setAttribute('aria-expanded', 'false');
                }
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768 && !menu.classList.contains('hidden')) {
                menu.classList.add('hidden');
                menuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    const sections = document.querySelectorAll('section');
    if (sections.length) {
        sections.forEach(el => {
            el.classList.add('opacity-0', 'translate-y-10', 'transition', 'duration-700');
        });

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100', 'translate-y-0');
                    entry.target.querySelectorAll('.animate-on-scroll').forEach(el => {
                        el.classList.add('opacity-100', 'translate-y-0');
                    });
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

        sections.forEach(el => observer.observe(el));
    }

 
    if (window.lucide && typeof lucide.createIcons === 'function') {
        lucide.createIcons();
    } else {
        window.addEventListener('load', () => {
            if (window.lucide && typeof lucide.createIcons === 'function') {
                lucide.createIcons();
            }
        });
    }
});
