document.addEventListener('DOMContentLoaded', () => {

    // --- FV Swiper (Crossfade) ---
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        speed: 1500,
        autoplay: { delay: 4000, disableOnInteraction: false },
        loop: true,
        allowTouchMove: true,
    });

    // --- Fade Animation Observer ---
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = {
        threshold: 0,
        rootMargin: "0px 0px -100px 0px"
    };
    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- Hamburger Menu ---
    const menuBtn = document.getElementById('menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function openMenu() {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        document.body.style.overflow = '';
    }

    if(menuBtn) menuBtn.addEventListener('click', openMenu);
    if(closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenu);
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });


    // --- Lightbox for Marquee Gallery ---
    const galleryImgs = Array.from(document.querySelectorAll('.gallery-img')).map(img => img.getAttribute('data-src'));
    // Deduplicate array since marquee duplicates images
    const uniqueGalleryImgs = [...new Set(galleryImgs)];
    let currentImageIndex = 0;

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    // Attach click to all gallery images in DOM
    document.querySelectorAll('.gallery-img').forEach(img => {
        img.addEventListener('click', () => {
            const src = img.getAttribute('data-src');
            currentImageIndex = uniqueGalleryImgs.indexOf(src);
            updateLightboxImg();
            lightbox.classList.remove('hidden');
            lightbox.classList.add('flex');
            document.body.style.overflow = 'hidden';
        });
    });

    function updateLightboxImg() {
        if(currentImageIndex < 0) currentImageIndex = uniqueGalleryImgs.length - 1;
        if(currentImageIndex >= uniqueGalleryImgs.length) currentImageIndex = 0;
        lightboxImg.src = uniqueGalleryImgs[currentImageIndex];
    }

    function closeLightbox() {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
        document.body.style.overflow = '';
    }

    if(lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if(lightboxPrev) lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageIndex--;
        updateLightboxImg();
    });
    if(lightboxNext) lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImageIndex++;
        updateLightboxImg();
    });

    if(lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // --- Scroll to Top Button ---
    const toTopBtn = document.getElementById('to-top-btn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            toTopBtn.classList.remove('opacity-0', 'invisible');
            toTopBtn.classList.add('opacity-100', 'visible');
        } else {
            toTopBtn.classList.add('opacity-0', 'invisible');
            toTopBtn.classList.remove('opacity-100', 'visible');
        }
    });

    toTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- Disable Right Click ---
    document.addEventListener('contextmenu', event => event.preventDefault());

    // --- Disable Text Copying, Selection & Dragging ---
    document.addEventListener('copy', event => event.preventDefault());
    document.addEventListener('cut', event => event.preventDefault());
    document.addEventListener('selectstart', event => event.preventDefault());
    document.addEventListener('dragstart', event => event.preventDefault());
});
