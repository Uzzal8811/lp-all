document.addEventListener('DOMContentLoaded', () => {

    // 1. Right Click Prevention
    document.addEventListener('contextmenu', event => event.preventDefault());

    // 2. Header Scroll Effect & Back to Top visibility
    const header = document.getElementById('header');
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-md');
        } else {
            header.classList.remove('shadow-md');
        }

        if (window.scrollY > 500) {
            backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
            backToTopBtn.classList.add('opacity-100', 'pointer-events-auto');
        } else {
            backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
            backToTopBtn.classList.remove('opacity-100', 'pointer-events-auto');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 3. Hamburger Menu
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const spMenu = document.getElementById('sp-menu');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const spMenuLinks = document.querySelectorAll('.sp-menu-link');

    const toggleMenu = () => {
        const isClosed = spMenu.classList.contains('opacity-0');
        if (isClosed) {
            spMenu.classList.remove('opacity-0', 'pointer-events-none');
            hamburgerBtn.classList.add('active');
            document.body.style.overflow = 'hidden'; 
        } else {
            spMenu.classList.add('opacity-0', 'pointer-events-none');
            hamburgerBtn.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    hamburgerBtn.addEventListener('click', toggleMenu);
    closeMenuBtn.addEventListener('click', toggleMenu);
    spMenuLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // 4. Swiper Initialization

    // First View Swiper (Crossfade)
    new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 2000,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        loop: true,
        allowTouchMove: true, 
    });

    // Marquee Gallery is now handled by pure CSS for an uninterrupted infinite loop

    // Voice Swiper (Carousel)
    new Swiper('.voice-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.voice-pagination',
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

    // 5. Lightbox for Gallery (GLightbox)
    // Professional, vertically & horizontally centered, simple 'x' close and next/prev arrows
    if (typeof GLightbox !== 'undefined') {
        const lightbox = GLightbox({
            selector: '.glightbox',
            touchNavigation: true,
            loop: true,
            autoplayVideos: true,
            zoomable: false // Prevent extra zoom icon logic
        });
    }

    // 6. AOS Animation
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 50,
        });
    }

});
