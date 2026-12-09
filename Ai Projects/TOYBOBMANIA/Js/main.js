document.addEventListener('DOMContentLoaded', function () {
    // --------------------------------------------------
    // Swiper - First View (FV)
    // --------------------------------------------------
    const fvSwiper = new Swiper('.fv-swiper', {
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 2000,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
    });

    // --------------------------------------------------
    // Swiper - Gallery
    // --------------------------------------------------
    const gallerySwiper = new Swiper('.gallery-swiper', {
        loop: true,
        slidesPerView: 1.5,
        spaceBetween: 20,
        centeredSlides: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        speed: 6000,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 20,
            }
        }
    });

    // --------------------------------------------------
    // Swiper - Voice
    // --------------------------------------------------
    const voiceSwiper = new Swiper('.voice-swiper', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 20,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        speed: 8000,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 2.5,
            }
        }
    });

    // --------------------------------------------------
    // Swiper - Staff
    // --------------------------------------------------
    const staffSwiper = new Swiper('.staff-swiper', {
        loop: true,
        slidesPerView: 2,
        spaceBetween: 20,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        speed: 5000,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        breakpoints: {
            640: {
                slidesPerView: 3,
                spaceBetween: 30,
            },
            768: {
                slidesPerView: 4,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 5,
                spaceBetween: 40,
            }
        }
    });

    // --------------------------------------------------
    // GLightbox (Lightbox)
    // --------------------------------------------------
    const lightbox = GLightbox({
        selector: '.glightbox',
        loop: true,
        autoplayVideos: true
    });

    // --------------------------------------------------
    // Hamburger Menu (SP)
    // --------------------------------------------------
    const hamburger = document.getElementById('js-hamburger');
    const spMenu = document.getElementById('js-sp-menu');
    const spLinks = document.querySelectorAll('.js-sp-link');
    const spClose = document.getElementById('js-sp-close');

    const toggleMenu = () => {
        spMenu.classList.toggle('is-open');
        hamburger.classList.toggle('is-active');
        document.body.classList.toggle('overflow-hidden');
    };

    hamburger.addEventListener('click', toggleMenu);
    spLinks.forEach(link => link.addEventListener('click', toggleMenu));

    // Close button
    if (spClose) {
        spClose.addEventListener('click', toggleMenu);
    }

    // --------------------------------------------------
    // Page Top Button Visibility
    // --------------------------------------------------
    const pagetop = document.getElementById('js-pagetop');

    if (pagetop) {
        const togglePageTop = () => {
            if (window.scrollY > 300) {
                pagetop.classList.add('is-visible');
            } else {
                pagetop.classList.remove('is-visible');
            }
        };

        window.addEventListener('scroll', togglePageTop);
        togglePageTop(); // Initial check

        pagetop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --------------------------------------------------
    // Header Scroll Styling
    // --------------------------------------------------
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('bg-white/100', 'shadow-md');
            header.classList.remove('bg-white/90');
        } else {
            header.classList.remove('bg-white/100', 'shadow-md');
            header.classList.add('bg-white/90');
        }
    });

    // --------------------------------------------------
    // Right Click Prevention
    // --------------------------------------------------
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        // alert('画像の無断使用・転載はご遠慮ください。'); // Optional
    });

    // --------------------------------------------------
    // Smooth Scroll for Navigation
    // --------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                const offset = 80;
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
});
