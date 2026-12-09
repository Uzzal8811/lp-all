/* Js/main.js */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Swiper FV (Crossfade)
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        speed: 2000,
        autoHeight: true,
    });


    // 3. Swiper Voice
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        centeredSlides: false,
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
        }
    });

    // 4. Mobile Menu Toggle
    const menuOpenBtn = document.getElementById('menu-open');
    const menuCloseBtn = document.getElementById('menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuLinks = mobileMenu.querySelectorAll('a');

    const openMenu = () => {
        mobileMenu.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        mobileMenu.classList.add('translate-x-full');
        document.body.style.overflow = 'auto';
    };

    menuOpenBtn.addEventListener('click', openMenu);
    menuCloseBtn.addEventListener('click', closeMenu);
    menuLinks.forEach(link => link.addEventListener('click', closeMenu));

    // 5. Scroll Header & ToTop Logic
    const header = document.getElementById('header');
    const scrollTop = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('header-scrolled');
            scrollTop.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');
        } else {
            header.classList.remove('header-scrolled');
            scrollTop.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
        }
    });

    scrollTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 6. Lightbox (Glightbox)
    const lightbox = GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        loop: true,
        zoomable: false,
        draggable: false,
        width: '90vw',
        height: '85vh'
    });

    // 7. Copy Protection (Context Menu & Copy Event)
    const preventCopy = (e) => e.preventDefault();
    document.addEventListener('contextmenu', preventCopy);
    document.addEventListener('copy', preventCopy);
    document.addEventListener('dragstart', (e) => {
        if (e.target.tagName.toLowerCase() === 'img') e.preventDefault();
    });

    // 8. Intersection Observer for Reveals
    const observerOptions = {
        threshold: 0.1
    };

    const revealElements = document.querySelectorAll('section, h2, h3, .swiper-slide');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        el.classList.add('reveal'); // Can add via CSS too
        observer.observe(el);
    });
});
