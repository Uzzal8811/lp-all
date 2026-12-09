/* Js/main.js */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Swiper FV (First View)
    const fvSwiper = new Swiper('.swiper-fv', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        loop: true,
        autoplay: {
            delay: 6000,
            disableOnInteraction: false,
        },
        speed: 2500, // Slower fade for premium feel
    });

    // Wrap main catch lines in spans for reveal animation
    const reveals = document.querySelectorAll('.text-reveal');
    reveals.forEach(el => {
        const content = el.innerHTML;
        el.innerHTML = `<span>${content}</span>`;
    });

    // 2. Marquee Gallery Clone for Seamless Loop
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeContent) {
        const clones = marqueeContent.innerHTML;
        marqueeContent.innerHTML += clones; // Duplicate for seamless loop
    }

    // 3. Fade-in Animation with Intersection Observer
    const fadeInElements = document.querySelectorAll('.fade-in, .reveal');
    const observerOptions = {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeInElements.forEach(el => fadeInObserver.observe(el));

    // 4. GLightbox (Replacing Luminous for better nav support)
    const lightbox = GLightbox({
        selector: '.gallery-link',
        touchNavigation: true,
        loop: true,
        autoplayVideos: true
    });

    // 5. Hamburger Menu
    const menuBtn = document.querySelector('.hamburger-btn');
    const closeBtn = document.querySelector('.close-menu');
    const menuOverlay = document.querySelector('.menu-overlay');
    const menuLinks = document.querySelectorAll('.menu-overlay a');

    const toggleMenu = () => {
        menuOverlay.classList.toggle('active');
        document.body.style.overflow = menuOverlay.classList.contains('active') ? 'hidden' : '';
    };

    if (menuBtn) menuBtn.addEventListener('click', toggleMenu);
    if (closeBtn) closeBtn.addEventListener('click', toggleMenu);
    menuLinks.forEach(link => link.addEventListener('click', toggleMenu));

    // 6. Header Scroll Effect & Back to Top
    const header = document.querySelector('header');
    const btt = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
            if (btt) btt.classList.add('visible');
        } else {
            header.classList.remove('scrolled');
            if (btt) btt.classList.remove('visible');
        }
    });

    // 7. Back to Top Click
    if (btt) {
        btt.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 8. Right-Click / Copy / Drag Prevention
    document.addEventListener('contextmenu', e => e.preventDefault());
    document.addEventListener('selectstart', e => e.preventDefault());
    document.addEventListener('dragstart', e => e.preventDefault());
    document.addEventListener('keydown', e => {
        if (e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 's' || e.key === 'a' || e.key === 'p')) {
            e.preventDefault();
        }
    });

    // 9. Automatic Line Breaks after Japanese periods (。)
    const breakPeriods = () => {
        const targets = document.querySelectorAll('p, li, .message-text-content h3');
        targets.forEach(el => {
            // Only process if it doesn't contain complex nested HTML to avoid breaking things
            if (!el.querySelector('a, button, input')) {
                const original = el.innerHTML;
                // Avoid double breaking if already has <br> after 。
                const updated = original.replace(/。(?!<br>)/g, '。<br>');
                if (original !== updated) {
                    el.innerHTML = updated;
                }
            }
        });
    };
    breakPeriods();

    // 10. Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
