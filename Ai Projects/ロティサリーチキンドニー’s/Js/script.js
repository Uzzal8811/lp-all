document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === "#") return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = document.querySelector('header').offsetHeight;
                window.scrollTo({
                    top: target.offsetTop - headerHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Right-click disable (Redundant with index.html but kept for robustness)
    document.addEventListener('contextmenu', (e) => e.preventDefault());

    // 3. Header Scroll Transition
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});

// 6. Swiper Ken Burns Fix (Re-trigger animation on slide change)
document.addEventListener('DOMContentLoaded', () => {
    // Main FV Swiper
    const fvSwiper = new Swiper('.fv-swiper', {
        loop: true,
        speed: 1000,
        autoplay: false,
    });

    // Menu Section Swiper
    const menuSwiper = new Swiper('.menuSwiper', {
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 1500,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
    });
});
