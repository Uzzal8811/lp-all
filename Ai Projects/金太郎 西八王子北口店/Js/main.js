/**
 * 金太郎 西八王子北口店 LP JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {

    /* 1. ハンバーガーメニュー (SP) */
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const spMenu = document.getElementById('sp-menu');
    const spMenuLinks = document.querySelectorAll('.menu-link');
    const spCloseBtn = document.getElementById('sp-close-btn');

    const toggleMenu = () => {
        const isActive = spMenu.classList.contains('opacity-100');

        if (isActive) {
            // 閉じる
            spMenu.classList.remove('opacity-100', 'pointer-events-auto');
            spMenu.classList.add('opacity-0', 'pointer-events-none');
            hamburgerBtn.classList.remove('active');
            document.body.style.overflow = '';
        } else {
            // 開く
            spMenu.classList.remove('opacity-0', 'pointer-events-none');
            spMenu.classList.add('opacity-100', 'pointer-events-auto');
            hamburgerBtn.classList.add('active');
            document.body.style.overflow = 'hidden'; // 背景スクロール禁止
        }
    };

    hamburgerBtn.addEventListener('click', toggleMenu);
    spCloseBtn.addEventListener('click', toggleMenu);

    spMenuLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    /* 2. FV Swiper (Neon Card Style) */
    if (document.querySelector('.neon-swiper')) {
        new Swiper('.neon-swiper', {
            loop: true,
            speed: 800,
            centeredSlides: true,
            slidesPerView: 'auto',
            spaceBetween: 20,
            autoplay: {
                delay: 3500,
                disableOnInteraction: false,
            }
        });
    }

    /* 3. Gallery Swiper (Continuous Ticker Style) */
    if (document.querySelector('.gallery-swiper')) {
        new Swiper('.gallery-swiper', {
            loop: true,
            slidesPerView: 'auto',
            spaceBetween: 20,
            speed: 5000,
            autoplay: {
                delay: 0,
                disableOnInteraction: false,
            },
            freeMode: true,
            allowTouchMove: false, // Prevent interruption
            breakpoints: {
                // PC時
                1024: {
                    spaceBetween: 20,
                }
            }
        });
    }

    /* 4. Gallery Lightbox (Luminous) */
    const glightboxElements = document.querySelectorAll('.glightbox');
    if (glightboxElements.length > 0 && typeof LuminousGallery !== 'undefined') {
        new LuminousGallery(glightboxElements);
    }

    /* 5. ヘッダースクロール追従 & "TOPへ戻る"ボタン表示制御 */
    const header = document.getElementById('header');
    const toTopBtn = document.getElementById('to-top-btn');
    let lastScrollY = window.scrollY;

    const onScroll = () => {
        const currentScrollY = window.scrollY;

        // "TOPへ戻る"ボタンの表示・非表示
        if (currentScrollY > 500) {
            toTopBtn.classList.remove('opacity-0', 'invisible');
            toTopBtn.classList.add('opacity-100', 'visible');
        } else {
            toTopBtn.classList.add('opacity-0', 'invisible');
            toTopBtn.classList.remove('opacity-100', 'visible');
        }

        // ヘッダーの表示・非表示 (上スクロールで表示、下スクロールで非表示)
        // FVエリア(約100vh)を超えたあたりから処理
        if (currentScrollY > window.innerHeight / 2) {
            if (currentScrollY > lastScrollY) {
                // Downscroll
                header.classList.add('translate-y-[-100%]');
                header.classList.remove('translate-y-0');
            } else {
                // Upscroll
                header.classList.add('translate-y-0');
                header.classList.remove('translate-y-[-100%]');
            }
        } else {
            // トップ付近
            header.classList.add('translate-y-0');
            header.classList.remove('translate-y-[-100%]');
        }

        lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    /* 6. "TOPへ戻る"ボタンスムーズスクロール */
    toTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* 7. フッター年号自動取得 */
    const yearElem = document.getElementById('year');
    if (yearElem) {
        yearElem.textContent = new Date().getFullYear();
    }

    /* 8. 右クリック禁止 (HTML属性 + JS制御念の為) */
    document.addEventListener('contextmenu', event => event.preventDefault());

    /* 9. Scroll Fade Animations */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in, .fade-in-up');
    fadeElements.forEach(el => {
        observer.observe(el);
    });

});
