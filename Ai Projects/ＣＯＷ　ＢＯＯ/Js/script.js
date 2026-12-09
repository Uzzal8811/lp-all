document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================
       Right Click (Context Menu) Disable
    ========================================================= */
    document.addEventListener('contextmenu', event => event.preventDefault());

    /* =========================================================
       Hamburger Menu Logic
    ========================================================= */
    const hamburger = document.getElementById('hamburger-btn');
    const closeBtn = document.getElementById('sp-nav-close');
    const spNavOverlay = document.getElementById('sp-nav-overlay');
    const spNavLinks = document.querySelectorAll('.sp-nav-link');

    const toggleMenu = () => {
        spNavOverlay.classList.toggle('active');
        document.body.style.overflow = spNavOverlay.classList.contains('active') ? 'hidden' : '';
    };

    if (hamburger) hamburger.addEventListener('click', toggleMenu);
    if (closeBtn) closeBtn.addEventListener('click', toggleMenu);

    // Close when clicking a link
    spNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (spNavOverlay.classList.contains('active')) toggleMenu();
        });
    });

    /* =========================================================
       Swiper settings
    ========================================================= */
    // Main Visual Slider (FV)
    const fvSwiper = new Swiper('.fv-swiper', {
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 1500,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        allowTouchMove: true, // Swiping allowed
    });

    // Menu/Price Slider
    const priceSwiper = new Swiper('.price-swiper', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 20,
        autoplay: {
            delay: 3500,
            disableOnInteraction: false
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 30
            }
        }
    });

    // Gallery Slider (Seamless continuous scroll)
    const gallerySwiper = new Swiper('.gallery-swiper', {
        loop: true,
        slidesPerView: 'auto',
        spaceBetween: 20,
        speed: 8000,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        allowTouchMove: false,
        freeMode: true,
        loopedSlides: 12, // Increased to prevent gaps on wide screens
    });

    /* =========================================================
       Lightbox (GLightbox) Initialization
    ========================================================= */
    const lightbox = GLightbox({
        selector: '.glightbox',
        loop: true,
        openEffect: 'zoom',
        closeEffect: 'fade',
        closeButton: true,
        touchNavigation: true,
        keyboardNavigation: true
    });

    /* =========================================================
       Page Top Button Logic
    ========================================================= */
    const pageTopBtn = document.getElementById('page-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            pageTopBtn.classList.add('show');
        } else {
            pageTopBtn.classList.remove('show');
        }
    });

    pageTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});
