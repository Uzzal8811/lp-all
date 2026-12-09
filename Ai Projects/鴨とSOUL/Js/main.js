/**
 * 鴨とSOUL Landing Page Main Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Swiper for FV (Fade Effect)
    const fvSwiper = new Swiper('.fv-swiper', {
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        speed: 2000,
    });

    // 1b. Initialize Swiper for Side Menu (Fade Effect)
    const sideMenuSwiper = new Swiper('.side-menu-swiper', {
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        speed: 2000,
    });

    // 2. Initialize Swiper for Voice (Carousel)
    const voiceSwiper = new Swiper('.voice-swiper', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 20,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 40,
            }
        }
    });

    // 4. Hamburger Menu Logic
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const spNav = document.getElementById('sp-nav');
    const closeBtn = document.getElementById('close-btn');

    if (hamburgerBtn && spNav) {
        hamburgerBtn.addEventListener('click', () => {
            spNav.classList.toggle('active');
            document.body.classList.toggle('overflow-hidden');
        });
    }

    if (closeBtn && spNav) {
        closeBtn.addEventListener('click', () => {
            spNav.classList.remove('active');
            document.body.classList.remove('overflow-hidden');
        });
    }

    // Close menu when link is clicked
    const navLinks = document.querySelectorAll('.sp-nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            spNav.classList.remove('active');
            document.body.classList.remove('overflow-hidden');
        });
    });

    // 5. Scroll Fade-in Animation (Reveal System)
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // Trigger slightly before it enters fully
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    // Track all reveal classes
    const revealElements = document.querySelectorAll('[class*="reveal-"]');
    revealElements.forEach(el => observer.observe(el));

    // 6. Scroll to Top Button
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('is-visible');
            } else {
                scrollTopBtn.classList.remove('is-visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 7. Right-Click Disable
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });

    // 8. Gallery Lightbox (using GLightbox)
    if (typeof GLightbox !== 'undefined') {
        const lightbox = GLightbox({
            selector: '.glightbox',
            loop: true,
            zoomable: true,
            draggable: true,
            openEffect: 'zoom',
            closeEffect: 'fade',
        });
    }
});
