document.addEventListener('DOMContentLoaded', () => {
    // Header Scroll Effect
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header-bg-scrolled');
            header.classList.remove('header-transparent');
        } else {
            header.classList.remove('header-bg-scrolled');
            header.classList.add('header-transparent');
        }
    });

    // Mobile Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuLinks = mobileMenu.querySelectorAll('a');

    function toggleMenu() {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
    }

    hamburger.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    menuLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // Close menu when the close button is clicked
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', toggleMenu);
    }

    // Smooth Scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Lightbox Functionality
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    let currentIndex = 0;
    const imagesList = Array.from(galleryItems).map(item => ({
        src: item.getAttribute('data-image'),
        alt: item.getAttribute('data-alt')
    }));

    function showImage(index) {
        if (index < 0) index = imagesList.length - 1;
        if (index >= imagesList.length) index = 0;
        currentIndex = index;
        
        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            lightboxImg.src = imagesList[currentIndex].src;
            lightboxImg.alt = imagesList[currentIndex].alt;
            lightboxImg.style.opacity = '1';
        }, 150);
    }

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            lightbox.classList.remove('hidden');
            lightbox.classList.add('flex');
            setTimeout(() => {
                lightbox.classList.add('opacity-100');
            }, 10);
            showImage(index);
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });

    function closeLightbox() {
        lightbox.classList.remove('opacity-100');
        setTimeout(() => {
            lightbox.classList.remove('flex');
            lightbox.classList.add('hidden');
            document.body.style.overflow = ''; // Restore scrolling
        }, 300);
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightbox) {
        // Close on clicking overlay (but not the image/controls itself)
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex - 1);
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            showImage(currentIndex + 1);
        });
    }

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (lightbox && lightbox.classList.contains('flex')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                showImage(currentIndex - 1);
            } else if (e.key === 'ArrowRight') {
                showImage(currentIndex + 1);
            }
        }
    });

    // First View Background Slider (Dual Column)
    const fvSlidesLeft = document.querySelectorAll('.fv-slide-left');
    const fvSlidesRight = document.querySelectorAll('.fv-slide-right');
    if (fvSlidesLeft.length > 0 && fvSlidesRight.length > 0) {
        let currentFvSlide = 0;
        setInterval(() => {
            // Transition Left Column
            fvSlidesLeft[currentFvSlide].classList.remove('opacity-100');
            fvSlidesLeft[currentFvSlide].classList.add('opacity-0');
            // Transition Right Column
            fvSlidesRight[currentFvSlide].classList.remove('opacity-100');
            fvSlidesRight[currentFvSlide].classList.add('opacity-0');
            
            currentFvSlide = (currentFvSlide + 1) % fvSlidesLeft.length;
            
            // Show new slides
            fvSlidesLeft[currentFvSlide].classList.remove('opacity-0');
            fvSlidesLeft[currentFvSlide].classList.add('opacity-100');
            
            fvSlidesRight[currentFvSlide].classList.remove('opacity-0');
            fvSlidesRight[currentFvSlide].classList.add('opacity-100');
        }, 5000); // Switch slides every 5 seconds
    }

    // Mobile Gallery Auto-Scroll
    const galleryContainer = document.getElementById('gallery-slider-container');
    if (galleryContainer) {
        let scrollInterval;
        const startAutoScroll = () => {
            if (scrollInterval) clearInterval(scrollInterval);
            scrollInterval = setInterval(() => {
                if (window.innerWidth >= 768) return; // Only auto-scroll on mobile/tablet (flex container)
                
                const items = galleryContainer.querySelectorAll('.gallery-item');
                if (items.length === 0) return;
                
                const itemWidth = items[0].offsetWidth + 24; // Width + gap-6 (24px)
                const currentScroll = galleryContainer.scrollLeft;
                const maxScroll = galleryContainer.scrollWidth - galleryContainer.clientWidth;
                
                let nextScroll = currentScroll + itemWidth;
                if (nextScroll >= maxScroll + 10) {
                    // Loop back to start smoothly
                    galleryContainer.scrollTo({
                        left: 0,
                        behavior: 'smooth'
                    });
                } else {
                    galleryContainer.scrollTo({
                        left: nextScroll,
                        behavior: 'smooth'
                    });
                }
            }, 4000); // Cycle every 4 seconds
        };

        startAutoScroll();

        // Pause auto-scroll on manual swipe interactions for superb UX
        galleryContainer.addEventListener('touchstart', () => {
            clearInterval(scrollInterval);
        }, { passive: true });
        galleryContainer.addEventListener('touchend', () => {
            startAutoScroll();
        }, { passive: true });
    }

    // Disable right click option
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });

    // Scroll Fade Animation (Intersection Observer)
    const scrollFadeElements = document.querySelectorAll('.scroll-fade');
    if ('IntersectionObserver' in window && scrollFadeElements.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -10% 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        scrollFadeElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback for older browsers
        scrollFadeElements.forEach(element => {
            element.classList.add('is-visible');
        });
    }

    // Back to Top Button Handler
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
