document.addEventListener('DOMContentLoaded', function () {

    // 1. Gallery Swiper
    const gallerySwiper = new Swiper('.gallery-swiper', {
        loop: true,
        spaceBetween: 20,
        slidesPerView: 1.5,
        centeredSlides: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 15,
            }
        },
        autoplay: {
            delay: 4000,
            disableOnInteraction: false
        },
        speed: 1000
    });

    // 2. Hamburger Menu
    const hamburger = document.getElementById('js-hamburger');
    const spMenu = document.getElementById('js-sp-menu');
    const spLinks = document.querySelectorAll('.sp-menu__list a');

    if (hamburger && spMenu) {
        hamburger.addEventListener('click', function () {
            this.classList.toggle('active');
            spMenu.classList.toggle('active');
        });

        // Close menu when link clicked
        spLinks.forEach(link => {
            link.addEventListener('click', function () {
                hamburger.classList.remove('active');
                spMenu.classList.remove('active');
            });
        });
    }

    // 3. Scroll Top Button
    const scrollTopBtn = document.getElementById('js-scroll-top');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    // 5. Anti-Copy Measures
    document.addEventListener('contextmenu', function (e) {
        e.preventDefault();
    });

    document.addEventListener('copy', function (e) {
        e.preventDefault();
    });

    document.addEventListener('cut', function (e) {
        e.preventDefault();
    });

    document.addEventListener('selectstart', function (e) {
        e.preventDefault();
    });

    // 6. Smooth Scroll
    const headerElement = document.getElementById('header');
    const headerHeight = headerElement ? headerElement.offsetHeight : 0;

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== "#" && href.startsWith("#")) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 7. Scroll Animation (IntersectionObserver)
    const fadeTargets = document.querySelectorAll(
        '.section__header, .broken-grid__img, .broken-grid__text, .service__img, .service__content, .price-box, .access__info, .marquee-section, .group__card'
    );

    // Add fade class init
    fadeTargets.forEach(target => target.classList.add('js-fade'));

    const sectionTargets = document.querySelectorAll('.section');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-inview');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe fade elements
    fadeTargets.forEach(target => scrollObserver.observe(target));

    // Observe sections for background text
    sectionTargets.forEach(section => scrollObserver.observe(section));

    // 8. Header Visibility Control
    const header = document.getElementById('header');
    const fv = document.querySelector('.fv');

    if (header && fv) {
        const toggleHeader = () => {
            const fvHeight = fv.offsetHeight;
            const scrollY = window.scrollY;

            // Show header when scrolled past FV
            if (scrollY > fvHeight - 80) {
                header.classList.add('is-visible');
                header.classList.remove('is-hidden');
            } else {
                header.classList.add('is-hidden');
                header.classList.remove('is-visible');
            }
        };

        window.addEventListener('scroll', toggleHeader);
        toggleHeader();
    }

    // 11. Q&A Accordion
    const qaTriggers = document.querySelectorAll('.qa__trigger');
    qaTriggers.forEach(trigger => {
        trigger.addEventListener('click', function () {
            this.classList.toggle('is-open');
            const content = this.nextElementSibling;
            if (this.classList.contains('is-open')) {
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                content.style.maxHeight = null;
            }
        });
    });


    // 12. Parallax Effect for Background Text
    const decoElements = document.querySelectorAll('[data-deco]');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        decoElements.forEach(el => {
            // Parallax speed calc
            const rate = scrolled * 0.05;
            el.style.setProperty('--scroll-offset', rate + 'px');
        });
    });


    // 13. Observe New Animated Elements
    const revealTargets = document.querySelectorAll('.js-anim-box, .js-anim-img');
    revealTargets.forEach(target => scrollObserver.observe(target));


    // 15. FV Image Switching
    const fvImgLeft = document.querySelector('.js-fv-img-left');
    const fvImgRight = document.querySelector('.js-fv-img-right');

    if (fvImgLeft && fvImgRight) {
        const images = [
            'img/1.jpg', 'img/2.jpg', 'img/3.jpg', 'img/4.jpg',
            'img/5.jpg', 'img/6.jpeg', 'img/7.jpeg', 'img/8.jpg',
            'img/10.jpg', 'img/13.jpg'
        ];

        let leftIdx = 0;
        let rightIdx = 1; // Start with different images

        const changeImages = () => {
            // Fade out
            fvImgLeft.style.opacity = '0';
            fvImgRight.style.opacity = '0';

            setTimeout(() => {
                // Update indices
                leftIdx = (leftIdx + 2) % images.length;
                rightIdx = (rightIdx + 2) % images.length;

                // If indices become same (odd total), adjust
                if (leftIdx === rightIdx) {
                    rightIdx = (rightIdx + 1) % images.length;
                }

                // Change src
                fvImgLeft.src = images[leftIdx];
                fvImgRight.src = images[rightIdx];

                // Fade in
                fvImgLeft.style.opacity = '1';
                fvImgRight.style.opacity = '1';
            }, 1500); // Should match CSS transition
        };

        setInterval(changeImages, 5000);
    }

    // 16. Gallery Lightbox
    const galleryModal = document.getElementById('js-gallery-modal');
    const modalImg = document.getElementById('js-modal-img');
    const modalClose = document.getElementById('js-modal-close');
    const galleryImages = document.querySelectorAll('.gallery-img');

    if (galleryModal && modalImg && modalClose) {
        galleryImages.forEach(img => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', function () {
                galleryModal.style.display = 'flex';
                setTimeout(() => {
                    galleryModal.classList.add('active');
                }, 10);
                modalImg.src = this.src;
                // Prevent scrolling when modal is open
                document.body.style.overflow = 'hidden';
            });
        });

        const closeModal = () => {
            galleryModal.classList.remove('active');
            setTimeout(() => {
                galleryModal.style.display = 'none';
            }, 300);
            document.body.style.overflow = '';
        };

        modalClose.addEventListener('click', closeModal);

        // Close when clicking outside the image
        galleryModal.addEventListener('click', function (e) {
            if (e.target === galleryModal || e.target.classList.contains('gallery-modal__container')) {
                closeModal();
            }
        });
    }

});
