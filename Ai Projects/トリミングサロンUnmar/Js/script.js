document.addEventListener('DOMContentLoaded', () => {

    /* --- Swiper Instances --- */

    // FV Swiper (Fade)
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
        speed: 2000,
    });

    // Gallery Swiper (Carousel)
    const gallerySwiper = new Swiper('.gallery-swiper', {
        slidesPerView: 'auto',
        spaceBetween: 20,
        centeredSlides: false,
        loop: true,
        breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 30,
            }
        },
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
    });

    /* --- Header Scroll Effect --- */
    const header = document.getElementById('header');
    const pageTop = document.getElementById('page-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
            pageTop.classList.add('opacity-100', 'translate-y-0');
            pageTop.classList.remove('opacity-0', 'translate-y-10');
        } else {
            header.classList.remove('scrolled');
            pageTop.classList.remove('opacity-100', 'translate-y-0');
            pageTop.classList.add('opacity-0', 'translate-y-10');
        }
    });

    /* --- Mobile Menu --- */
    const burgerBtn = document.getElementById('burger-btn');
    const closeMenuBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuLinks = document.querySelectorAll('.menu-link');

    const toggleMenu = (open) => {
        if (open) {
            mobileMenu.classList.remove('translate-x-full');
            document.body.style.overflow = 'hidden';
        } else {
            mobileMenu.classList.add('translate-x-full');
            document.body.style.overflow = '';
        }
    };

    burgerBtn.addEventListener('click', () => toggleMenu(true));
    closeMenuBtn.addEventListener('click', () => toggleMenu(false));

    menuLinks.forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });

    /* --- Gallery Modal --- */
    const galleryImgs = document.querySelectorAll('.gallery-img');
    const galleryModal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-img');
    const closeModalBtn = document.getElementById('close-modal');

    galleryImgs.forEach(img => {
        img.addEventListener('click', () => {
            modalImg.src = img.src;
            galleryModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    });

    galleryModal.addEventListener('click', (e) => {
        if (e.target !== modalImg) {
            galleryModal.classList.remove('show');
            document.body.style.overflow = '';
        }
    });

    /* --- Right Click Disable --- */
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

    /* --- Smooth Scroll for Anchor Links --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* --- Scroll Reveal Animation --- */
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

});
