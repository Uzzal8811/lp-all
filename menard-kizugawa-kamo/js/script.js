document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('js-hamburger');
    const drawer = document.getElementById('js-drawer');
    const closeBtn = document.getElementById('js-close');
    const overlay = document.getElementById('js-overlay');
    const drawerLinks = drawer.querySelectorAll('a');
    const body = document.body;

    // Check if elements exist
    if (!hamburger || !drawer || !closeBtn) return;

    // Open/Close toggle function
    const toggleMenu = () => {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        
        if (isExpanded) {
            closeMenu();
        } else {
            openMenu();
        }
    };

    // Open Menu
    const openMenu = () => {
        hamburger.setAttribute('aria-expanded', 'true');
        drawer.classList.add('is-open');
        body.classList.add('is-locked');
        if (overlay) overlay.style.display = 'block'; // Optional if we use CSS for overlay
    };

    // Close Menu
    const closeMenu = () => {
        hamburger.setAttribute('aria-expanded', 'false');
        drawer.classList.remove('is-open');
        body.classList.remove('is-locked');
        if (overlay) overlay.style.display = 'none';
    };

    // Event Listeners
    hamburger.addEventListener('click', toggleMenu);
    closeBtn.addEventListener('click', closeMenu);
    
    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }

    // Close menu when a link is clicked
    drawerLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when ESC key is pressed
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
            if (isExpanded) {
                closeMenu();
            }
        }
    });

    // Handle window resize (close menu if viewport becomes PC size)
    window.addEventListener('resize', () => {
        if (window.innerWidth > 767) {
            const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
            if (isExpanded) {
                closeMenu();
            }
        }
    });

    // ==========================================
    // Gallery Lightbox (prev / next / keyboard / swipe)
    // ==========================================
    const galleryImages = Array.from(document.querySelectorAll('.js-gallery-img'));
    const galleryModal = document.getElementById('js-gallery-modal');
    const modalImg = document.getElementById('js-modal-img');
    const modalOverlay = document.getElementById('js-modal-overlay');
    const modalCloseBtn = document.getElementById('js-modal-close');
    const modalPrev = document.getElementById('js-modal-prev');
    const modalNext = document.getElementById('js-modal-next');
    const modalCounter = document.getElementById('js-modal-counter');
    let currentIndex = 0;

    if (galleryModal && modalImg && galleryImages.length) {
        const showImage = (index) => {
            currentIndex = (index + galleryImages.length) % galleryImages.length;
            const target = galleryImages[currentIndex];
            modalImg.classList.add('is-changing');
            setTimeout(() => {
                modalImg.setAttribute('src', target.getAttribute('src'));
                modalImg.setAttribute('alt', target.getAttribute('alt') || '拡大画像');
                if (modalCounter) modalCounter.textContent = `${currentIndex + 1} / ${galleryImages.length}`;
                modalImg.classList.remove('is-changing');
            }, 180);
        };

        const openGalleryModal = (index) => {
            currentIndex = index;
            const target = galleryImages[index];
            modalImg.setAttribute('src', target.getAttribute('src'));
            modalImg.setAttribute('alt', target.getAttribute('alt') || '拡大画像');
            if (modalCounter) modalCounter.textContent = `${index + 1} / ${galleryImages.length}`;
            galleryModal.classList.add('is-open');
            body.classList.add('is-locked');
        };

        const closeGalleryModal = () => {
            galleryModal.classList.remove('is-open');
            body.classList.remove('is-locked');
            setTimeout(() => {
                modalImg.setAttribute('src', '');
            }, 300);
        };

        galleryImages.forEach((img, i) => {
            img.addEventListener('click', () => openGalleryModal(i));
        });

        if (modalPrev) modalPrev.addEventListener('click', () => showImage(currentIndex - 1));
        if (modalNext) modalNext.addEventListener('click', () => showImage(currentIndex + 1));
        if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeGalleryModal);
        if (modalOverlay) modalOverlay.addEventListener('click', closeGalleryModal);

        document.addEventListener('keydown', (e) => {
            if (!galleryModal.classList.contains('is-open')) return;
            if (e.key === 'Escape') closeGalleryModal();
            if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
            if (e.key === 'ArrowRight') showImage(currentIndex + 1);
        });

        // Swipe (mobile - ignore vertical scroll gestures)
        let touchStartX = 0;
        let touchStartY = 0;
        galleryModal.addEventListener('touchstart', (e) => {
            if (e.changedTouches.length === 0) return;
            touchStartX = e.changedTouches[0].clientX;
            touchStartY = e.changedTouches[0].clientY;
        }, { passive: true });
        galleryModal.addEventListener('touchend', (e) => {
            if (e.changedTouches.length === 0) return;
            const diffX = e.changedTouches[0].clientX - touchStartX;
            const diffY = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
                showImage(diffX < 0 ? currentIndex + 1 : currentIndex - 1);
            }
        }, { passive: true });
    }

    // ==========================================
    // Gallery hover parallax (PC only, rAF throttled)
    // ==========================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (canHover) {
        galleryItems.forEach(item => {
            let rafId = null;
            let lastEvent = null;

            item.addEventListener('mousemove', (e) => {
                lastEvent = e;
                if (rafId !== null) return;
                rafId = requestAnimationFrame(() => {
                    rafId = null;
                    if (!lastEvent) return;
                    const rect = item.getBoundingClientRect();
                    const x = (lastEvent.clientX - rect.left) / rect.width - 0.5;
                    const y = (lastEvent.clientY - rect.top) / rect.height - 0.5;
                    item.style.setProperty('--mx', `${(-x * 16).toFixed(1)}px`);
                    item.style.setProperty('--my', `${(-y * 16).toFixed(1)}px`);
                });
            }, { passive: true });

            item.addEventListener('mouseleave', () => {
                lastEvent = null;
                if (rafId !== null) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
                item.style.setProperty('--mx', '0px');
                item.style.setProperty('--my', '0px');
            });
        });
    }

    // ==========================================
    // Gallery loop: play only while visible in viewport (saves iOS Safari GPU)
    // ==========================================
    const galleryGrid = document.querySelector('.gallery-grid');
    if (galleryGrid) {
        const gridObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                galleryGrid.classList.toggle('is-playing', entry.isIntersecting);
            });
        }, { threshold: 0.05 });
        gridObserver.observe(galleryGrid);
    }

    // ==========================================
    // Scroll Animations (Intersection Observer)
    // ==========================================
    const animElements = document.querySelectorAll('.js-anim');
    if (animElements.length > 0) {
        const animObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    el.classList.add('is-visible');
                    el.addEventListener('transitionend', () => {
                        el.style.willChange = 'auto';
                    }, { once: true });
                    observer.unobserve(el); // Animate only once
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -40px 0px',
            threshold: 0.1
        });

        animElements.forEach(el => {
            animObserver.observe(el);
        });
    }

    // ==========================================
    // Floating Action Buttons (Back to Top, Phone) & SP Sticky Bottom CTA
    // ==========================================
    const backToTopBtn = document.getElementById('js-back-to-top');
    const floatingTelBtn = document.getElementById('js-floating-tel');
    const spStickyCta = document.getElementById('js-sp-sticky-cta');
    if (backToTopBtn || floatingTelBtn || spStickyCta) {
        let scrollRaf = null;
        const toggleFloatingUI = () => {
            scrollRaf = null;
            const scrollTop = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
            if (backToTopBtn) {
                backToTopBtn.classList.toggle('is-visible', scrollTop > 200);
            }
            if (floatingTelBtn) {
                floatingTelBtn.classList.toggle('is-visible', scrollTop > 150);
            }
            if (spStickyCta) {
                spStickyCta.classList.toggle('is-visible', scrollTop > 150);
            }
        };

        window.addEventListener('scroll', () => {
            if (scrollRaf === null) {
                scrollRaf = requestAnimationFrame(toggleFloatingUI);
            }
        }, { passive: true });
        toggleFloatingUI();

        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', (e) => {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                if (document.documentElement.scrollTop > 0) {
                    document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
                }
                if (document.body.scrollTop > 0) {
                    document.body.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        }
    }
});
