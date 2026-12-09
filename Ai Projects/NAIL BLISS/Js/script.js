document.addEventListener('DOMContentLoaded', () => {

    /* ==============================================
       FV Swiper Implementation
       Cross fade transition
       ============================================== */
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 1500,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        loop: true,
        // Allow swipe
        allowTouchMove: true,
    });

    /* ==============================================
       Gallery Marquee Implementation (CSS Based)
       The marquee is now handled via CSS for performance
       and to ensure it NEVER stops for any interaction.
       ============================================== */

    /* ==============================================
       Voice Swiper Implementation
       Carousel (multi-view)
       ============================================== */
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1.1,
        spaceBetween: 20,
        centeredSlides: true,
        loop: true,
        speed: 800,
        autoplay: {
            delay: 3500,
            disableOnInteraction: false,
        },
        breakpoints: {
            768: {
                slidesPerView: 2.5,
                spaceBetween: 30,
                centeredSlides: false,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 30,
                centeredSlides: false,
            }
        }
    });

    /* ==============================================
       Hamburger Menu
       ============================================== */
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenuText = document.getElementById('close-menu-text');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const header = document.getElementById('header');

    const toggleMenu = () => {
        hamburgerBtn.classList.toggle('active');

        if (mobileMenu.classList.contains('hidden')) {
            // Open menu
            mobileMenu.classList.remove('hidden');
            mobileMenu.classList.add('flex');
            // Wait a small tick before toggling opacity for smooth CSS transition
            setTimeout(() => {
                mobileMenu.classList.remove('opacity-0');
            }, 10);
        } else {
            // Close menu
            mobileMenu.classList.add('opacity-0');
            setTimeout(() => {
                mobileMenu.classList.remove('flex');
                mobileMenu.classList.add('hidden');
            }, 300); // Wait for transition before hiding
        }
    };

    if (hamburgerBtn && mobileMenu) {
        hamburgerBtn.addEventListener('click', toggleMenu);
        closeMenuText.addEventListener('click', toggleMenu);
        mobileLinks.forEach(link => {
            link.addEventListener('click', toggleMenu);
        });
    }

    /* ==============================================
       Pagetop & Header Sticky Toggle
       ============================================== */
    const pagetop = document.getElementById('pagetop');
    let lastScrollValue = 0;

    window.addEventListener('scroll', () => {
        const scrollValue = window.scrollY;

        // Header Background adjusting
        if (scrollValue > 50) {
            header.classList.add('shadow-md');
        } else {
            header.classList.remove('shadow-md');
        }

        // Pagetop button visibility
        if (scrollValue > 300) {
            pagetop.classList.remove('opacity-0', 'invisible');
        } else {
            pagetop.classList.add('opacity-0', 'invisible');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href') === '#') return;
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    /* ==============================================
       Lightbox functionality for Gallery
       ============================================== */
    const modalTriggers = document.querySelectorAll('.modal-trigger');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    let currentGalleryIndex = 0;
    const gallerySources = Array.from(modalTriggers).map(img => img.src);

    const updateLightboxImage = (index) => {
        if (index < 0) index = gallerySources.length - 1;
        if (index >= gallerySources.length) index = 0;
        currentGalleryIndex = index;
        lightboxImg.src = gallerySources[currentGalleryIndex];
    };

    modalTriggers.forEach((img, index) => {
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            updateLightboxImage(index);
            lightbox.classList.remove('hidden');
            lightbox.classList.add('flex');
            setTimeout(() => {
                lightbox.classList.remove('opacity-0');
            }, 10);
        });
    });

    const closeLightbox = () => {
        lightbox.classList.add('opacity-0');
        setTimeout(() => {
            lightbox.classList.add('hidden');
            lightbox.classList.remove('flex');
        }, 300);
    }

    if (lightboxClose) lightboxClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeLightbox();
    });

    if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        updateLightboxImage(currentGalleryIndex - 1);
    });

    if (lightboxNext) lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        updateLightboxImage(currentGalleryIndex + 1);
    });

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.parentElement === lightbox) {
                closeLightbox();
            }
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('hidden')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') updateLightboxImage(currentGalleryIndex - 1);
            if (e.key === 'ArrowRight') updateLightboxImage(currentGalleryIndex + 1);
        }
    });

    /* ==============================================
       Scroll Reveal Intersection Observer
       ============================================== */
    const revealElements = document.querySelectorAll('.js-reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==============================================
       Right Click disabled globally (backup)
       ============================================== */
    document.addEventListener('contextmenu', event => event.preventDefault());
});
