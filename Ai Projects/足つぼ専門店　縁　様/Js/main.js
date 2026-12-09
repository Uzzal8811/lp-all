document.addEventListener('DOMContentLoaded', () => {

    /* =======================================================
       1. 右クリック・キーボード禁止の実装 (コピペ防止)
    ======================================================= */
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });

    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 'a' || e.key === 's')) {
            e.preventDefault();
        }
    });

    /* =======================================================
       2. Entrance Animation (Reveal)
    ======================================================= */
    const revealElements = document.querySelectorAll('[class*="reveal-"]');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Compatibility for legacy fade-in
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => revealObserver.observe(el));

    /* =======================================================
       3. Header Scroll Event
    ======================================================= */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    });

    /* =======================================================
       4. ハンバーガーメニューの開閉制御
    ======================================================= */
    const hamburgerBtn = document.getElementById('hamburger');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const spMenu = document.getElementById('sp-menu');
    const spNavLinks = document.querySelectorAll('.sp-nav-link');

    let isMenuOpen = false;

    const toggleMenu = () => {
        isMenuOpen = !isMenuOpen;
        
        if (isMenuOpen) {
            // 開く
            spMenu.style.transform = 'translateX(0)';
            document.body.classList.add('no-scroll');
        } else {
            // 閉じる
            spMenu.style.transform = 'translateX(100%)';
            document.body.classList.remove('no-scroll');
        }
    };

    if (hamburgerBtn) hamburgerBtn.addEventListener('click', toggleMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', toggleMenu);

    spNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) {
                toggleMenu();
            }
        });
    });

    /* =======================================================
       4. Scroll To Top ボタンの表示制御
    ======================================================= */
    const scrollToTopBtn = document.getElementById('scrollToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > window.innerHeight / 2) {
            scrollToTopBtn.classList.remove('opacity-0', 'invisible');
            scrollToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            scrollToTopBtn.classList.add('opacity-0', 'invisible');
            scrollToTopBtn.classList.remove('opacity-100', 'visible');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* FV Animation Trigger */
    const fvElements = document.querySelectorAll('.fv-subtitle, .fv-title, .fv-badge-container, .collage-item');
    setTimeout(() => {
        fvElements.forEach(el => el.classList.add('is-revealed'));
    }, 400);

    /* Collage Slideshow Logic */
    const collageSliderItems = document.querySelectorAll('.collage-item');
    if (collageSliderItems.length > 0) {
        setInterval(() => {
            collageSliderItems.forEach(item => {
                const imgs = item.querySelectorAll('img');
                if (imgs.length <= 1) return;
                
                const currentActive = item.querySelector('img.active');
                const currentIndex = Array.from(imgs).indexOf(currentActive);
                const nextIndex = (currentIndex + 1) % imgs.length;
                
                currentActive.classList.remove('active');
                imgs[nextIndex].classList.add('active');
            });
        }, 5000); // Change image every 5 seconds
    }

    /* =======================================================
       6. カスタムLightbox（Next/Prev制御）
    ======================================================= */
    const lightbox = document.getElementById('custom-lightbox');
    const lightboxImg = document.getElementById('custom-lightbox-img');
    const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
    const lightboxNextBtn = document.getElementById('lightbox-next');
    const lightboxPrevBtn = document.getElementById('lightbox-prev');
    
    // Group1側の1〜12画像要素を取得（複製されたmarquee画像はindex計算から外すか、共有するか）
    // ここではGroup1（最初半分）の要素だけを対象にArray化
    const allGalleryImgsNode = document.querySelectorAll('.marquee-item img');
    // 実ソースの画像（1~12の一巡）だけをユニークに扱う方がシンプル
    let uniqueImgSrcs = [];
    allGalleryImgsNode.forEach(img => {
        if (!uniqueImgSrcs.includes(img.src)) {
            uniqueImgSrcs.push(img.src);
        }
    });

    let currentImgIndex = 0;

    const openLightbox = (src) => {
        currentImgIndex = uniqueImgSrcs.indexOf(src);
        if (currentImgIndex === -1) currentImgIndex = 0;

        lightboxImg.src = uniqueImgSrcs[currentImgIndex];
        
        lightbox.classList.remove('hidden');
        // 少し遅延させないとtransitionが効かない
        requestAnimationFrame(() => {
            lightbox.classList.remove('opacity-0');
            lightbox.classList.add('opacity-100');
        });
        document.body.classList.add('no-scroll');
    };

    const closeLightbox = () => {
        lightbox.classList.remove('opacity-100');
        lightbox.classList.add('opacity-0');
        setTimeout(() => {
            lightbox.classList.add('hidden');
            document.body.classList.remove('no-scroll');
            lightboxImg.src = '';
        }, 300);
    };

    const showNext = (e) => {
        e.stopPropagation();
        currentImgIndex = (currentImgIndex + 1) % uniqueImgSrcs.length;
        lightboxImg.src = uniqueImgSrcs[currentImgIndex];
    };

    const showPrev = (e) => {
        e.stopPropagation();
        currentImgIndex = (currentImgIndex - 1 + uniqueImgSrcs.length) % uniqueImgSrcs.length;
        lightboxImg.src = uniqueImgSrcs[currentImgIndex];
    };

    if (lightbox) {
        // 全ギャラリー画像にクリックイベントを結びつける
        allGalleryImgsNode.forEach(img => {
            img.addEventListener('click', (e) => {
                // 親のmarqueeを止めないためstopPropagation
                e.stopPropagation(); 
                openLightbox(img.src);
            });
        });

        // ボタンのイベント
        lightboxCloseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeLightbox();
        });
        lightboxNextBtn.addEventListener('click', showNext);
        lightboxPrevBtn.addEventListener('click', showPrev);

        // 背景クリックで閉じる（画像やボタン以外）
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.closest('#custom-lightbox > div') === e.target) {
                closeLightbox();
            }
        });
    }
});
