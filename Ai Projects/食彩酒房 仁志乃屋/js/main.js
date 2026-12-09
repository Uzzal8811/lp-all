document.addEventListener('DOMContentLoaded', () => {
    // --------------------------------------------------------------------------
    // Mobile Menu (High Priority)
    // --------------------------------------------------------------------------
    const hamburger = document.getElementById('hamburger-btn');
    const closeBtn = document.getElementById('close-menu-btn');
    const overlay = document.getElementById('mobile-menu-overlay');
    const menuLinks = document.querySelectorAll('.mobile-menu-link');

    const toggleMenu = (open) => {
        if (open) {
            overlay.classList.add('active');
            hamburger.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            overlay.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    if (hamburger && closeBtn && overlay) {
        hamburger.addEventListener('click', (e) => {
            e.preventDefault();
            toggleMenu(true);
        });
        closeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleMenu(false);
        });
        menuLinks.forEach(link => {
            link.addEventListener('click', () => toggleMenu(false));
        });
    }

    // --------------------------------------------------------------------------
    // Swiper FV (First View)
    // --------------------------------------------------------------------------
    try {
        const fvSwiper = new Swiper('.fv-swiper', {
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            loop: true,
            allowTouchMove: true,
            speed: 1500,
        });
    } catch (e) {
        console.error("Swiper FV Error:", e);
    }

    // --------------------------------------------------------------------------
    // Swiper Gallery
    // --------------------------------------------------------------------------
    try {
        const gallerySwiper = new Swiper('.gallery-swiper', {
            slidesPerView: 1.5,
            spaceBetween: 20,
            centeredSlides: true,
            speed: 4000,
            autoplay: {
                delay: 0,
                disableOnInteraction: false,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2.2,
                    spaceBetween: 20,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                }
            },
            loop: true,
            freeMode: true,
            freeModeMomentum: false,
        });
    } catch (e) {
        console.error("Swiper Gallery Error:", e);
    }

    // --------------------------------------------------------------------------
    // Swiper Voice
    // --------------------------------------------------------------------------
    try {
        const voiceSwiper = new Swiper('.voice-swiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            autoplay: {
                delay: 5000,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                }
            },
            loop: true,
        });
    } catch (e) {
        console.error("Swiper Voice Error:", e);
    }

    // --------------------------------------------------------------------------
    // GLightbox (Modern Lightbox Gallery)
    // --------------------------------------------------------------------------
    try {
        const lightbox = GLightbox({
            selector: '.gallery-link',
            touchNavigation: true,
            loop: true,
            autoplayVideos: true,
            zoomable: false, // Prevents weird mobile zoom bugs
            closeButton: true,
        });

        // Ensure Swiper doesn't break/stop when Lightbox is open
        lightbox.on('open', () => {
            // Keep Swiper running in the background if needed, or it pauses automatically via CSS z-indexing overlay correctly now.
        });
    } catch (e) {
        console.error("GLightbox Error:", e);
    }

    // --------------------------------------------------------------------------
    // Header Scroll Event
    // --------------------------------------------------------------------------
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // --------------------------------------------------------------------------
    // Back to Top
    // --------------------------------------------------------------------------
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --------------------------------------------------------------------------
    // No Right Click
    // --------------------------------------------------------------------------
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });

    // --------------------------------------------------------------------------
    // Scroll Fade Animations
    // --------------------------------------------------------------------------
    const fadeObserverOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before the element fully enters
        threshold: 0.1
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, fadeObserverOptions);

    // Auto-apply 'fade-up' class to elements we want to animate, if not already applied
    const fadeElements = document.querySelectorAll('.section-title-wrapper, .space-y-48 > div, p, .img-service-style, .img-intro-style, li, .cta-btn-stylish, .flex.flex-col.lg\\:flex-row.gap-0, .swiper.gallery-swiper, .swiper.voice-swiper');

    fadeElements.forEach((el, index) => {
        // Prevent adding fade to purely structural elements that might break
        if (el.closest('header') || el.closest('#mobile-menu-overlay') || el.closest('#fv')) {
            return;
        }

        // Add a slight delay based on order if they are siblings (optional, helps with lists)
        el.classList.add('fade-up');
        fadeObserver.observe(el);
    });
});
