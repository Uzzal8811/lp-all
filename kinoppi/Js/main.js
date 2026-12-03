document.addEventListener('DOMContentLoaded', () => {
    
    // --- Header Scroll Effect ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Hamburger Menu ---
    const menuTrigger = document.getElementById('menuTrigger');
    const menuClose = document.getElementById('menuClose');
    const overlay = document.getElementById('hamburgerOverlay');
    const menuLinks = document.querySelectorAll('.menu-link');

    const toggleMenu = (show) => {
        if (show) {
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    menuTrigger.addEventListener('click', () => toggleMenu(true));
    menuClose.addEventListener('click', () => toggleMenu(false));
    // --- Smooth Scrolling for Navigation Links ---
    const allNavLinks = document.querySelectorAll('a[href^="#"]');
    allNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                if (overlay && overlay.classList.contains('active')) {
                    toggleMenu(false);
                }
                const headerHeight = header ? header.offsetHeight : 72;
                const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Swiper: First View (FV) ---
    const fvSwiper = new Swiper('.swiper-fv', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        speed: 1500,
    });

    // --- Swiper: Gallery ---
    const gallerySwiper = new Swiper('.gallery-swiper', {
        slidesPerView: 1.2,
        spaceBetween: 20,
        centeredSlides: true,
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 40,
            }
        }
    });

    // --- Swiper: Voice ---
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1.1,
        spaceBetween: 15,
        centeredSlides: true,
        loop: true,
        autoplay: {
            delay: 5000,
        },
        breakpoints: {
            768: {
                slidesPerView: 2.5,
                spaceBetween: 30,
            }
        }
    });

    // --- Lightbox ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const closeLightbox = document.getElementById('closeLightbox');
    const thumbs = document.querySelectorAll('.gallery-thumb');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const fullSrc = thumb.getAttribute('src');
            lightboxImg.setAttribute('src', fullSrc);
            lightbox.classList.remove('invisible');
            lightbox.classList.add('opacity-100');
            document.body.style.overflow = 'hidden';
        });
    });

    const hideLightbox = () => {
        lightbox.classList.add('invisible');
        lightbox.classList.remove('opacity-100');
        document.body.style.overflow = '';
    };

    closeLightbox.addEventListener('click', hideLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) hideLightbox();
    });

    // --- Unified Floating CTA Scroll Controller ---
    const backToTop = document.getElementById('backToTop');
    const desktopBackToTop = document.getElementById('desktopBackToTop');
    const desktopBackToTopWrapper = document.getElementById('desktopBackToTopWrapper');
    const stickyFvCta = document.getElementById('stickyFvCta');
    const spStickyCta = document.getElementById('spStickyCta');
    const experienceSection = document.getElementById('experience');
    const desktopPhoneBtnWrapper = document.getElementById('desktopPhoneBtnWrapper');
    const desktopLineBtnWrapper = document.getElementById('desktopLineBtnWrapper');

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    if (desktopBackToTop) {
        desktopBackToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- Right Click Prevention ---
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

    const updateFloatingCta = () => {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;

        // Condition 1: Scrolled past FV
        const isPastFv = scrollY > (windowHeight - 100);

        // Condition 2: Reached Message Section (#experience)
        let isReachedMessage = false;
        if (experienceSection) {
            const expTop = experienceSection.getBoundingClientRect().top;
            isReachedMessage = expTop <= windowHeight;
        }

        if (isReachedMessage) {
            // STATE 3: Message section & below -> Only 1 button (Back to Top)
            if (desktopPhoneBtnWrapper) desktopPhoneBtnWrapper.style.display = 'none';
            if (desktopLineBtnWrapper) desktopLineBtnWrapper.style.display = 'none';
            if (spStickyCta) spStickyCta.style.display = 'none';

            if (desktopBackToTopWrapper) {
                desktopBackToTopWrapper.style.display = 'block';
                desktopBackToTopWrapper.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
                desktopBackToTopWrapper.classList.add('opacity-100', 'translate-y-0');
            }
            if (backToTop) backToTop.classList.add('show');
            if (stickyFvCta) stickyFvCta.classList.add('cta-stacked');

        } else if (isPastFv) {
            // STATE 2: Middle sections (After FV, before Message) -> 3 buttons stacked
            if (desktopPhoneBtnWrapper) desktopPhoneBtnWrapper.style.display = '';
            if (desktopLineBtnWrapper) desktopLineBtnWrapper.style.display = '';
            if (spStickyCta) spStickyCta.style.display = '';

            if (desktopBackToTopWrapper) {
                desktopBackToTopWrapper.style.display = 'block';
                desktopBackToTopWrapper.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
                desktopBackToTopWrapper.classList.add('opacity-100', 'translate-y-0');
            }
            if (backToTop) backToTop.classList.add('show');
            if (stickyFvCta) stickyFvCta.classList.add('cta-stacked');

        } else {
            // STATE 1: First View (Top of page) -> 2 buttons side-by-side
            if (desktopPhoneBtnWrapper) desktopPhoneBtnWrapper.style.display = '';
            if (desktopLineBtnWrapper) desktopLineBtnWrapper.style.display = '';
            if (spStickyCta) spStickyCta.style.display = '';

            if (desktopBackToTopWrapper) {
                desktopBackToTopWrapper.style.display = 'none';
            }
            if (backToTop) backToTop.classList.remove('show');
            if (stickyFvCta) stickyFvCta.classList.remove('cta-stacked');
        }
    };

    window.addEventListener('scroll', updateFloatingCta, { passive: true });
    updateFloatingCta();

});
