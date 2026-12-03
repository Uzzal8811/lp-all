document.addEventListener('DOMContentLoaded', () => {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeBtn = document.getElementById('close-btn');
    const spMenu = document.getElementById('sp-menu');
    const menuLinks = spMenu.querySelectorAll('a');
    
    // Toggle Menu
    function toggleMenu(forceClose = false) {
        const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
        const willOpen = !isExpanded && !forceClose;
        
        hamburgerBtn.setAttribute('aria-expanded', willOpen);
        spMenu.setAttribute('aria-hidden', !willOpen);
        
        if (willOpen) {
            spMenu.classList.add('is-active');
            document.body.classList.add('menu-open');
        } else {
            spMenu.classList.remove('is-active');
            document.body.classList.remove('menu-open');
        }
    }
    
    // Event Listeners
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleMenu();
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleMenu(true);
        });
    }
    
    // Close on link click
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggleMenu(true);
        });
    });
    
    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && spMenu.classList.contains('is-active')) {
            toggleMenu(true);
        }
    });
    
    // Handle Window Resize (Remove SP menu state if resized to PC)
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && spMenu.classList.contains('is-active')) {
            toggleMenu(true);
        }
    });
    
    // Header Background on Scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(26, 26, 26, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
        } else {
            header.style.backgroundColor = 'rgba(26, 26, 26, 0.8)';
            header.style.boxShadow = 'none';
        }
    });

    // 3D Editorial Gallery & Full-Screen Lightbox
    const carousel = document.getElementById('gallery-carousel');
    const viewport = document.getElementById('gallery-viewport');
    const stageWrap = document.querySelector('.gallery-stage-wrap');
    if (carousel && viewport) {
        const slides = Array.from(carousel.querySelectorAll('.gallery-slide'));
        const dots = Array.from(document.querySelectorAll('#gallery-dots .gallery-dot'));
        const prevBtn = document.getElementById('gallery-prev');
        const nextBtn = document.getElementById('gallery-next');
        const titleEl = document.getElementById('gallery-active-title');
        const counterEl = document.getElementById('gallery-counter');

        const lightbox = document.getElementById('gallery-lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxImgWrap = document.getElementById('lightbox-img-wrap');
        const lightboxTitle = document.getElementById('lightbox-title');
        const lightboxSub = document.getElementById('lightbox-sub');
        const lightboxCount = document.getElementById('lightbox-count');
        const lightboxClose = document.getElementById('lightbox-close');
        const lightboxPrev = document.getElementById('lightbox-prev');
        const lightboxNext = document.getElementById('lightbox-next');

        const total = slides.length;
        let activeIndex = 2;
        let lastFocused = null;

        function pad2(n) {
            return String(n).padStart(2, '0');
        }

        function getCircularOffset(index, current) {
            let diff = (index - current + total) % total;
            if (diff > total / 2) diff -= total;
            return diff;
        }

        function renderCarousel() {
            slides.forEach((slide, i) => {
                const offset = getCircularOffset(i, activeIndex);
                if (offset >= -2 && offset <= 2) {
                    slide.setAttribute('data-offset', String(offset));
                } else {
                    slide.setAttribute('data-offset', 'hidden');
                }
                slide.setAttribute('aria-hidden', offset === 0 ? 'false' : 'true');
            });

            dots.forEach((dot, i) => {
                const isActive = i === activeIndex;
                dot.classList.toggle('is-active', isActive);
                dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });

            const activeSlide = slides[activeIndex];
            if (titleEl && activeSlide) {
                titleEl.textContent = activeSlide.dataset.title || '';
            }
            if (counterEl) {
                counterEl.textContent = `${pad2(activeIndex + 1)} / ${pad2(total)}`;
            }

            if (lightbox && lightbox.classList.contains('is-open')) {
                updateLightboxContent();
            }
        }

        function goTo(index) {
            activeIndex = ((index % total) + total) % total;
            renderCarousel();
        }

        function updateLightboxContent() {
            const slide = slides[activeIndex];
            const img = slide.querySelector('img');
            if (!img || !lightboxImg) return;
            lightboxImg.src = img.getAttribute('src');
            lightboxImg.alt = img.getAttribute('alt') || '';
            if (lightboxImgWrap) {
                lightboxImgWrap.classList.toggle('is-studio', slide.classList.contains('is-studio'));
            }
            if (lightboxTitle) lightboxTitle.textContent = slide.dataset.title || '';
            if (lightboxSub) lightboxSub.textContent = slide.dataset.caption || '';
            if (lightboxCount) lightboxCount.textContent = `${pad2(activeIndex + 1)} / ${pad2(total)}`;
        }

        function openLightbox(index) {
            if (!lightbox) return;
            stopAutoplay();
            if (typeof index === 'number') {
                activeIndex = ((index % total) + total) % total;
                renderCarousel();
            }
            lastFocused = document.activeElement;
            updateLightboxContent();
            lightbox.classList.add('is-open');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.classList.add('lightbox-open');
            if (lightboxClose) lightboxClose.focus();
        }

        function closeLightbox() {
            if (!lightbox || !lightbox.classList.contains('is-open')) return;
            lightbox.classList.remove('is-open');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('lightbox-open');
            if (lastFocused && typeof lastFocused.focus === 'function') {
                lastFocused.focus();
            }
            startAutoplay();
        }

        // Auto-play endless loop (iOS Safari optimized: pauses when offscreen)
        const AUTOPLAY_MS = 4200;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const finePointer = window.matchMedia('(pointer: fine)');
        let autoplayTimer = null;
        let isHovered = false;
        let isPointerDown = false;
        let isInViewport = true;

        function canAutoplay() {
            if (reduceMotion.matches) return false;
            if (document.hidden || !isInViewport) return false;
            if (isHovered || isPointerDown) return false;
            if (lightbox && lightbox.classList.contains('is-open')) return false;
            return true;
        }

        function stopAutoplay() {
            if (autoplayTimer) {
                clearInterval(autoplayTimer);
                autoplayTimer = null;
            }
        }

        function startAutoplay() {
            stopAutoplay();
            if (!canAutoplay()) return;
            autoplayTimer = setInterval(() => {
                if (canAutoplay()) {
                    goTo(activeIndex + 1);
                }
            }, AUTOPLAY_MS);
        }

        if ('IntersectionObserver' in window && stageWrap) {
            const galleryVisObserver = new IntersectionObserver(
                (entries) => {
                    isInViewport = entries[0].isIntersecting;
                    if (isInViewport) startAutoplay();
                    else stopAutoplay();
                },
                { threshold: 0.05 }
            );
            galleryVisObserver.observe(stageWrap);
        }

        function goToManual(index) {
            goTo(index);
            startAutoplay();
        }

        // Arrow buttons
        if (prevBtn) prevBtn.addEventListener('click', () => goToManual(activeIndex - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => goToManual(activeIndex + 1));

        // Progress Indicator Dots
        dots.forEach((dot) => {
            dot.addEventListener('click', () => goToManual(Number(dot.dataset.index)));
        });

        // Pause auto-loop on hover over carousel (desktop only)
        if (finePointer.matches) {
            carousel.addEventListener('mouseenter', () => {
                isHovered = true;
                stopAutoplay();
            });
            carousel.addEventListener('mouseleave', () => {
                isHovered = false;
                startAutoplay();
            });
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) stopAutoplay();
            else startAutoplay();
        });

        // Drag / Swipe & Slide Click (iOS Safari touch-safe: axis lock + mouse-only capture)
        let startX = 0;
        let startY = 0;
        let deltaX = 0;
        let dragAxis = null;
        let activePointerId = null;
        let isMouseDrag = false;
        let downSlide = null;
        let dragRaf = null;
        let pendingDragX = 0;

        viewport.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            isPointerDown = true;
            isMouseDrag = e.pointerType === 'mouse';
            stopAutoplay();
            activePointerId = e.pointerId;
            startX = e.clientX;
            startY = e.clientY;
            deltaX = 0;
            dragAxis = null;
            downSlide = e.target.closest('.gallery-slide');
            if (isMouseDrag) {
                viewport.classList.add('is-dragging');
                try { viewport.setPointerCapture(e.pointerId); } catch (_) {}
            }
        });

        viewport.addEventListener('pointermove', (e) => {
            if (!isPointerDown || e.pointerId !== activePointerId) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;

            if (!dragAxis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
                dragAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
                if (dragAxis === 'x') {
                    viewport.classList.add('is-dragging');
                }
            }

            if (dragAxis === 'x') {
                deltaX = dx;
                pendingDragX = Math.max(-84, Math.min(84, dx * 0.32));
                if (!dragRaf) {
                    dragRaf = requestAnimationFrame(() => {
                        carousel.style.setProperty('--drag-x', `${pendingDragX.toFixed(1)}px`);
                        dragRaf = null;
                    });
                }
            }
        }, { passive: true });

        function finishDrag(e) {
            if (!isPointerDown || (e && e.pointerId !== activePointerId)) return;
            isPointerDown = false;
            viewport.classList.remove('is-dragging');
            if (dragRaf) {
                cancelAnimationFrame(dragRaf);
                dragRaf = null;
            }
            carousel.style.setProperty('--drag-x', '0px');
            if (isMouseDrag) {
                try { viewport.releasePointerCapture(activePointerId); } catch (_) {}
            }
            activePointerId = null;

            if (dragAxis === 'x') {
                if (deltaX <= -36) {
                    goTo(activeIndex + 1);
                } else if (deltaX >= 36) {
                    goTo(activeIndex - 1);
                }
            } else if (!dragAxis && downSlide) {
                const idx = Number(downSlide.dataset.index);
                if (idx === activeIndex) {
                    openLightbox(idx);
                } else {
                    goTo(idx);
                }
            }
            dragAxis = null;
            downSlide = null;
            startAutoplay();
        }

        viewport.addEventListener('pointerup', finishDrag);
        viewport.addEventListener('pointercancel', finishDrag);

        // Keyboard navigation for carousel
        carousel.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                goToManual(activeIndex - 1);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                goToManual(activeIndex + 1);
            } else if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(activeIndex);
            }
        });

        // Subtle pointer-move parallax on desktop fine-pointer devices only
        let rafId = null;
        let targetPx = 0;
        let targetPy = 0;

        if (stageWrap && finePointer.matches && !('ontouchstart' in window) && !reduceMotion.matches) {
            stageWrap.addEventListener('pointermove', (e) => {
                if (isPointerDown) return;
                const rect = stageWrap.getBoundingClientRect();
                targetPx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                targetPy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
                if (!rafId) {
                    rafId = requestAnimationFrame(() => {
                        carousel.style.setProperty('--px', targetPx.toFixed(3));
                        carousel.style.setProperty('--py', targetPy.toFixed(3));
                        stageWrap.style.setProperty('--px', targetPx.toFixed(3));
                        stageWrap.style.setProperty('--py', targetPy.toFixed(3));
                        rafId = null;
                    });
                }
            });

            stageWrap.addEventListener('pointerleave', () => {
                carousel.style.setProperty('--px', '0');
                carousel.style.setProperty('--py', '0');
                stageWrap.style.setProperty('--px', '0');
                stageWrap.style.setProperty('--py', '0');
            });
        }

        // Lightbox Controls & Swipe
        if (lightbox) {
            lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
                el.addEventListener('click', closeLightbox);
            });
            if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
            if (lightboxPrev) lightboxPrev.addEventListener('click', () => goTo(activeIndex - 1));
            if (lightboxNext) lightboxNext.addEventListener('click', () => goTo(activeIndex + 1));

            let lbStartX = 0;
            lightbox.addEventListener('touchstart', (e) => {
                if (e.touches.length === 1) lbStartX = e.touches[0].clientX;
            }, { passive: true });
            lightbox.addEventListener('touchend', (e) => {
                if (e.changedTouches.length !== 1) return;
                const diff = e.changedTouches[0].clientX - lbStartX;
                if (diff <= -45) goTo(activeIndex + 1);
                else if (diff >= 45) goTo(activeIndex - 1);
            }, { passive: true });

            document.addEventListener('keydown', (e) => {
                if (!lightbox.classList.contains('is-open')) return;
                if (e.key === 'Escape') {
                    closeLightbox();
                } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    goTo(activeIndex - 1);
                } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    goTo(activeIndex + 1);
                }
            });
        }

        // Initial render & start endless auto-loop
        renderCarousel();
        startAutoplay();
    }

    // FAQ Editorial Accordion
    const faqList = document.getElementById('faq-list');
    if (faqList) {
        faqList.classList.add('is-accordion');
        const faqItems = Array.from(faqList.querySelectorAll('.faq-item'));
        faqItems.forEach((item) => {
            const trigger = item.querySelector('.faq-trigger');
            if (!trigger) return;
            trigger.addEventListener('click', () => {
                const willOpen = !item.classList.contains('is-open');
                faqItems.forEach((other) => {
                    const isTarget = other === item && willOpen;
                    other.classList.toggle('is-open', isTarget);
                    const btn = other.querySelector('.faq-trigger');
                    if (btn) btn.setAttribute('aria-expanded', isTarget ? 'true' : 'false');
                });
            });
        });
    }

    // SERVICE Editorial Scroll Reveal & Subtle Parallax
    const serviceSection = document.getElementById('service');
    if (serviceSection) {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const serviceItems = Array.from(serviceSection.querySelectorAll('[data-service-reveal]'));

        if (!reduceMotion.matches && 'IntersectionObserver' in window) {
            serviceSection.classList.add('has-scroll-reveal');
            const revealObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            revealObserver.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.16, rootMargin: '0px 0px -60px 0px' }
            );
            serviceItems.forEach((item) => revealObserver.observe(item));
        }

        if (!reduceMotion.matches) {
            const mediaEls = Array.from(serviceSection.querySelectorAll('.service-media'));
            let srvTicking = false;

            function updateServiceParallax() {
                const vh = window.innerHeight || 800;
                mediaEls.forEach((media) => {
                    const rect = media.getBoundingClientRect();
                    if (rect.bottom < -100 || rect.top > vh + 100) return;
                    const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
                    const shift = Math.max(-18, Math.min(18, progress * -24));
                    media.style.setProperty('--srv-py', `${shift.toFixed(1)}px`);
                });
                srvTicking = false;
            }

            window.addEventListener(
                'scroll',
                () => {
                    if (!srvTicking) {
                        srvTicking = true;
                        requestAnimationFrame(updateServiceParallax);
                    }
                },
                { passive: true }
            );
            updateServiceParallax();
        }
    }

    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        const reduceMotionTop = window.matchMedia('(prefers-reduced-motion: reduce)');
        let topTicking = false;

        function updateBackToTop() {
            backToTopBtn.classList.toggle('is-visible', window.scrollY > 360);
            topTicking = false;
        }

        window.addEventListener(
            'scroll',
            () => {
                if (!topTicking) {
                    topTicking = true;
                    requestAnimationFrame(updateBackToTop);
                }
            },
            { passive: true }
        );
        updateBackToTop();

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: reduceMotionTop.matches ? 'auto' : 'smooth'
            });
        });
    }

    // Varied Editorial Section Animations & Alternating Line-by-Line Text Reveal
    const reduceMotionAll = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!reduceMotionAll.matches && 'IntersectionObserver' in window) {
        document.documentElement.classList.add('js-anim');

        // Helper: split <br>-separated content into alternating .anim-line blocks (left / right)
        function wrapBrLines(el) {
            if (!el || el.dataset.animLinesReady) return;
            const html = el.innerHTML.trim();
            if (!/<br\s*\/?>/i.test(html)) return;
            const parts = html.split(/<br\s*\/?>/i).map((s) => s.trim()).filter(Boolean);
            if (parts.length < 2) return;
            el.innerHTML = parts
                .map((part, idx) => `<span class="anim-line" style="--line-delay:${(idx * 0.14).toFixed(2)}s">${part}</span>`)
                .join('');
            el.setAttribute('data-anim-lines', '');
            el.dataset.animLinesReady = '1';
        }

        function setAnim(el, dir, delay) {
            if (!el || el.hasAttribute('data-anim-lines')) return;
            el.setAttribute('data-anim', dir);
            if (delay) el.style.setProperty('--anim-delay', `${delay.toFixed(2)}s`);
        }

        // Line-by-line alternating text (1st line left, 2nd line right, 3rd line left...)
        [
            '.about-text h3',
            '.about-text p',
            '.service-text h3',
            '.service-text p',
            '.message-content h2',
            '.message-content p:not(.editorial-kicker)',
            '.onlinestore-text p:not(.editorial-kicker)'
        ].forEach((sel) => {
            document.querySelectorAll(sel).forEach(wrapBrLines);
        });

        // Distinct directional choreography per section (left, right, up, down, zoom)
        // CTA sections
        document.querySelectorAll('.cta-section .cta-head').forEach((el) => setAnim(el, 'down', 0));
        document.querySelectorAll('.cta-section .cta-buttons').forEach((el) => setAnim(el, 'up', 0.12));

        // PROBLEM / RECOMMENDED
        setAnim(document.querySelector('.problem .section-title'), 'left', 0);
        document.querySelectorAll('.problem-list li').forEach((li, i) => {
            setAnim(li, i % 2 === 0 ? 'right' : 'left', i * 0.1);
        });
        setAnim(document.querySelector('.problem-desc'), 'up', 0.25);

        // ABOUT
        setAnim(document.querySelector('.about .section-title'), 'down', 0);
        setAnim(document.querySelector('.about .flex-img'), 'left', 0.1);

        // SERVICE header
        setAnim(document.querySelector('.service-header'), 'left', 0);

        // BRANDLIST
        setAnim(document.querySelector('.brandlist .section-title'), 'down', 0);
        document.querySelectorAll('.brand-item').forEach((card, i) => {
            setAnim(card, i % 2 === 0 ? 'up' : 'zoom', i * 0.08);
        });
        setAnim(document.querySelector('.brand-cta'), 'up', 0.2);

        // GALLERY header & footer
        setAnim(document.querySelector('.gallery-kicker'), 'left', 0);
        setAnim(document.querySelector('.gallery-display'), 'right', 0.1);
        setAnim(document.querySelector('.gallery-subtitle'), 'left', 0.2);
        setAnim(document.querySelector('.gallery-footer-word'), 'down', 0);
        setAnim(document.querySelector('.gallery-footer-desc'), 'up', 0.12);
        setAnim(document.querySelector('.gallery-footer .coordinate-cta'), 'up', 0.22);

        // MESSAGE
        setAnim(document.querySelector('.message .flex-img'), 'zoom', 0);
        setAnim(document.querySelector('.message .editorial-kicker'), 'left', 0.08);

        // ONLINE STORE
        setAnim(document.querySelector('.onlinestore .flex-img'), 'right', 0.08);
        setAnim(document.querySelector('.onlinestore .section-title'), 'left', 0);
        setAnim(document.querySelector('.onlinestore-cta'), 'up', 0.25);

        // FAQ
        setAnim(document.querySelector('.faq-header'), 'left', 0);
        document.querySelectorAll('.faq-item').forEach((item, i) => {
            setAnim(item, 'right', i * 0.09);
        });

        // ACCESS
        setAnim(document.querySelector('.access-header-main'), 'left', 0);
        setAnim(document.querySelector('.access-subtitle'), 'right', 0.1);
        setAnim(document.querySelector('.access-photo'), 'left', 0.12);
        setAnim(document.querySelector('.access-info'), 'right', 0.16);
        setAnim(document.querySelector('.map-wrap'), 'up', 0.12);

        const animTargets = Array.from(document.querySelectorAll('[data-anim], [data-anim-lines]'));
        const animObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-inview');
                        animObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
        );
        animTargets.forEach((el) => animObserver.observe(el));
    }
});
