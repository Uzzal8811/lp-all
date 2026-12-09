document.addEventListener('DOMContentLoaded', function () {

    // =========================================================================
    // 1. Swiper Initializers
    // =========================================================================

    // FV Swiper (Fade transition)
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 1500, // ゆっくり切り替え
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        loop: true,
        autoHeight: true,
        allowTouchMove: false, // スワイプ禁止（JSで切り替え）
    });

    // Gallery Swiper (Carousel)
    const gallerySwiper = new Swiper('.gallery-swiper', {
        loop: true,
        centeredSlides: true,
        spaceBetween: 20,
        slidesPerView: 'auto',
        loopedSlides: 2,
        speed: 800,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
    });

    // =========================================================================
    // 2. Lightbox (GLightbox)
    // =========================================================================
    const lightbox = GLightbox({
        selector: '.glightbox',
        loop: true,
        closeButton: true,
        touchNavigation: true,
        openEffect: 'zoom',
        closeEffect: 'zoom',
    });

    // =========================================================================
    // 3. Hamburger Menu & Fullscreen Menu
    // =========================================================================
    const header = document.getElementById('header');
    const menuBtn = document.getElementById('menu-btn');
    const menuCloseBtn = document.getElementById('menu-close-btn');
    const spMenu = document.getElementById('sp-menu');
    const spLinks = document.querySelectorAll('.sp-link');

    function toggleMenu() {
        spMenu.classList.toggle('open');
        menuBtn.classList.toggle('active');
        document.body.classList.toggle('overflow-hidden'); // 背景スクロール固定
    }

    menuBtn.addEventListener('click', toggleMenu);
    menuCloseBtn.addEventListener('click', toggleMenu);

    // リンククリック時にメニューを閉じる
    spLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (spMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // =========================================================================
    // 4. Scroll Interactions (Fade In Up & To Top Button)
    // =========================================================================
    const fadeElements = document.querySelectorAll('.fade-in-up');
    const toTopBtn = document.getElementById('to-top');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px', // 少し見えてから発火
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // 一度発火したら解除
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        el.classList.add('fade-in-up'); // クラスが付いてなければ付与（念のため）
        observer.observe(el);
    });

    // Scroll Event for Header & To Top Btn
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Header Background on Scroll
        if (scrollY > 100) {
            header.classList.add('shadow-md', 'bg-white/95');
            toTopBtn.classList.add('show', 'pointer-events-auto');
            toTopBtn.classList.remove('opacity-0', 'pointer-events-none');
        } else {
            header.classList.remove('shadow-md', 'bg-white/95');
            toTopBtn.classList.remove('show', 'pointer-events-auto');
            toTopBtn.classList.add('opacity-0', 'pointer-events-none');
        }
    });

    // To Top Function
    toTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // =========================================================================
    // 5. Right Click Disable & Protection
    // =========================================================================
    document.addEventListener('contextmenu', event => event.preventDefault());

    document.onkeydown = function (e) {
        // F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U を無効化（簡易対策）
        if (e.keyCode == 123) {
            return false;
        }
        if (e.ctrlKey && e.shiftKey && (e.keyCode == 'I'.charCodeAt(0) || e.keyCode == 'J'.charCodeAt(0))) {
            return false;
        }
        if (e.ctrlKey && (e.keyCode == 'U'.charCodeAt(0))) {
            return false;
        }
    }

});
