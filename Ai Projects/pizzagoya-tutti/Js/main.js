document.addEventListener('DOMContentLoaded', () => {

    // 1. Swiper - First View
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        loop: true,
        speed: 2000,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        allowTouchMove: true, // Allow swipe per instruction
        autoHeight: true,
    });

    // 2. Swiper - Gallery
    const gallerySwiper = new Swiper('.gallery-swiper', {
        slidesPerView: 1.5,
        spaceBetween: 20,
        centeredSlides: true,
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 40,
            }
        }
    });

    // 3. Swiper - Voice (Carousel)
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 5000,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.voice-next',
            prevEl: '.voice-prev',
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

    // 4. Header Scroll Effect
    const header = document.getElementById('header');
    const headerInner = document.getElementById('header-inner');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('bg-white', 'shadow-md');
            header.classList.remove('bg-white/90', 'backdrop-blur-sm', 'shadow-sm');
            if (headerInner) {
                headerInner.classList.replace('h-20', 'h-16');
            }
        } else {
            header.classList.remove('bg-white', 'shadow-md');
            header.classList.add('bg-white/90', 'backdrop-blur-sm', 'shadow-sm');
            if (headerInner) {
                headerInner.classList.replace('h-16', 'h-20');
            }
        }
    });

    // 5. SP Menu Toggle
    const menuTrigger = document.getElementById('menu-trigger');
    const menuClose = document.getElementById('menu-close');
    const spMenu = document.getElementById('sp-menu');
    const navLinks = document.querySelectorAll('.sp-nav-link');

    const toggleMenu = () => {
        spMenu.classList.toggle('open');
        document.body.classList.toggle('overflow-hidden');
    };

    menuTrigger.addEventListener('click', toggleMenu);
    menuClose.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            spMenu.classList.remove('open');
            document.body.classList.remove('overflow-hidden');
        });
    });

    // 6. Back to Top Button
    const toTopBtn = document.getElementById('to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            toTopBtn.classList.remove('opacity-0', 'translate-y-10');
            toTopBtn.classList.add('opacity-100', 'translate-y-0');
        } else {
            toTopBtn.classList.add('opacity-0', 'translate-y-10');
            toTopBtn.classList.remove('opacity-100', 'translate-y-0');
        }
    });

    toTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 7. Modal for Gallery
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    const modalClose = document.getElementById('modal-close');

    window.openModal = (src) => {
        modalImg.src = src;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.classList.add('overflow-hidden');
    };

    modalClose.addEventListener('click', () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.classList.remove('overflow-hidden');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.classList.remove('overflow-hidden');
        }
    });

    // 8. Security requests (Right-click & Text Selection prohibition)
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

    document.addEventListener('selectstart', (e) => {
        e.preventDefault();
        return false;
    });

    // 9. Simple parallax for fixed-bg (optimization)
    const fixedBg = document.querySelector('.fixed-bg');
    if (fixedBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (window.innerWidth > 1024) {
                // Adjust position smoothly for better effect
                fixedBg.style.transform = `translateY(${scrolled * 0.15}px)`;
            }
        });
    }

    // 10. Review Toggle (See More / Collapse)
    const toggles = document.querySelectorAll('.review-toggle');
    toggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            const container = e.target.parentElement;
            const fullSpan = container.querySelector('.review-full');
            
            if (fullSpan.classList.contains('hidden')) {
                fullSpan.classList.remove('hidden');
                e.target.textContent = ' 閉じる';
            } else {
                fullSpan.classList.add('hidden');
                e.target.textContent = '...もっと見る';
            }
            
            // Notify Swiper to recalculate heights smoothly
            if (typeof voiceSwiper !== 'undefined') {
                voiceSwiper.updateAutoHeight(300);
            }
        });
    });
});
