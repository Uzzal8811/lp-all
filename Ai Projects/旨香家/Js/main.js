document.addEventListener('DOMContentLoaded', () => {

    /* --- Navigation & Header --- */
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const spMenu = document.getElementById('sp-menu');
    const spNavLinks = document.querySelectorAll('.nav-link-sp');

    // Sticky Header on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });


    // Mobile Menu Toggle
    const openMenu = () => {
        spMenu.classList.remove('opacity-0', 'pointer-events-none');
        spMenu.classList.add('opacity-100', 'pointer-events-auto');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        spMenu.classList.add('opacity-0', 'pointer-events-none');
        spMenu.classList.remove('opacity-100', 'pointer-events-auto');
        document.body.style.overflow = '';
    };

    navToggle.addEventListener('click', openMenu);
    navClose.addEventListener('click', closeMenu);
    spNavLinks.forEach(link => link.addEventListener('click', closeMenu));


    /* --- Swiper Initializations --- */

    // FV Swiper (Crossfade)
    const fvSwiper = new Swiper('.fvSwiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        loop: true,
        speed: 2000,
        grabCursor: true,
        allowTouchMove: true,
    });

    // Voice Swiper

    const voiceSwiper = new Swiper('.voiceSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 6000,
            disableOnInteraction: false,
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



    /* --- Back to Top --- */
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.remove('opacity-0', 'pointer-events-none');
            backToTop.classList.add('opacity-100', 'pointer-events-auto');
        } else {
            backToTop.classList.add('opacity-0', 'pointer-events-none');
            backToTop.classList.remove('opacity-100', 'pointer-events-auto');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* --- Anti-Copy (Disable Right Click) --- */
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

    // Optional: Disable drag and drop on images
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('mousedown', (e) => {
            e.preventDefault();
        });
    });


    /* --- Simple Parallax (Manual for better control) --- */
    const parallaxBg = document.querySelector('.parallax-bg');
    if (parallaxBg) {
        window.addEventListener('scroll', () => {
            let offset = window.pageYOffset;
            // Only move if visible or close to visible
            parallaxBg.style.transform = `translateY(${offset * 0.1}px)`;
        });
    }


    /* --- Scroll Reveal Animation --- */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

});
