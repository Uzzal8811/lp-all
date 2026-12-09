document.addEventListener('DOMContentLoaded', () => {

    // 1. FV Swiper (Crossfade)
    const fvSwiper = new Swiper('.fvSwiper', {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        loop: true,
        autoHeight: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        speed: 2000,
    });

    // 2. Gallery Swiper
    const galSwiper = new Swiper('.galSwiper', {
        slidesPerView: 1.5,
        centeredSlides: true,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 3,
            }
        }
    });

    // 3. Voice Swiper
    const voiceSwiper = new Swiper('.voiceSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        autoplay: { delay: 4000 },
        breakpoints: {
            768: {
                slidesPerView: 3,
            }
        }
    });

    // 4. Hamburger Menu
    const trigger = document.getElementById('menu-trigger');
    const menu = document.getElementById('sp-menu');
    const closeBtn = document.getElementById('menu-close');
    const spLinks = document.querySelectorAll('.sp-link');

    const toggleMenu = () => {
        trigger.classList.toggle('active');
        menu.classList.toggle('opacity-0');
        menu.classList.toggle('pointer-events-none');
        document.body.classList.toggle('overflow-hidden');
    };

    trigger.addEventListener('click', toggleMenu);
    closeBtn.addEventListener('click', toggleMenu);
    spLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // 5. Scroll Header & Top Button
    const topBtn = document.getElementById('top-btn');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            topBtn.classList.add('opacity-100', 'pointer-events-auto');
        } else {
            topBtn.classList.remove('opacity-100', 'pointer-events-auto');
        }
    });

    topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 6. Right Click & Copy Protection
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });

    document.addEventListener('copy', (e) => {
        e.preventDefault();
        return false;
    });

    document.addEventListener('keydown', (e) => {
        // Prevent Ctrl+C, Ctrl+V, Ctrl+U, Ctrl+S, Ctrl+P, F12
        if (
            (e.ctrlKey && (e.key === 'c' || e.key === 'v' || e.key === 'u' || e.key === 's' || e.key === 'p' || e.key === 'a')) ||
            (e.metaKey && (e.key === 'c' || e.key === 'v' || e.key === 'u' || e.key === 's' || e.key === 'p' || e.key === 'a')) ||
            e.key === 'F12'
        ) {
            e.preventDefault();
            return false;
        }
    });

    // 7. Lightbox (Fancybox)
    Fancybox.bind("[data-fancybox]", {
        // Custom options for professional look
        centered: true,
        transitionEffect: "fade",
        buttons: ["close"], // Show only close button as requested
    });

    // 8. Smooth Scroll for all anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});
