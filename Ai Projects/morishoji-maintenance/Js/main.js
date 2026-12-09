document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const spMenu = document.getElementById('sp-menu');
    const closeBtn = document.getElementById('close-btn');
    const spNavLinks = document.querySelectorAll('.sp-nav-link');

    const toggleMenu = () => {
        spMenu.classList.toggle('translate-x-full');
        document.body.classList.toggle('overflow-hidden');
    };

    menuBtn?.addEventListener('click', toggleMenu);
    closeBtn?.addEventListener('click', toggleMenu);
    spNavLinks.forEach(link => link.addEventListener('click', toggleMenu));

    // 2. Header Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Fade In Animation on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // 4. Parallax Effect
    window.addEventListener('scroll', () => {
        const parallaxBgs = document.querySelectorAll('.parallax-bg');
        parallaxBgs.forEach(bg => {
            const speed = 0.5;
            const rect = bg.parentElement.getBoundingClientRect();
            const offset = rect.top * speed;
            bg.style.transform = `translateY(${offset}px)`;
        });
    });

    // 5. Swiper Initialization (Marquee)
    const marqueeSwiper = new Swiper('.marquee-swiper', {
        loop: true,
        speed: 8000,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        slidesPerView: 'auto',
        spaceBetween: 30,
        freeMode: true,
        preventClicks: true,
        preventClicksPropagation: true,
        touchStartPreventDefault: false,
    });

    // 6. Swiper Initialization (Voice)
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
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

    // 7. Premium Custom Lightbox Logic
    const lightbox = document.getElementById('custom-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxLoader = document.getElementById('lightbox-loader');
    const lightboxCaption = document.getElementById('lightbox-caption');

    let currentGallery = [];
    let currentIndex = 0;

    const updateLightboxImage = (index) => {
        const item = currentGallery[index];
        const imgSrc = item.getAttribute('href');
        const imgAlt = item.querySelector('img')?.alt || '';

        // Show loader, hide image
        lightboxLoader.classList.remove('hidden');
        lightboxImg.classList.remove('opacity-100');
        
        // Load new image
        const tempImg = new Image();
        tempImg.src = imgSrc;
        tempImg.onload = () => {
            lightboxImg.src = imgSrc;
            lightboxImg.alt = imgAlt;
            lightboxCaption.textContent = imgAlt;
            lightboxLoader.classList.add('hidden');
            lightboxImg.classList.add('opacity-100');
        };
    };

    const openLightbox = (items, index) => {
        currentGallery = Array.from(items);
        currentIndex = index;
        
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');
        document.body.classList.add('lightbox-open');
        marqueeSwiper.autoplay.stop();
        
        updateLightboxImage(currentIndex);
    };

    const closeLightbox = () => {
        lightbox.classList.remove('flex');
        lightbox.classList.add('hidden');
        document.body.classList.remove('lightbox-open');
        marqueeSwiper.autoplay.start();
        lightboxImg.classList.remove('opacity-100');
    };

    // Use Event Delegation for Gallery Items
    document.addEventListener('click', (e) => {
        const galleryItem = e.target.closest('.gallery-item');
        if (galleryItem) {
            e.preventDefault();
            // Re-scan items to handle cloned slides in Swiper
            const allItems = document.querySelectorAll('.gallery-item');
            const index = Array.from(allItems).indexOf(galleryItem);
            openLightbox(allItems, index);
        }
    });

    // Navigation Controls
    lightboxNext?.addEventListener('click', (e) => {
        e.stopPropagation();
        currentIndex = (currentIndex + 1) % currentGallery.length;
        updateLightboxImage(currentIndex);
    });

    lightboxPrev?.addEventListener('click', (e) => {
        e.stopPropagation();
        currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
        updateLightboxImage(currentIndex);
    });

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('hidden')) return;
        if (e.key === 'ArrowRight') lightboxNext.click();
        if (e.key === 'ArrowLeft') lightboxPrev.click();
        if (e.key === 'Escape') closeLightbox();
    });

    // UI Closers
    lightboxClose?.addEventListener('click', closeLightbox);
    lightbox?.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // 8. Back to Top Button
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('opacity-100', 'pointer-events-auto');
            backToTop.classList.remove('opacity-0', 'pointer-events-none');
        } else {
            backToTop.classList.remove('opacity-100', 'pointer-events-auto');
            backToTop.classList.add('opacity-0', 'pointer-events-none');
        }
    });

    backToTop?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
