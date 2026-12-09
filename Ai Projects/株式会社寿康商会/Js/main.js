document.addEventListener('DOMContentLoaded', () => {
    // 1. Current Year for Copyright
    document.getElementById('year').textContent = new Date().getFullYear();

    const header = document.getElementById('main-header');
    const pageTopBtn = document.querySelector('.pagetop-btn');

    // 2. Scroll Events (Header & Page Top)
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;

        // Header Shadow & Style
        if (header) {
            if (scrolled > 50) {
                header.classList.add('shadow-md', 'scrolled');
            } else {
                header.classList.remove('shadow-md', 'scrolled');
            }
        }

        // Page Top Button Visibility
        if (pageTopBtn) {
            if (scrolled > 300) {
                pageTopBtn.classList.add('show');
            } else {
                pageTopBtn.classList.remove('show');
            }
        }
    });

    // 3. Hamburger Menu
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeOverlay = document.getElementById('close-overlay');
    const overlay = document.getElementById('hamburger-overlay');
    const menuLinks = document.querySelectorAll('.menu-link');

    const toggleMenu = (show) => {
        overlay.style.display = show ? 'flex' : 'none';
        document.body.style.overflow = show ? 'hidden' : '';
    };

    hamburgerBtn.addEventListener('click', () => toggleMenu(true));
    closeOverlay.addEventListener('click', () => toggleMenu(false));
    menuLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));

    // 4. Swiper: FV (Main Visual)
    const fvSwiper = new Swiper('.fv-swiper', {
        speed: 1500,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        loop: true,
        allowTouchMove: true,
    });

    // 5. Swiper: Gallery (Seamless Marquee)
    const gallerySwiper = new Swiper('.gallery-swiper', {
        slidesPerView: 1.5,
        spaceBetween: 20,
        loop: true,
        speed: 8000, // Very slow and steady
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        freeMode: true,
        breakpoints: {
            640: { slidesPerView: 2.5 },
            1024: { slidesPerView: 4.5 }
        }
    });

    // 6. Fancybox (Lightbox Integration)
    Fancybox.bind('[data-fancybox="gallery"]', {
        // Customizations for centering and cleaner close button
        closeButton: true,
        mainClass: 'custom-fancybox',
        template: {
            closeButton: '<button data-fancybox-close class="f-button is-close-btn" title="Close"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="2.5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8"><path d="M18 6L6 18M6 6l12 12"/></svg></button>',
        },
        infinite: true,
        startIndex: 0,
    });

    // 7. Swiper: Voice
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });

    // 7. Swiper: Price/Area Carousel
    const priceSwiper = new Swiper('.price-swiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 1500,
        autoplay: {
            delay: 3500,
            disableOnInteraction: false,
        },
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
    });

    // 8. Lightbox (Luminous)
    const luminousItems = document.querySelectorAll('.gallery-item');
    if (luminousItems.length > 0) {
        new LuminousGallery(luminousItems);
    }

    // 8. FAQ Accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all other items
            document.querySelectorAll('.accordion-item').forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Open clicked item if it was not active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 9. Page Top Button
    if (pageTopBtn) {
        pageTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 10. Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offset = 80; // Header height
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = target.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 12. Scroll Reveal Animation
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Start early
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // 13. Right Click Protection
    document.addEventListener('contextmenu', (e) => {
        // e.preventDefault();
    });
});
