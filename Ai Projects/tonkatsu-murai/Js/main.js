document.addEventListener('DOMContentLoaded', function() {
    /* --- 1. Swiper initialization --- */

    // FV Swiper (Crossfade)
    const fvSwiper = new Swiper('.fv-swiper', {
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
    });

    // Gallery Swiper
    const gallerySwiper = new Swiper('.gallery-swiper', {
        slidesPerView: 1.2,
        spaceBetween: 20,
        centeredSlides: true,
        loop: true,
        autoplay: {
            delay: 3000,
        },
        breakpoints: {
            640: { slidesPerView: 2.5 },
            1024: { slidesPerView: 3.5, centeredSlides: false },
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
    });

    // Voice Swiper
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        autoplay: {
            delay: 4000,
            disableOnInteraction: true,
        },
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: { slidesPerView: 2 },
            1280: { slidesPerView: 3 },
        },
    });

    // Review Toggle (Read More)
    window.toggleReview = function(id, btn) {
        const content = document.getElementById(id);
        const isExpanded = content.classList.contains('expanded');
        
        if (isExpanded) {
            content.classList.remove('expanded');
            btn.innerText = '続きを読む';
        } else {
            content.classList.add('expanded');
            btn.innerText = '閉じる';
        }
        // Update swiper height if needed
        voiceSwiper.update();
    };

    /* --- 2. Interactive UI --- */

    // Header Scroll behavior
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled', 'shadow-md');
        } else {
            header.classList.remove('scrolled', 'shadow-md');
        }
    });

    // Hamburger Menu
    const menuToggle = document.getElementById('menu-toggle');
    const spMenu = document.getElementById('sp-menu');
    const menuClose = document.getElementById('menu-close');
    const spLinks = document.querySelectorAll('.sp-link');

    const toggleMenu = () => {
        const isOpen = menuToggle.classList.contains('active');
        if (isOpen) {
            menuToggle.classList.remove('active');
            spMenu.classList.remove('opacity-100');
            spMenu.classList.add('opacity-0', 'pointer-events-none');
            document.body.style.overflow = '';
        } else {
            menuToggle.classList.add('active');
            spMenu.classList.add('opacity-100');
            spMenu.classList.remove('opacity-0', 'pointer-events-none');
            document.body.style.overflow = 'hidden';
        }
    };

    menuToggle.addEventListener('click', toggleMenu);
    menuClose.addEventListener('click', toggleMenu);
    spLinks.forEach(link => link.addEventListener('click', toggleMenu));

    // To Top Button
    const toTop = document.getElementById('to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            toTop.classList.add('opacity-100', 'pointer-events-auto');
            toTop.classList.remove('opacity-0', 'pointer-events-none');
        } else {
            toTop.classList.remove('opacity-100', 'pointer-events-auto');
            toTop.classList.add('opacity-0', 'pointer-events-none');
        }
    });
    toTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* --- 3. Custom Lightbox --- */
    const galleryLinks = document.querySelectorAll('.gallery-item');
    if (galleryLinks.length > 0) {
        // Create Lightbox DOM
        const lightbox = document.createElement('div');
        lightbox.id = 'lightbox-modal';
        lightbox.className = 'fixed inset-0 bg-black/90 z-[1000] flex items-center justify-center opacity-0 pointer-events-none transition-all duration-300 backdrop-blur-sm';
        lightbox.innerHTML = `
            <button class="absolute top-6 right-6 text-white text-5xl leading-none z-[1001] hover:text-gold transition-all duration-300 focus:outline-none">&times;</button>
            <div class="max-w-[90%] max-h-[90%] flex items-center justify-center transform scale-95 transition-transform duration-300">
                <img src="" class="max-w-full max-h-full object-contain shadow-2xl">
            </div>
        `;
        document.body.appendChild(lightbox);

        const lightboxImg = lightbox.querySelector('img');
        const lightboxContent = lightbox.querySelector('div');
        const closeBtn = lightbox.querySelector('button');

        const openLightbox = (src) => {
            lightboxImg.src = src;
            lightbox.classList.add('opacity-100', 'pointer-events-auto');
            lightbox.classList.remove('opacity-0', 'pointer-events-none');
            setTimeout(() => {
                lightboxContent.classList.remove('scale-95');
                lightboxContent.classList.add('scale-100');
            }, 10);
            document.body.style.overflow = 'hidden';
        };

        const closeLightbox = () => {
            lightboxContent.classList.remove('scale-100');
            lightboxContent.classList.add('scale-95');
            lightbox.classList.remove('opacity-100', 'pointer-events-auto');
            lightbox.classList.add('opacity-0', 'pointer-events-none');
            document.body.style.overflow = '';
        };

        galleryLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                openLightbox(link.getAttribute('href'));
            });
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target === closeBtn) {
                closeLightbox();
            }
        });

        // ESC key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('opacity-100')) {
                closeLightbox();
            }
        });
    }

    /* --- 4. Content Protection --- */
    // Prevent Right Click (Already added onbody, but adding here as well)
    document.addEventListener('contextmenu', (e) => e.preventDefault());

    /* --- 5. Scroll Animations (IntersectionObserver) --- */
    const animElements = document.querySelectorAll(
        '.anim-fade-up, .anim-fade-in, .anim-slide-left, .anim-slide-right'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target); // fire once only
            }
        });
    }, {
        threshold: 0.12,    // trigger when 12% visible
        rootMargin: '0px 0px -40px 0px'
    });

    animElements.forEach(el => observer.observe(el));
});
