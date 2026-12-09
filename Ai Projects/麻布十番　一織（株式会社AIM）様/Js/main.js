document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       FV Swiper (Fade Effect)
       ========================================================================== */
    const fvSwiper = new Swiper('.fv-js', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        speed: 2000,
        autoHeight: true,
    });



    /* ==========================================================================
       Voice Swiper (Carousel)
       ========================================================================== */
    const voiceSwiper = new Swiper('.voice-js', {
        slidesPerView: 1,
        spaceBetween: 20,
        pagination: {
            el: '.voice-pagination',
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

    /* ==========================================================================
       Gallery Modal (Lightbox)
       ========================================================================== */
    const modal = document.getElementById('galleryModal');
    const modalImg = document.getElementById('modalImg');
    const closeBtn = document.querySelector('.modal__close');
    const prevBtn = document.querySelector('.modal__prev');
    const nextBtn = document.querySelector('.modal__next');
    const galleryItems = Array.from(document.querySelectorAll('.marquee-gallery__item img'));
    let currentIndex = 0;

    const showModal = (index) => {
        currentIndex = index;
        modal.classList.add('is-active');
        modalImg.src = galleryItems[currentIndex].src;
        document.body.style.overflow = 'hidden';
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => showModal(index));
    });

    const nextImage = (e) => {
        if (e) e.stopPropagation();
        currentIndex = (currentIndex + 1) % galleryItems.length;
        modalImg.src = galleryItems[currentIndex].src;
    };

    const prevImage = (e) => {
        if (e) e.stopPropagation();
        currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
        modalImg.src = galleryItems[currentIndex].src;
    };

    nextBtn.addEventListener('click', nextImage);
    prevBtn.addEventListener('click', prevImage);

    const closeModal = () => {
        modal.classList.remove('is-active');
        document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    /* ==========================================================================
       Hamburger Menu
       ========================================================================== */
    const hamburger = document.querySelector('.hamburger');
    const spNav = document.querySelector('.sp-nav');
    const spNavClose = document.querySelector('.sp-nav__close');
    const spNavLinks = document.querySelectorAll('.sp-nav__item a');

    const toggleMenu = () => {
        spNav.classList.toggle('is-active');
    };

    hamburger.addEventListener('click', toggleMenu);
    spNavClose.addEventListener('click', toggleMenu);
    spNavLinks.forEach(link => link.addEventListener('click', toggleMenu));

    /* ==========================================================================
       Scroll Header & Top Back Visibility
       ========================================================================== */
    const header = document.querySelector('.header');
    const topBack = document.querySelector('.top-back');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.padding = '10px 4%';
            header.style.height = '60px';
            topBack.classList.add('is-visible');
        } else {
            header.style.padding = '20px 4%';
            header.style.height = '80px';
            topBack.classList.remove('is-visible');
        }
    });

    /* ==========================================================================
       Smooth Scroll
       ========================================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === "#") {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ==========================================================================
       Right Click Prevention
       ========================================================================== */
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

    /* ==========================================================================
       Responsive FV Image Switch
       ========================================================================== */
    const fvImages = document.querySelectorAll('.fv-img');
    const updateFvImages = () => {
        const isSp = window.innerWidth < 768;
        fvImages.forEach((img, index) => {
            const num = (index + 1).toString().padStart(2, '0');
            if (isSp) {
                img.src = `img/spfv${num}.png`;
            } else {
                img.src = `img/pcfv${num}.png`;
            }
        });
    };

    // Initial check and resize listener
    updateFvImages();
    window.addEventListener('resize', updateFvImages);
});
