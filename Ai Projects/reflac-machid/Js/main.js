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
    const marqueeContent = document.querySelector('.marquee-wrapper');
    if (marqueeContent) {
        // Double the content again if needed for extra large screens to ensure seamless loop
        marqueeContent.innerHTML += marqueeContent.innerHTML;
    }

    // --- Reveal Animation (Intersection Observer) ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-section, .reveal-up, .reveal-left, .reveal-right').forEach(el => {
        revealObserver.observe(el);
    });

    // --- Pro Lightbox (Popup) with Nav ---
    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-img');
    const modalClose = document.getElementById('modal-close');
    const modalPrev = document.querySelector('.modal-prev');
    const modalNext = document.querySelector('.modal-next');
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item img'));
    
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Re-fetch gallery items to handle Swiper's duplicated slides (loop: true)
            const allGalleryImgs = Array.from(document.querySelectorAll('.gallery-item img:not(.swiper-slide-duplicate img)'));
            const currentImg = item;
            
            // Find the index of the clicked image in the non-duplicated list
            const realIndex = allGalleryImgs.findIndex(img => img.src === currentImg.src);
            
            if (realIndex !== -1) {
                currentIndex = realIndex;
                showImage(currentIndex, allGalleryImgs);
                modal.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    const showImage = (index, items = galleryItems) => {
        if (index < 0) index = items.length - 1;
        if (index >= items.length) index = 0;
        currentIndex = index;
        const src = items[currentIndex].getAttribute('src');
        modalImg.setAttribute('src', src);
    };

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
        if (!backToTop) return;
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
