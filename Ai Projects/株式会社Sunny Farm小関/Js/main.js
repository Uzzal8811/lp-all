document.addEventListener('DOMContentLoaded', () => {
    
    // --- Swiper: FV (First View) ---
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        speed: 1500,
    });

    // --- Swiper: Voice ---
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        }
    });

    // --- Hamburger Menu Fix ---
    const hamburger = document.getElementById('js-hamburger');
    const spMenu = document.getElementById('js-sp-menu');
    const spClose = document.getElementById('js-sp-close');
    const spLinks = document.querySelectorAll('.sp-menu__list a');

    const openMenu = () => {
        spMenu.classList.add('is-active');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        spMenu.classList.remove('is-active');
        document.body.style.overflow = '';
    };

    hamburger.addEventListener('click', openMenu);
    spClose.addEventListener('click', closeMenu);

    spLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // --- Luminous (Lightbox) Refined ---
    const galleryLinks = document.querySelectorAll('.gallery-item-link');
    if (galleryLinks.length > 0) {
        new LuminousGallery(galleryLinks, {
            arrowNavigation: true,
        }, {
            caption: null,
            closeButton: true,
            closeOnScroll: false,
            // Customizing the markup to match the center-align requirement
            namespace: 'lum'
        });
    }

    // --- Fade Animation (Intersection Observer) ---
    const faders = document.querySelectorAll('.fade-in-up');
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            appearOnScroll.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- Back to Top ---
    const backToTop = document.getElementById('js-back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('is-visible');
        } else {
            backToTop.classList.remove('is-visible');
        }
    });

    // --- Disable Right Click ---
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    }, false);

    // --- Smooth Scroll ---
    const headerHeight = window.innerWidth > 768 ? 90 : 70;
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

});
