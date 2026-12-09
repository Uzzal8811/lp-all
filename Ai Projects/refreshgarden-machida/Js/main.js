document.addEventListener('DOMContentLoaded', () => {

    // --- Swiper: FV (Fade) ---
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        loop: true,
        speed: 2000,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
    });

    // --- Marquee (Gallery) Infinite Content ---
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeContent) {
        // Clone children to create seamless effect
        marqueeContent.innerHTML += marqueeContent.innerHTML;
    }

    // --- Fade-in Animation (Intersection Observer) ---
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-section').forEach(section => {
        fadeObserver.observe(section);
    });

    // --- Pro Lightbox (Popup) with Nav ---
    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-img');
    const modalClose = document.getElementById('modal-close');
    const modalPrev = document.querySelector('.modal-prev');
    const modalNext = document.querySelector('.modal-next');
    const galleryItems = Array.from(document.querySelectorAll('.marquee-item img'));
    
    let currentIndex = 0;

    const showImage = (index) => {
        if (index < 0) index = galleryItems.length - 1;
        if (index >= galleryItems.length) index = 0;
        currentIndex = index;
        const src = galleryItems[currentIndex].getAttribute('src');
        modalImg.setAttribute('src', src);
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentIndex = index;
            showImage(currentIndex);
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    });

    // --- Menu Image Popup ---
    const menuPopupImg = document.querySelector('.menu-image-popup');
    if (menuPopupImg && modal && modalImg) {
        menuPopupImg.addEventListener('click', () => {
            const src = menuPopupImg.getAttribute('src');
            modalImg.setAttribute('src', src);
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
            
            // Hide prev/next buttons for menu image as it's a standalone popup
            if (modalPrev) modalPrev.style.display = 'none';
            if (modalNext) modalNext.style.display = 'none';
        });
    }

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
            // Restore prev/next buttons visibility
            if (modalPrev) modalPrev.style.display = 'flex';
            if (modalNext) modalNext.style.display = 'flex';
        });
    }

    if (modalPrev) {
        modalPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex - 1);
        });
    }

    if (modalNext) {
        modalNext.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex + 1);
        });
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target === document.getElementById('modal-container')) {
                modal.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // --- Hamburger Menu ---
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-btn');
    const navOverlay = document.getElementById('nav-overlay');
    const navLinks = document.querySelectorAll('.nav-overlay-link');

    if (menuBtn && navOverlay) {
        menuBtn.addEventListener('click', () => {
            navOverlay.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeBtn && navOverlay) {
        closeBtn.addEventListener('click', () => {
            navOverlay.classList.remove('open');
            document.body.style.overflow = 'auto';
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navOverlay.classList.remove('open');
            document.body.style.overflow = 'auto';
        });
    });

    // --- Back to Top ---
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- Right-click Disable ---
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });
});
