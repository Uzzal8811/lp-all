document.addEventListener('DOMContentLoaded', () => {

    /* ==============================
       1. コピペ・右クリック防止
    ============================== */
    document.addEventListener('contextmenu', event => event.preventDefault());

    /* ==============================
       2. ハンバーガーメニュー (SP)
    ============================== */
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (hamburgerBtn && closeMenuBtn && mobileMenu) {
        hamburgerBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            hamburgerBtn.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            hamburgerBtn.classList.remove('active');
            document.body.style.overflow = '';
        });

        // リンククリック時もメニューを閉じる
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                hamburgerBtn.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    /* ==============================
       3. FV & Voice Sections
       FV Slider with Zoom & Fade transition
    ============================== */
    const fvSlider = document.getElementById('fv-slider');
    if (fvSlider) {
        const slides = fvSlider.querySelectorAll('.fv-slide');
        let currentSlide = 0;
        const totalSlides = slides.length;

        setInterval(() => {
            const prevSlide = slides[currentSlide];
            prevSlide.classList.remove('active');
            prevSlide.classList.add('fade-out');

            // Remove the animation persistence class after the 2s opacity transition is complete
            setTimeout(() => {
                prevSlide.classList.remove('fade-out');
            }, 2500);

            // Increment index
            currentSlide = (currentSlide + 1) % totalSlides;

            // Activate next slide
            slides[currentSlide].classList.add('active');
        }, 5000); // Change slide every 5 seconds
    }

    /* ==============================
       4. ギャラリー (CSS marquee – Swiper不要)
       Gallery uses CSS animation. No JS needed here.
    ============================== */

    /* ==============================
       6. Scroll to Top ボタン
    ============================== */
    const scrollTopBtn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
        if (scrollTopBtn) {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('show');
            } else {
                scrollTopBtn.classList.remove('show');
            }
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ==============================
       7. ライトボックス (Gallery Popup Slider)
    ============================== */
    const galleryImages = document.querySelectorAll('.gallery-img-trigger');
    const lightboxOverlay = document.getElementById('lightbox-overlay');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxCounter = document.getElementById('lightbox-counter');

    if (lightboxOverlay && lightboxImg && lightboxClose) {
        // Collect all image sources from gallery triggers
        const imgSrcs = Array.from(galleryImages).map(img => img.getAttribute('src'));
        let currentIndex = 0;

        // ── helpers ──────────────────────────────────────
        function showLightbox(index) {
            currentIndex = (index + imgSrcs.length) % imgSrcs.length;

            // Fade out, swap src, fade in
            lightboxImg.classList.remove('loaded');
            lightboxImg.setAttribute('src', imgSrcs[currentIndex]);
            lightboxImg.onload = () => lightboxImg.classList.add('loaded');

            // Update counter
            if (lightboxCounter) {
                lightboxCounter.textContent = `${currentIndex + 1} / ${imgSrcs.length}`;
            }

            // Show/hide arrows when only 1 image
            const showNav = imgSrcs.length > 1;
            if (lightboxPrev) lightboxPrev.style.display = showNav ? 'flex' : 'none';
            if (lightboxNext) lightboxNext.style.display = showNav ? 'flex' : 'none';

            lightboxOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            lightboxOverlay.classList.remove('active');
            lightboxImg.classList.remove('loaded');
            lightboxImg.setAttribute('src', '');
            document.body.style.overflow = '';
        }

        // ── open on gallery image click ──────────────────
        galleryImages.forEach((img, i) => {
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', () => showLightbox(i));
        });

        // ── navigation ───────────────────────────────────
        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                showLightbox(currentIndex - 1);
            });
        }

        if (lightboxNext) {
            lightboxNext.addEventListener('click', (e) => {
                e.stopPropagation();
                showLightbox(currentIndex + 1);
            });
        }

        // ── close ─────────────────────────────────────────
        lightboxClose.addEventListener('click', closeLightbox);

        // Click backdrop to close
        lightboxOverlay.addEventListener('click', (e) => {
            if (e.target === lightboxOverlay) closeLightbox();
        });

        // Keyboard: ← → Escape
        document.addEventListener('keydown', (e) => {
            if (!lightboxOverlay.classList.contains('active')) return;
            if (e.key === 'ArrowLeft') showLightbox(currentIndex - 1);
            if (e.key === 'ArrowRight') showLightbox(currentIndex + 1);
            if (e.key === 'Escape') closeLightbox();
        });
    }

    /* ==============================
       8. Case Sliders (Fade Effect)
    ============================== */
    // Case 1: Manual only, with left/right arrows
    const case1Slider = document.querySelector('.case-slider-1');
    if (case1Slider && typeof Swiper !== 'undefined') {
        new Swiper(case1Slider, {
            effect: 'fade',
            fadeEffect: { crossFade: true },
            loop: true,
            autoHeight: true,
            speed: 800,
            autoplay: false,
            navigation: {
                nextEl: case1Slider.querySelector('.case1-next'),
                prevEl: case1Slider.querySelector('.case1-prev'),
            },
            pagination: {
                el: case1Slider.querySelector('.swiper-pagination'),
                clickable: true,
            },
            allowTouchMove: true
        });
    }

    // Case 2-5: Manual, with arrows
    [2, 3, 4, 5].forEach(n => {
        const el = document.querySelector(`.case-slider-${n}`);
        if (el && typeof Swiper !== 'undefined') {
            new Swiper(el, {
                effect: 'fade',
                fadeEffect: { crossFade: true },
                loop: true,
                autoHeight: true,
                speed: 800,
                autoplay: false,
                navigation: {
                    nextEl: el.querySelector(`.case${n}-next`),
                    prevEl: el.querySelector(`.case${n}-prev`),
                },
                pagination: {
                    el: el.querySelector('.swiper-pagination'),
                    clickable: true,
                },
                allowTouchMove: true
            });
        }
    });

    // All OTHER case sliders (no specific class): autoplay
    const caseSliders = document.querySelectorAll('.case-slider:not(.case-slider-1):not(.case-slider-2):not(.case-slider-3):not(.case-slider-4):not(.case-slider-5)');
    if (caseSliders.length > 0 && typeof Swiper !== 'undefined') {
        caseSliders.forEach(slider => {
            new Swiper(slider, {
                effect: 'fade',
                fadeEffect: {
                    crossFade: true
                },
                loop: true,
                autoHeight: true,
                speed: 1500,
                autoplay: {
                    delay: 4000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: slider.querySelector('.swiper-pagination'),
                    clickable: true,
                },
                allowTouchMove: true
            });
        });
    }
});
