document.addEventListener('DOMContentLoaded', () => {

    // 1. Header Scroll Effect
    const header = document.getElementById('header');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('py-2', 'shadow-md');
            header.classList.remove('h-20');
            backToTop.classList.add('visible');
        } else {
            header.classList.remove('py-2', 'shadow-md');
            header.classList.add('h-20');
            backToTop.classList.remove('visible');
        }
    });

    // 2. Mobile Drawer Menu
    const toggleBtn = document.getElementById('menu-toggle');
    const closeBtn = document.getElementById('menu-close');
    const drawer = document.getElementById('drawer');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    const openDrawer = () => {
        drawer.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
        drawer.classList.add('translate-x-full');
        document.body.style.overflow = '';
    };

    toggleBtn.addEventListener('click', openDrawer);
    closeBtn.addEventListener('click', closeDrawer);
    drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));



    // (New) Swiper: About Atmospheric Slider
    const aboutSwiper = new Swiper('.about-swiper', {
        slidesPerView: 1.2,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        speed: 1000,
        breakpoints: {
            768: {
                slidesPerView: 2.5,
            },
            1024: {
                slidesPerView: 4,
            }
        },
    });


    // 4. Swiper: Gallery (Conditional Check)
    const gallerySwiperEl = document.querySelector('.gallery-swiper');
    let gallerySwiper;
    if (gallerySwiperEl) {
        gallerySwiper = new Swiper('.gallery-swiper', {
            slidesPerView: 1.5,
            spaceBetween: 10,
            centeredSlides: true,
            loop: true,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            speed: 600,
            breakpoints: {
                768: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 10,
                }
            },
            pagination: {
                el: '.gallery-swiper .swiper-pagination',
                clickable: true,
            },
        });
    }

    // 5. Swiper: Voice (No longer needed for cover style)

    // 6. Custom Lightbox for Gallery
    const galleryLinks = Array.from(document.querySelectorAll('.gallery-link'));

    if (galleryLinks.length > 0) {
        // Build lightbox DOM
        const overlay = document.createElement('div');
        overlay.id = 'lightbox-overlay';
        overlay.style.cssText = `
            display: none;
            position: fixed;
            inset: 0;
            z-index: 9999;
            background: rgba(0,0,0,0.88);
            align-items: center;
            justify-content: center;
        `;

        const inner = document.createElement('div');
        inner.style.cssText = `
            position: relative;
            max-width: 90vw;
            max-height: 90vh;
            display: flex;
            align-items: center;
            justify-content: center;
        `;

        const img = document.createElement('img');
        img.id = 'lightbox-img';
        img.style.cssText = `
            max-width: 90vw;
            max-height: 88vh;
            object-fit: contain;
            display: block;
            border: 3px solid rgba(255,255,255,0.1);
            box-shadow: 0 20px 60px rgba(0,0,0,0.6);
        `;

        // Close button (×)
        const closeBtn2 = document.createElement('button');
        closeBtn2.innerHTML = '&times;';
        closeBtn2.setAttribute('aria-label', 'Close');
        closeBtn2.style.cssText = `
            position: fixed;
            top: 20px;
            right: 24px;
            width: 44px;
            height: 44px;
            background: rgba(255,255,255,0.12);
            border: 1px solid rgba(255,255,255,0.3);
            color: #fff;
            font-size: 28px;
            line-height: 1;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.2s;
            z-index: 10001;
        `;
        closeBtn2.onmouseenter = () => closeBtn2.style.background = 'rgba(255,255,255,0.25)';
        closeBtn2.onmouseleave = () => closeBtn2.style.background = 'rgba(255,255,255,0.12)';

        // Prev button
        const prevBtn = document.createElement('button');
        prevBtn.innerHTML = '&#8249;';
        prevBtn.setAttribute('aria-label', 'Previous');
        prevBtn.style.cssText = `
            position: fixed;
            left: 20px;
            top: 50%;
            transform: translateY(-50%);
            width: 48px;
            height: 48px;
            background: rgba(255,255,255,0.12);
            border: 1px solid rgba(255,255,255,0.3);
            color: #fff;
            font-size: 36px;
            line-height: 1;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.2s;
            z-index: 10001;
        `;
        prevBtn.onmouseenter = () => prevBtn.style.background = 'rgba(255,255,255,0.25)';
        prevBtn.onmouseleave = () => prevBtn.style.background = 'rgba(255,255,255,0.12)';

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.innerHTML = '&#8250;';
        nextBtn.setAttribute('aria-label', 'Next');
        nextBtn.style.cssText = `
            position: fixed;
            right: 20px;
            top: 50%;
            transform: translateY(-50%);
            width: 48px;
            height: 48px;
            background: rgba(255,255,255,0.12);
            border: 1px solid rgba(255,255,255,0.3);
            color: #fff;
            font-size: 36px;
            line-height: 1;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.2s;
            z-index: 10001;
        `;
        nextBtn.onmouseenter = () => nextBtn.style.background = 'rgba(255,255,255,0.25)';
        nextBtn.onmouseleave = () => nextBtn.style.background = 'rgba(255,255,255,0.12)';

        inner.appendChild(img);
        overlay.appendChild(closeBtn2);
        overlay.appendChild(prevBtn);
        overlay.appendChild(nextBtn);
        overlay.appendChild(inner);
        document.body.appendChild(overlay);

        let currentIndex = 0;

        // Collect unique image sources (deduplicate loop clones in Swiper)
        const getImages = () => {
            // Use the original gallery links (not swiper clones)
            return galleryLinks.map(a => ({
                src: a.getAttribute('href'),
                alt: a.querySelector('img') ? a.querySelector('img').getAttribute('alt') : ''
            }));
        };

        const openLightbox = (index) => {
            const images = getImages();
            if (images.length === 0) return;
            currentIndex = ((index % images.length) + images.length) % images.length;
            img.src = images[currentIndex].src;
            img.alt = images[currentIndex].alt;
            overlay.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            if (gallerySwiper && gallerySwiper.autoplay) gallerySwiper.autoplay.stop();
        };

        const closeLightbox = () => {
            overlay.style.display = 'none';
            img.src = '';
            document.body.style.overflow = '';
            if (gallerySwiper && gallerySwiper.autoplay) gallerySwiper.autoplay.start();
        };

        const navigate = (dir) => {
            const images = getImages();
            if (images.length === 0) return;
            currentIndex = ((currentIndex + dir) + images.length) % images.length;
            img.style.opacity = '0';
            setTimeout(() => {
                img.src = images[currentIndex].src;
                img.alt = images[currentIndex].alt;
                img.style.opacity = '1';
            }, 150);
        };

        img.style.transition = 'opacity 0.15s ease';

        // Gallery interaction handled via direct link to gallery.html

        // Close on overlay background click (not on image)
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay || e.target === inner) closeLightbox();
        });

        closeBtn2.addEventListener('click', closeLightbox);
        prevBtn.addEventListener('click', (e) => { e.stopPropagation(); navigate(-1); });
        nextBtn.addEventListener('click', (e) => { e.stopPropagation(); navigate(1); });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (overlay.style.display !== 'flex') return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigate(-1);
            if (e.key === 'ArrowRight') navigate(1);
        });
    }

    // 7. Right Click Prevention
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    }, false);

    // 8. Smooth Scroll for all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                const offset = 80;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = target.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 10. Sequential Reveal for About Section Images
    const revealItems = document.querySelectorAll('.reveal-item');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                revealItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.remove('opacity-0', 'translate-y-8');
                        item.classList.add('opacity-100', 'translate-y-0');
                    }, index * 200);
                });
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const revealTrigger = document.querySelector('#about');
    if (revealTrigger && revealItems.length > 0) {
        revealObserver.observe(revealTrigger);
    }
    // 11. About Section Main Visual Auto-Fader
    const aboutViewer = document.querySelector('#about-main-viewer');
    if (aboutViewer) {
        const viewerImgs = aboutViewer.querySelectorAll('.viewer-img');
        const sources = [
            'img/about.png',
            'img/Concept1.jpg',
            'img/Concept2.jpg',
            'img/Concept3.jpg'
        ];
        let currentIndex = 0; // Starts at 0 which is img/about.png
        let activeIdx = 0; // <img> index 0 is active initially

        const cycleImage = () => {
            const nextSourceIdx = (currentIndex + 1) % sources.length;
            const nextImgIdx = (activeIdx + 1) % 2;

            // Set source for the currently hidden <img>
            viewerImgs[nextImgIdx].src = sources[nextSourceIdx];

            // Fade in next, Fade out current
            viewerImgs[nextImgIdx].classList.replace('opacity-0', 'opacity-100');
            viewerImgs[activeIdx].classList.replace('opacity-100', 'opacity-0');

            currentIndex = nextSourceIdx;
            activeIdx = nextImgIdx;
        };

        setInterval(cycleImage, 4000); // 4s interval
    }
});
