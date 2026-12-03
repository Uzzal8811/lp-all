document.addEventListener('DOMContentLoaded', () => {
    // --- Hero Slider ---
    const slides = document.querySelectorAll('.hero-slide:not(.bodycare-hidden)');
    if (slides.length > 1) {
        let currentSlide = 0;
        const durations = [5000, 7500, 7500]; // FV1 stays for 5s, others for 7.5s

        function nextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
            setTimeout(nextSlide, durations[currentSlide]);
        }

        setTimeout(nextSlide, durations[0]);
    }

    // --- Hamburger Menu Toggle ---
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const navMobileOverlay = document.querySelector('.nav-mobile-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const mobileCloseBtn = document.querySelector('.mobile-close-btn');

    if (hamburgerBtn && navMobileOverlay) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navMobileOverlay.classList.toggle('active');
            document.body.style.overflow = navMobileOverlay.classList.contains('active') ? 'hidden' : '';
        });

        if (mobileCloseBtn) {
            mobileCloseBtn.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMobileOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        // Close menu when a link is clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMobileOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // --- Intersection Observer for Reveal Animations ---
    const reveals = document.querySelectorAll('.reveal');
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    reveals.forEach(reveal => {
        observer.observe(reveal);
    });

    // --- Smooth Scrolling for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            if (targetId === '#top') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80; 
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Back to Top Button Visibility ---
    const btnTop = document.querySelector('.btn-top');
    if (btnTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                btnTop.classList.add('visible');
            } else {
                btnTop.classList.remove('visible');
            }
        });
    }

    // --- Gallery Slider & Lightbox Hooks for Autoplay ---
    let startAutoPlay = () => {};
    let stopAutoPlay = () => {};

    // --- Gallery Slider & Lightbox ---
    const track = document.querySelector('.gallery-slider-track');
    const slidesContainer = document.querySelector('.gallery-slider-wrapper');
    const nextBtn = document.querySelector('.gallery-slider-btn.next-btn');
    const prevBtn = document.querySelector('.gallery-slider-btn.prev-btn');
    const dotsContainer = document.querySelector('.gallery-slider-dots');
    const galleryImages = document.querySelectorAll('.gallery-slide-item img');

    const gallerySection = document.getElementById('gallery');
    if (track && slidesContainer && (!gallerySection || !gallerySection.classList.contains('bodycare-hidden'))) {
        const slideItems = Array.from(track.children);
        let currentIndex = 0;
        let startX = 0;
        let currentTranslate = 0;
        let prevTranslate = 0;
        let isDragging = false;
        let animationID = 0;

        // Autoplay settings
        let autoPlayInterval;
        const autoPlayDelay = 4000; // Slide every 4 seconds

        // Calculate items per view
        function getItemsPerView() {
            const width = window.innerWidth;
            if (width > 992) return 3;
            if (width > 576) return 2;
            return 1;
        }

        // Calculate max index
        function getMaxIndex() {
            return Math.max(0, slideItems.length - getItemsPerView());
        }

        // Create dots
        function createDots() {
            if (!dotsContainer) return;
            dotsContainer.innerHTML = '';
            const maxIndex = getMaxIndex();
            for (let i = 0; i <= maxIndex; i++) {
                const dot = document.createElement('button');
                dot.classList.add('gallery-dot');
                if (i === 0) dot.classList.add('active');
                dot.setAttribute('aria-label', `スライド ${i + 1}`);
                dot.addEventListener('click', () => {
                    currentIndex = i;
                    updateSliderPosition();
                    resetAutoPlay();
                });
                dotsContainer.appendChild(dot);
            }
        }

        // Update Slider Position
        function updateSliderPosition() {
            const maxIndex = getMaxIndex();
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            if (currentIndex < 0) currentIndex = 0;

            const itemsPerView = getItemsPerView();
            const slideWidth = slidesContainer.clientWidth / itemsPerView;
            
            currentTranslate = -currentIndex * slideWidth;
            prevTranslate = currentTranslate;
            track.style.transform = `translateX(${currentTranslate}px)`;
            
            // Update dots
            if (dotsContainer) {
                const dots = Array.from(dotsContainer.children);
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === currentIndex);
                });
            }

            // Update arrow visibility
            if (prevBtn && nextBtn) {
                prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
                prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
                nextBtn.style.opacity = currentIndex === maxIndex ? '0.5' : '1';
                nextBtn.style.pointerEvents = currentIndex === maxIndex ? 'none' : 'auto';
            }
        }

        // Autoplay Logic
        startAutoPlay = function() {
            stopAutoPlay();
            autoPlayInterval = setInterval(() => {
                const maxIndex = getMaxIndex();
                if (currentIndex < maxIndex) {
                    currentIndex++;
                } else {
                    currentIndex = 0; // loop back to first
                }
                updateSliderPosition();
            }, autoPlayDelay);
        };

        stopAutoPlay = function() {
            if (autoPlayInterval) {
                clearInterval(autoPlayInterval);
            }
        };

        function resetAutoPlay() {
            stopAutoPlay();
            startAutoPlay();
        }

        // Button Controls
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (currentIndex < getMaxIndex()) {
                    currentIndex++;
                    updateSliderPosition();
                    resetAutoPlay();
                }
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (currentIndex > 0) {
                    currentIndex--;
                    updateSliderPosition();
                    resetAutoPlay();
                }
            });
        }

        // Touch & Drag Support
        slidesContainer.addEventListener('mousedown', dragStart);
        slidesContainer.addEventListener('touchstart', dragStart, { passive: true });
        slidesContainer.addEventListener('mouseup', dragEnd);
        slidesContainer.addEventListener('mouseleave', (e) => {
            dragEnd();
            startAutoPlay(); // resume autoplay if left the slider area
        });
        slidesContainer.addEventListener('touchend', dragEnd);
        slidesContainer.addEventListener('mousemove', dragAction);
        slidesContainer.addEventListener('touchmove', dragAction, { passive: true });

        // Hover events to pause autoplay
        slidesContainer.addEventListener('mouseenter', stopAutoPlay);
        slidesContainer.addEventListener('mouseleave', startAutoPlay);

        function dragStart(e) {
            isDragging = true;
            startX = getPositionX(e);
            stopAutoPlay(); // Stop automatic movement while user is manually dragging
            track.style.transition = 'none'; // Disable transition while dragging
            animationID = requestAnimationFrame(animation);
        }

        function dragAction(e) {
            if (!isDragging) return;
            const currentX = getPositionX(e);
            const diff = currentX - startX;
            currentTranslate = prevTranslate + diff;
        }

        function dragEnd() {
            if (!isDragging) return;
            isDragging = false;
            cancelAnimationFrame(animationID);
            
            const itemsPerView = getItemsPerView();
            const slideWidth = slidesContainer.clientWidth / itemsPerView;
            const movedBy = currentTranslate - prevTranslate;

            track.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';

            if (movedBy < -slideWidth * 0.2 && currentIndex < getMaxIndex()) {
                currentIndex++;
            } else if (movedBy > slideWidth * 0.2 && currentIndex > 0) {
                currentIndex--;
            }
            updateSliderPosition();
            startAutoPlay(); // Resume autoplay after dragging
        }

        function getPositionX(e) {
            return e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
        }

        function animation() {
            track.style.transform = `translateX(${currentTranslate}px)`;
            if (isDragging) requestAnimationFrame(animation);
        }

        // Window resize
        window.addEventListener('resize', () => {
            createDots();
            updateSliderPosition();
        });

        // Init
        createDots();
        updateSliderPosition();
        startAutoPlay();
    }

    // --- Lightbox Functionality ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');

    if (lightbox && lightboxImg) {
        const imgSources = Array.from(galleryImages).map(img => img.src);
        let activeImgIndex = 0;

        function openLightbox(index) {
            stopAutoPlay(); // Pause autoplay when lightbox is open
            activeImgIndex = index;
            lightboxImg.src = imgSources[activeImgIndex];
            lightbox.classList.add('active');
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Lock scroll
            updateLightboxArrows();
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            setTimeout(() => {
                lightbox.style.display = 'none';
            }, 300);
            document.body.style.overflow = ''; // Unlock scroll
            startAutoPlay(); // Resume autoplay when lightbox is closed
        }

        function updateLightboxArrows() {
            if (lightboxPrev) lightboxPrev.style.visibility = activeImgIndex === 0 ? 'hidden' : 'visible';
            if (lightboxNext) lightboxNext.style.visibility = activeImgIndex === imgSources.length - 1 ? 'hidden' : 'visible';
        }

        // Click on thumbnail to open
        galleryImages.forEach((img, index) => {
            img.addEventListener('click', (e) => {
                e.stopPropagation();
                openLightbox(index);
            });
        });

        // Close when clicking Close button or background
        if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-container') || e.target.classList.contains('lightbox-img-wrap')) {
                closeLightbox();
            }
        });

        // Navigating inside lightbox
        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                if (activeImgIndex > 0) {
                    activeImgIndex--;
                    lightboxImg.src = imgSources[activeImgIndex];
                    updateLightboxArrows();
                }
            });
        }

        if (lightboxNext) {
            lightboxNext.addEventListener('click', (e) => {
                e.stopPropagation();
                if (activeImgIndex < imgSources.length - 1) {
                    activeImgIndex++;
                    lightboxImg.src = imgSources[activeImgIndex];
                    updateLightboxArrows();
                }
            });
        }

        // Keyboard Navigation
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft' && activeImgIndex > 0) {
                activeImgIndex--;
                lightboxImg.src = imgSources[activeImgIndex];
                updateLightboxArrows();
            } else if (e.key === 'ArrowRight' && activeImgIndex < imgSources.length - 1) {
                activeImgIndex++;
                lightboxImg.src = imgSources[activeImgIndex];
                updateLightboxArrows();
            }
        });
    }
});
