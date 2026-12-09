document.addEventListener('DOMContentLoaded', function () {

    /* --- ハンバーガーメニュー制御 --- */
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleMenu() {
        mobileMenu.classList.toggle('open');
        // スクロール制御
        if (mobileMenu.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    if (menuBtn && closeBtn && mobileMenu) {
        menuBtn.addEventListener('click', toggleMenu);
        closeBtn.addEventListener('click', toggleMenu);
        mobileLinks.forEach(link => {
            link.addEventListener('click', toggleMenu);
        });
    }

    /* --- Gallery Swiper 初期化 --- */
    const gallerySwiper = new Swiper('.gallerySwiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        navigation: {
            nextEl: '.gallerySwiper .swiper-button-next',
            prevEl: '.gallerySwiper .swiper-button-prev',
        },
        pagination: {
            el: '.gallerySwiper .swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        },
        autoplay: {
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
        },
        speed: 600,
    });

    /* --- Gallery Lightbox --- */
    const galleryData = [
        { src: 'img/gallery1.png', caption: 'くつろぎの空間' },
        { src: 'img/gallery2.jpg', caption: 'ヘアスタイリング' },
        { src: 'img/gallery3.png', caption: '本格ヘッドスパ' },
        { src: 'img/gallery4.jpg', caption: 'カラーリング' },
        { src: 'img/gallery5.jpg', caption: '丁寧なヘアカット' },
        { src: 'img/gallery6.png', caption: '美髪トリートメント' }
    ];

    const lightbox = document.getElementById('gallery-lightbox');
    const lbImg = document.getElementById('lb-img');
    const lbCaption = document.getElementById('lb-caption');
    const lbCounter = document.getElementById('lb-counter');
    const lbClose = document.getElementById('lb-close');
    const lbPrev = document.getElementById('lb-prev');
    const lbNext = document.getElementById('lb-next');
    let lbIndex = 0;

    function openLightbox(index) {
        lbIndex = ((index % galleryData.length) + galleryData.length) % galleryData.length;
        lbImg.src = galleryData[lbIndex].src;
        lbImg.alt = galleryData[lbIndex].caption;
        lbCaption.textContent = galleryData[lbIndex].caption;
        lbCounter.textContent = (lbIndex + 1) + ' / ' + galleryData.length;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        if (gallerySwiper && gallerySwiper.autoplay) {
            gallerySwiper.autoplay.stop();
        }
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        lbImg.src = '';
        if (gallerySwiper && gallerySwiper.autoplay) {
            gallerySwiper.autoplay.start();
        }
    }

    function lbShowNext() {
        lbIndex = (lbIndex + 1) % galleryData.length;
        lbImg.src = galleryData[lbIndex].src;
        lbImg.alt = galleryData[lbIndex].caption;
        lbCaption.textContent = galleryData[lbIndex].caption;
        lbCounter.textContent = (lbIndex + 1) + ' / ' + galleryData.length;
    }

    function lbShowPrev() {
        lbIndex = (lbIndex - 1 + galleryData.length) % galleryData.length;
        lbImg.src = galleryData[lbIndex].src;
        lbImg.alt = galleryData[lbIndex].caption;
        lbCaption.textContent = galleryData[lbIndex].caption;
        lbCounter.textContent = (lbIndex + 1) + ' / ' + galleryData.length;
    }

    // Click on gallery card
    document.querySelectorAll('.gallery-slide-item').forEach(function (el) {
        el.addEventListener('click', function (e) {
            e.stopPropagation();
            const src = el.getAttribute('data-src');
            const idx = galleryData.findIndex(function (g) { return g.src === src; });
            openLightbox(idx >= 0 ? idx : 0);
        });
    });

    // Close button
    if (lbClose) {
        lbClose.addEventListener('click', function (e) {
            e.stopPropagation();
            closeLightbox();
        });
    }

    // Click on dark backdrop to close
    if (lightbox) {
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) { closeLightbox(); }
        });
    }

    // Prev / Next
    if (lbPrev && lbNext) {
        lbPrev.addEventListener('click', function (e) { e.stopPropagation(); lbShowPrev(); });
        lbNext.addEventListener('click', function (e) { e.stopPropagation(); lbShowNext(); });
    }

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') { closeLightbox(); }
        else if (e.key === 'ArrowRight') { lbShowNext(); }
        else if (e.key === 'ArrowLeft') { lbShowPrev(); }
    });

    /* --- Voice Swiper 初期化 --- */
    const voiceSwiper = new Swiper('.voiceSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
    });

    /* --- ヘッダースクロール制御 --- */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-md');
        } else {
            header.classList.remove('shadow-md');
        }
    });

    /* --- Scroll Reveal System --- */
    const revealItems = document.querySelectorAll('.service-reveal, .reveal-on-scroll');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    revealItems.forEach(item => revealObserver.observe(item));

    /* --- Prevent Right Click --- */
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

    /* --- Back to Top Button --- */
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
                backToTopBtn.classList.add('opacity-100');
            } else {
                backToTopBtn.classList.remove('opacity-100');
                backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
