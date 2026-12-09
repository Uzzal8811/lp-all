document.addEventListener('DOMContentLoaded', () => {
    
    // --- Header Scroll Effect (Disabled as per user request for fixed bg) ---
    /*
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    */

    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const menuClose = document.getElementById('menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    menuClose.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // --- Swiper Initialization ---

    // FV Swiper
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        loop: true,
        speed: 2000,
        autoplay: {
            delay: 6000,
            disableOnInteraction: false,
        },
        on: {
            init: function () {
                const activeSlide = this.slides[this.activeIndex];
                const texts = activeSlide.querySelectorAll('.fv-text');
                texts.forEach(t => t.classList.add('active'));
            },
            slideChangeTransitionStart: function () {
                const allTexts = document.querySelectorAll('.fv-text');
                allTexts.forEach(t => t.classList.remove('active'));
            },
            slideChangeTransitionEnd: function () {
                const activeSlide = this.slides[this.activeIndex];
                const texts = activeSlide.querySelectorAll('.fv-text');
                texts.forEach(t => t.classList.add('active'));
            }
        }
    });

    // Voice Swiper
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next-voice',
            prevEl: '.swiper-button-prev-voice',
        },
        breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
        }
    });

    // Recommend Swiper
    const recommendSwiper = new Swiper('.recommend-swiper', {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        loop: true,
        speed: 2000,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
    });

    // Menu Swiper
    const menuSwiper = new Swiper('.menu-swiper', {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        loop: true,
        speed: 2500,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
    });

    // --- Fade-in Animation (Intersection Observer) ---
    const fadeInElements = document.querySelectorAll('.fade-in');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeInElements.forEach(el => fadeInObserver.observe(el));

    // --- Lightbox Functionality ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    // Items
    const galleryItems = document.querySelectorAll('.gallery-item');
    const gallerySrcs = Array.from(galleryItems).map(item => item.src).slice(0, 10); // Unique ones only (0-9)
    
    const menuItems = document.querySelectorAll('.menu-popup-item');
    const menuSrcs = Array.from(menuItems).map(item => item.src);

    let currentArray = [];
    let currentIndex = 0;
    let isMenu = false;

    const openLightbox = (index, type) => {
        currentIndex = index;
        isMenu = (type === 'menu');
        currentArray = isMenu ? menuSrcs : gallerySrcs;
        
        lightboxImg.src = currentArray[currentIndex];
        
        if (isMenu) {
            lightboxImg.classList.remove('aspect-square', 'object-cover');
            lightboxImg.classList.add('object-contain', 'h-[90vh]');
        } else {
            lightboxImg.classList.add('aspect-square', 'object-cover');
            lightboxImg.classList.remove('object-contain', 'h-[90vh]');
        }
        
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.style.overflow = '';
    };

    const showNext = () => {
        if (!currentArray.length) return;
        currentIndex = (currentIndex + 1) % currentArray.length;
        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            lightboxImg.src = currentArray[currentIndex];
            lightboxImg.style.opacity = '1';
        }, 200);
    };

    const showPrev = () => {
        if (!currentArray.length) return;
        currentIndex = (currentIndex - 1 + currentArray.length) % currentArray.length;
        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            lightboxImg.src = currentArray[currentIndex];
            lightboxImg.style.opacity = '1';
        }, 200);
    };

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.getAttribute('data-index'));
            openLightbox(index, 'gallery');
        });
    });

    menuItems.forEach((item, idx) => {
        item.addEventListener('click', () => {
            openLightbox(idx, 'menu');
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNext);
    lightboxPrev.addEventListener('click', showPrev);

    lightbox.addEventListener('click', (e) => {
        // Close if clicking anywhere that isn't a nav button
        const isNavButton = e.target.closest('#lightbox-prev') || e.target.closest('#lightbox-next');
        if (!isNavButton) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('flex')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNext();
            if (e.key === 'ArrowLeft') showPrev();
        }
    });

    // --- Back to Top ---
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.style.opacity = '1';
            backToTop.style.transform = 'translateY(0)';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.transform = 'translateY(40px)';
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- Copy Protection ---
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('dragstart', (e) => e.preventDefault());
    });

});
