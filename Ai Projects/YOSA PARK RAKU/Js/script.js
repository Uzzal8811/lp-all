document.addEventListener('DOMContentLoaded', () => {
    // Right click prevention
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    }, false);

    // Header Background change on scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const menuOverlay = document.querySelector('.menu-overlay');
    const closeBtn = document.querySelector('.close-btn');
    const menuLinks = document.querySelectorAll('.menu-overlay nav a');

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        menuOverlay.classList.toggle('active');
        document.body.style.overflow = menuOverlay.classList.contains('active') ? 'hidden' : 'auto';
    };

    hamburger.addEventListener('click', toggleMenu);
    closeBtn.addEventListener('click', toggleMenu);
    menuLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // Back to top button
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Swiper FV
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



    // Modal Gallery logic
    const modal = document.querySelector('.modal-overlay');
    const modalImg = document.querySelector('.modal-content img');
    const modalClose = document.querySelector('.modal-close');
    const modalPrev = document.querySelector('.modal-prev');
    const modalNext = document.querySelector('.modal-next');
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item-trigger'));
    let currentIndex = 0;

    const updateModalImage = (index) => {
        currentIndex = index;
        if (currentIndex < 0) currentIndex = galleryItems.length - 1;
        if (currentIndex >= galleryItems.length) currentIndex = 0;
        
        const imgSrc = galleryItems[currentIndex].getAttribute('src');
        modalImg.setAttribute('src', imgSrc);
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent duplicate triggers if nested
            updateModalImage(index);
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            // Swiper marquee keeps running automatically as per setup
        });
    });

    modalClose.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    modalPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        updateModalImage(currentIndex - 1);
    });

    modalNext.addEventListener('click', (e) => {
        e.stopPropagation();
        updateModalImage(currentIndex + 1);
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('modal-content')) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Fade Up Animation Observer
    const animationTargets = document.querySelectorAll('.section-headline, .visual-group, .overlap-card, .visual, .content, .recommend-card-f, .menu-card, .menu-group-visual, .gallery-swiper, .floating-card-layout, .access-layout');

    // Add base class dynamically
    animationTargets.forEach(el => el.classList.add('fade-up'));

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, observerOptions);

    animationTargets.forEach(el => fadeObserver.observe(el));
});
