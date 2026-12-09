document.addEventListener('DOMContentLoaded', () => {
    
    // --- Header Scroll Effect ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Hamburger Menu ---
    const menuTrigger = document.getElementById('menuTrigger');
    const menuClose = document.getElementById('menuClose');
    const overlay = document.getElementById('hamburgerOverlay');
    const menuLinks = document.querySelectorAll('.menu-link');

    const toggleMenu = (show) => {
        if (show) {
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    menuTrigger.addEventListener('click', () => toggleMenu(true));
    menuClose.addEventListener('click', () => toggleMenu(false));
    menuLinks.forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });

    // --- Swiper: First View (FV) ---
    const fvSwiper = new Swiper('.swiper-fv', {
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

    // --- Swiper: Gallery ---
    const gallerySwiper = new Swiper('.gallery-swiper', {
        slidesPerView: 1.2,
        spaceBetween: 20,
        centeredSlides: true,
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 40,
            }
        }
    });

    // --- Swiper: Voice ---
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1.1,
        spaceBetween: 15,
        centeredSlides: true,
        loop: true,
        autoplay: {
            delay: 5000,
        },
        breakpoints: {
            768: {
                slidesPerView: 2.5,
                spaceBetween: 30,
            }
        }
    });

    // --- Lightbox ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const closeLightbox = document.getElementById('closeLightbox');
    const thumbs = document.querySelectorAll('.gallery-thumb');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const fullSrc = thumb.getAttribute('src');
            lightboxImg.setAttribute('src', fullSrc);
            lightbox.classList.remove('invisible');
            lightbox.classList.add('opacity-100');
            document.body.style.overflow = 'hidden';
        });
    });

    const hideLightbox = () => {
        lightbox.classList.add('invisible');
        lightbox.classList.remove('opacity-100');
        document.body.style.overflow = '';
    };

    closeLightbox.addEventListener('click', hideLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) hideLightbox();
    });

    // --- Back to Top ---
    const backToTop = document.getElementById('backToTop');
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

    // --- Right Click Prevention (as requested) ---
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

});
