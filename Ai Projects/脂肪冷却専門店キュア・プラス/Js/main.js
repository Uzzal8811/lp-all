document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================
     * 1. 共通: 右クリック禁止 (コピペ・画像保存防止)
     * ========================================================= */
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });

    /* =========================================================
     * 2. Header / ハンバーガーメニュー
     * ========================================================= */
    const hambergerBtn = document.getElementById('hamburger-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const spNavWrapper = document.getElementById('sp-nav-wrapper');
    const spNavLinks = document.querySelectorAll('.sp-nav-link');

    const toggleMenu = () => {
        spNavWrapper.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    };

    if (hambergerBtn) hambergerBtn.addEventListener('click', toggleMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', toggleMenu);
    spNavLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    /* =========================================================
     * 3. FV Slider (Swiper x Fade)
     * ========================================================= */
    new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 1500,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        loop: true,
        allowTouchMove: true, /* スワイプ可能に */
    });

    /* =========================================================
     * 4. Voice Slider (Carousel)
     * ========================================================= */
    new Swiper('.voice-swiper', {
        slidesPerView: 1.1,
        spaceBetween: 20,
        centeredSlides: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 30,
                centeredSlides: false,
            }
        }
    });

    /* =========================================================
     * 5. Lightbox for Gallery (Professionally Enhanced)
     * ========================================================= */
    const galleryLinks = Array.from(document.querySelectorAll('.gallery-img-link'));
    const modal = document.getElementById('custom-modal');
    const modalImg = document.getElementById('custom-modal-img');
    const modalClose = document.getElementById('custom-modal-close');
    const modalPrev = document.getElementById('custom-modal-prev');
    const modalNext = document.getElementById('custom-modal-next');
    let currentIndex = 0;

    const updateModalImage = (index) => {
        if (!galleryLinks || galleryLinks.length === 0) return;
        
        // Ensure index is within bounds
        if (index < 0) index = galleryLinks.length - 1;
        if (index >= galleryLinks.length) index = 0;
        currentIndex = index;

        const targetLink = galleryLinks[currentIndex];
        if (targetLink) {
            // Priority: data-src -> child img src
            const thumbImg = targetLink.querySelector('img');
            const src = targetLink.getAttribute('data-src') || (thumbImg ? thumbImg.getAttribute('src') : null);
            
            if (src) {
                // Hide current image before swap
                modalImg.style.opacity = '0';

                // Ensure opacity is restored only AFTER the new image is ready
                const imgLoader = new Image();
                imgLoader.onload = () => {
                    modalImg.src = src;
                    modalImg.style.opacity = '1';
                };
                imgLoader.src = src;
            }
        }
    };

    galleryLinks.forEach((link, index) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            updateModalImage(index);
            modal.classList.add('active');
            document.body.classList.add('no-scroll');
        });
    });

    const closeModal = (e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
        // Reset opacity after fade out (without clearing src to avoid broken icon flicker)
        setTimeout(() => { 
            if (!modal.classList.contains('active')) {
                modalImg.style.opacity = '0';
            }
        }, 300);
    };

    const showPrev = (e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        currentIndex = (currentIndex - 1 + galleryLinks.length) % galleryLinks.length;
        updateModalImage(currentIndex);
    };

    const showNext = (e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        currentIndex = (currentIndex + 1) % galleryLinks.length;
        updateModalImage(currentIndex);
    };

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalPrev) modalPrev.addEventListener('click', showPrev);
    if (modalNext) modalNext.addEventListener('click', showNext);

    if (modal) {
        modal.addEventListener('click', (e) => {
            /* Close if clicking outside the image container */
            if (e.target === modal || e.target.classList.contains('modal-content-wrapper') || e.target.classList.contains('modal-img-container')) {
                closeModal(e);
            }
        });
    }

    // Keyboard support for professional feel
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    });

    /* =========================================================
     * 6. Scroll Top Button & Float
     * ========================================================= */
    const returnTopBtn = document.getElementById('return-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            returnTopBtn.classList.add('visible');
        } else {
            returnTopBtn.classList.remove('visible');
        }
    });

    returnTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* =========================================================
     * 7. Smooth Scroll (All Anchor Links)
     * ========================================================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const offset = 80; /* Header Height Estimate */
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* =========================================================
     * 8. Scroll Animations (IntersectionObserver)
     * ========================================================= */
    const animationElements = document.querySelectorAll('.js-animate');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 /* Element is visible at 10% */
    };

    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                /* Once animated, we can unobserve if we only want it shown once */
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animationElements.forEach(el => {
        animationObserver.observe(el);
    });
});
