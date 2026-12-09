/* Main JavaScript for K&M Yu Visiting Nursing Station LP - Refined Phase */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Swiper Initializations ---

    // FV Slider - High-end soft fade loop
    if (document.querySelector('.fvSwiper')) {
        const fvSwiper = new Swiper('.fvSwiper', {
            effect: 'fade',
            fadeEffect: { crossFade: true },
            loop: true,
            autoplay: {
                delay: 6000,
                disableOnInteraction: false,
            },
            speed: 3500,
        });
    }

    // Voice Slider
    if (document.querySelector('.voiceSwiper')) {
        const voiceSwiper = new Swiper('.voiceSwiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                768: { slidesPerView: 2, spaceBetween: 30 },
                1024: { slidesPerView: 3, spaceBetween: 40 }
            }
        });
    }

    // --- 2. Hamburger Menu ---

    const spMenu = document.getElementById('spMenu');
    const menuOpen = document.getElementById('menuOpen');
    const menuClose = document.getElementById('menuClose');
    const spLinks = document.querySelectorAll('.js-sp-link');

    const toggleMenu = (open) => {
        if (open) {
            spMenu.classList.remove('translate-x-full');
            document.body.style.overflow = 'hidden';
        } else {
            spMenu.classList.add('translate-x-full');
            document.body.style.overflow = '';
        }
    };

    menuOpen.addEventListener('click', () => toggleMenu(true));
    menuClose.addEventListener('click', () => toggleMenu(false));
    spLinks.forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });

    // --- 3. Scroll Effects & Header ---

    const header = document.getElementById('header');
    const scrollTop = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
            scrollTop.classList.remove('opacity-0', 'pointer-events-none');
        } else {
            header.classList.remove('scrolled');
            scrollTop.classList.add('opacity-0', 'pointer-events-none');
        }
    });

    // --- 4. Lightbox (Fancybox v5) ---
    if (typeof Fancybox !== 'undefined') {
        Fancybox.bind("[data-fancybox]", {
            // Horizontal and vertical center is default for Fancybox
            // Customizing icons/buttons
            Toolbar: {
                display: {
                    left: [],
                    middle: [],
                    right: ["close"], // Only show X close button
                },
            },
            Image: {
                zoom: false,
            },
            // Arrows are enabled by default
        });
    }

    // --- 5. Scroll Fade-in Animation Observer ---
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        threshold: 0.1
    });

    const fadeElements = document.querySelectorAll('.fade-in-up, .fade-in-down, .reveal-left, .reveal-right, .scale-in, .zoom-in, .zoom-out-reveal');
    fadeElements.forEach(el => fadeObserver.observe(el));

    // --- 6. Security & Utilities ---
    document.addEventListener('contextmenu', (e) => e.preventDefault(), false);

    // Auto line-break after Japanese period in paragraphs
    document.querySelectorAll('p').forEach(p => {
        // Replace '。' with '。<br>' only if it's not already followed by <br>
        p.innerHTML = p.innerHTML.replace(/。(?!<br\s*\/?>)/g, '。<br>');
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        });
    });

    // --- 7. Marquee Seamless Clone ---
    // Clones the track content once to ensure it covers twice the width for seamless looping
    const marqueeTrack = document.querySelector('.marquee-track');
    if (marqueeTrack) {
        const clone = marqueeTrack.innerHTML;
        marqueeTrack.innerHTML += clone;
    }
});
