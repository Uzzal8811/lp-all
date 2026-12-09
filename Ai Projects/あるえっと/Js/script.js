document.addEventListener('DOMContentLoaded', () => {
    // 1. Swiper initialization: FV (Crossfade)
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        speed: 2000,
    });
    // 2. Swiper initialization: Menu (Responsive 3-slide)
    const menuSwiper = new Swiper('.menu-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        speed: 800,
        pagination: {
            el: '.menu-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.menu-next',
            prevEl: '.menu-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 30,
            }
        }
    });

    // 3. Swiper initialization: Gallery (Removed - Switched to Pure CSS Marquee for non-stop movement)
    // The continuous movement is now handled in style.css for performance and to ensure it never pauses.
    
    // 3. Swiper initialization: Voice
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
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
        }
    });
    // 4. Modal Gallery (Universal Slider Popup)
    const modal = document.getElementById('gallery-modal');
    const modalClose = document.getElementById('modal-close');
    const modalWrapper = document.getElementById('modal-wrapper');
    let modalSwiper;

    const initModalSwiper = () => {
        if (modalSwiper) modalSwiper.destroy();
        modalSwiper = new Swiper('.modal-swiper', {
            slidesPerView: 1,
            centeredSlides: true,
            loop: true,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            keyboard: {
                enabled: true,
            },
            observer: true,
            observeParents: true,
        });
    };

    const openModal = (type, index) => {
        // Clear previous slides
        modalWrapper.innerHTML = '';
        
        let images = [];
        if (type === 'gallery') {
            const gallerySection = document.getElementById('gallery');
            const galleryImgs = gallerySection.querySelectorAll('.marquee-track img');
            // Use only unique images (since marquee duplicates them)
            const uniqueSrcs = [...new Set(Array.from(galleryImgs).map(img => img.src))];
            images = uniqueSrcs;
        } else {
            const menuSection = document.getElementById('price');
            // Collect images only once in their original data-index order
            const originalSlides = Array.from(menuSection.querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)'));
            // Sort by data-index to ensure correct order
            originalSlides.sort((a, b) => parseInt(a.getAttribute('data-index')) - parseInt(b.getAttribute('data-index')));
            images = originalSlides.map(slide => slide.querySelector('.menu-slider-img').src);
        }

        // Inject new slides
        images.forEach(src => {
            const slide = document.createElement('div');
            slide.className = 'swiper-slide';
            slide.innerHTML = `<img src="${src}" class="shadow-2xl" alt="Popup Image">`;
            modalWrapper.appendChild(slide);
        });

        modal.classList.remove('opacity-0', 'pointer-events-none');
        modal.classList.add('opacity-100', 'pointer-events-auto');
        document.body.style.overflow = 'hidden'; 
        
        initModalSwiper();
        modalSwiper.slideToLoop(index, 0);
    };

    const closeModal = (e) => {
        if (e) e.stopPropagation();
        modal.classList.add('opacity-0', 'pointer-events-none');
        modal.classList.remove('opacity-100', 'pointer-events-auto');
        document.body.style.overflow = '';
    };

    // Event Delegation for both sliders
    document.addEventListener('click', (e) => {
        const galleryItem = e.target.closest('.gallery-item');
        const menuCard = e.target.closest('.menu-card');
        
        if (galleryItem && !galleryItem.closest('.modal-swiper')) {
            const index = parseInt(galleryItem.getAttribute('data-index'));
            openModal('gallery', index);
        } else if (menuCard) {
            const index = parseInt(menuCard.getAttribute('data-index'));
            openModal('menu', index);
        }
    });

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // 5. Header Scroll Effect
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('bg-white', 'shadow-md');
            header.classList.remove('bg-white/90');
        } else {
            header.classList.remove('shadow-md');
            header.classList.add('bg-white/90');
        }
    });
    // 6. Hamburger Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const menuCloseBtn = document.getElementById('menu-close-btn');
    const spMenu = document.getElementById('sp-menu');
    const spNavLinks = document.querySelectorAll('.sp-nav-link');

    const toggleMenu = (open) => {
        if (open) {
            spMenu.classList.remove('translate-x-full');
            document.body.style.overflow = 'hidden';
            document.body.classList.add('menu-open');
            // Hamburger to X (optional animation update)
            const lines = menuToggle.querySelectorAll('span');
            lines[0].style.transform = 'translateY(7px) rotate(45deg)';
            lines[1].style.opacity = '0';
            lines[2].style.transform = 'translateY(-7px) rotate(-45deg)';
        } else {
            spMenu.classList.add('translate-x-full');
            document.body.style.overflow = '';
            document.body.classList.remove('menu-open');
            // X to Hamburger
            const lines = menuToggle.querySelectorAll('span');
            lines[0].style.transform = 'none';
            lines[1].style.opacity = '1';
            lines[2].style.transform = 'none';
        }
    };

    menuToggle.addEventListener('click', () => {
        const isOpen = !spMenu.classList.contains('translate-x-full');
        toggleMenu(!isOpen);
    });

    if (menuCloseBtn) {
        menuCloseBtn.addEventListener('click', () => toggleMenu(false));
    }

    spNavLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));

    // 7. Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
            backToTopBtn.classList.add('opacity-100', 'pointer-events-auto');
        } else {
            backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
            backToTopBtn.classList.remove('opacity-100', 'pointer-events-auto');
        }
    });
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    // 8. Right Click & Copy Disable
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });
    document.addEventListener('copy', (e) => {
        e.preventDefault();
        return false;
    });
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && (e.key === 'c' || e.key === 'C')) {
            e.preventDefault();
            return false;
        }
    });
    // 9. Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 96;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
    // 10. Fade-in Animation Observer
    const fadeInElements = document.querySelectorAll('.fade-in');
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                fadeInObserver.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    });

    fadeInElements.forEach(el => fadeInObserver.observe(el));
});
