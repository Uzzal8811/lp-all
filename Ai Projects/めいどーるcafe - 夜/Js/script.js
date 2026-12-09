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
    // 2. Gallery (Marquee Style handled by CSS)
    // Modal/Popup functionality continues to work via '.gallery-item' listeners below.
    const menuSwiper = new Swiper('.menu-swiper', {
        slidesPerView: 1,
        spaceBetween: 0,
        centeredSlides: false,
        loop: true,
        autoplay: {
            delay: 4500,
            disableOnInteraction: false,
        },
        speed: 1200,
        watchSlidesProgress: true, // Crucial for custom animations based on visibility
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
                centeredSlides: false,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 3,
                centeredSlides: false,
                spaceBetween: 40,
            }
        }
    });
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
    // 4. Modal Gallery (Slider Popup)
    const modal = document.getElementById('gallery-modal');
    const modalClose = document.getElementById('modal-close');
    let modalSwiper;

    const initModalSwiper = () => {
        if (!modalSwiper) {
            modalSwiper = new Swiper('.modal-swiper', {
                slidesPerView: 1,
                centeredSlides: true,
                loop: true,
                navigation: {
                    nextEl: '.modal-next',
                    prevEl: '.modal-prev',
                },
                keyboard: {
                    enabled: true,
                },
            });
        }
    };

    const openModal = (index) => {
        modal.classList.remove('opacity-0', 'pointer-events-none');
        modal.classList.add('opacity-100', 'pointer-events-auto');
        document.body.style.overflow = 'hidden'; // Lock scroll
        initModalSwiper();
        modalSwiper.slideToLoop(index, 0);
    };

    const closeModal = () => {
        modal.classList.add('opacity-0', 'pointer-events-none');
        modal.classList.remove('opacity-100', 'pointer-events-auto');
        document.body.style.overflow = ''; // Unlock scroll
        // Ensure no layout shift
        window.dispatchEvent(new Event('resize'));
    };

    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.getAttribute('data-index'));
            openModal(index);
        });
    });

    modalClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeModal();
    });
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            e.stopPropagation();
            closeModal();
        }
    });

    // --- Menu Modal Logic ---
    const menuModal = document.getElementById('menu-modal');
    const menuModalClose = document.getElementById('menu-modal-close');
    let menuModalSwiper;

    const initMenuModalSwiper = () => {
        if (!menuModalSwiper) {
            menuModalSwiper = new Swiper('.menu-modal-swiper', {
                slidesPerView: 1,
                centeredSlides: true,
                loop: true,
                navigation: {
                    nextEl: '.menu-modal-next',
                    prevEl: '.menu-modal-prev',
                },
                keyboard: {
                    enabled: true,
                },
            });
        }
    };

    const openMenuModal = (index) => {
        menuModal.classList.remove('opacity-0', 'pointer-events-none');
        menuModal.classList.add('opacity-100', 'pointer-events-auto');
        document.body.style.overflow = 'hidden';
        initMenuModalSwiper();
        menuModalSwiper.slideToLoop(index, 0);
    };

    const closeMenuModal = () => {
        menuModal.classList.add('opacity-0', 'pointer-events-none');
        menuModal.classList.remove('opacity-100', 'pointer-events-auto');
        document.body.style.overflow = '';
        // Ensure no layout shift
        window.dispatchEvent(new Event('resize'));
    };

    document.querySelectorAll('.menu-gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.getAttribute('data-menu-index'));
            openMenuModal(index);
        });
    });

    menuModalClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMenuModal();
    });
    menuModal.addEventListener('click', (e) => {
        if (e.target === menuModal) {
            e.stopPropagation();
            closeMenuModal();
        }
    });

    // 5. Header Scroll Effect
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('bg-[#0d0810]/95', 'shadow-xl');
            header.classList.remove('bg-[#0d0810]/0');
        } else {
            header.classList.remove('shadow-xl');
            header.classList.add('bg-[#0d0810]/0');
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
            // Hamburger to X (optional animation update)
            const lines = menuToggle.querySelectorAll('span');
            lines[0].style.transform = 'translateY(7px) rotate(45deg)';
            lines[1].style.opacity = '0';
            lines[2].style.transform = 'translateY(-7px) rotate(-45deg)';
        } else {
            spMenu.classList.add('translate-x-full');
            document.body.style.overflow = '';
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
    // 8. Right Click Disable
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });
    // 9. Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});
