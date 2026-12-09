(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     0. Hero Video Playback (iOS Safari Safe + Reduced Motion)
     ======================================================================== */
  const heroVideo = document.getElementById('hero-video');

  if (heroVideo) {
    if (prefersReducedMotion) {
      heroVideo.pause();
    } else {
      const playPromise = heroVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  }

  /* ========================================================================
     1. Header Scroll State & Back to Top
     ======================================================================== */
  const header = document.getElementById('site-header');
  const backToTop = document.getElementById('back-to-top');

  let scrollTicking = false;
  const onScroll = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      const y = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle('is-scrolled', y > 24);
      }
      if (backToTop) {
        backToTop.classList.toggle('is-visible', y > 360);
      }
      scrollTicking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /* ========================================================================
     2. Mobile Hamburger Menu (Accessible + iOS Safari Safe Scroll Lock)
     ======================================================================== */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  const mobileNavLinks = mobileMenu ? mobileMenu.querySelectorAll('a[href^="#"]') : [];

  let isMenuOpen = false;
  let savedScrollY = 0;

  const openMenu = () => {
    if (!mobileMenu || !hamburgerBtn || isMenuOpen) return;
    isMenuOpen = true;
    savedScrollY = window.scrollY || window.pageYOffset;
    document.body.classList.add('is-menu-open');
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    hamburgerBtn.setAttribute('aria-label', 'メニューを閉じる');
    if (mobileMenuClose) {
      mobileMenuClose.focus();
    }
  };

  const closeMenu = (restoreFocus = false) => {
    if (!mobileMenu || !hamburgerBtn || !isMenuOpen) return;
    isMenuOpen = false;
    document.body.classList.remove('is-menu-open');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    hamburgerBtn.setAttribute('aria-label', 'メニューを開く');
    if (restoreFocus) {
      hamburgerBtn.focus();
    }
  };

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      if (isMenuOpen) {
        closeMenu(true);
      } else {
        openMenu();
      }
    });
  }

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', () => closeMenu(true));
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu(false);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen) {
      closeMenu(true);
    }
  });

  // Reset mobile menu state on resize to PC width
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && isMenuOpen) {
      closeMenu(false);
    }
  });

  /* ========================================================================
     3. Smooth Anchor Navigation with Sticky Header Offset
     ======================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      if (targetId === '#top') {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
        return;
      }
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      e.preventDefault();
      const headerH = header ? header.offsetHeight : 0;
      const top = targetEl.getBoundingClientRect().top + (window.scrollY || window.pageYOffset) - headerH - 8;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  });

  /* ========================================================================
     4. Scroll Reveal Animations (IntersectionObserver + Fail-Safe)
     ======================================================================== */
  const animEls = Array.from(document.querySelectorAll('[data-anim]'));

  if (!prefersReducedMotion && 'IntersectionObserver' in window && animEls.length > 0) {
    document.documentElement.classList.add('js-anim-ready');

    // Assign stagger delays to children inside [data-anim-stagger]
    document.querySelectorAll('[data-anim-stagger]').forEach((group) => {
      const items = group.querySelectorAll('[data-anim]');
      items.forEach((item, idx) => {
        item.dataset.delay = String(idx * 75);
      });
    });

    const revealElement = (el) => {
      if (el.classList.contains('is-visible')) return;
      const delay = parseInt(el.dataset.delay || '0', 10);
      if (delay > 0) {
        el.style.transitionDelay = `${delay}ms`;
      }
      el.classList.add('is-visible');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08,
      }
    );

    animEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        window.requestAnimationFrame(() => revealElement(el));
      } else {
        observer.observe(el);
      }
    });

    // Safety fallback: ensure hero items are immediately visible even if rAF is delayed
    document.querySelectorAll('.hero [data-anim]').forEach((el) => {
      setTimeout(() => revealElement(el), 120);
    });
  }

  /* ========================================================================
     4.5 Subtle Editorial Parallax (PC Only, Disabled on Mobile/Reduced Motion)
     ======================================================================== */
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!prefersReducedMotion && parallaxEls.length > 0) {
    let parallaxTicking = false;

    const updateParallax = () => {
      if (window.innerWidth <= 1024) {
        parallaxEls.forEach((el) => {
          el.style.transform = '';
        });
        parallaxTicking = false;
        return;
      }

      const vh = window.innerHeight || 1;
      parallaxEls.forEach((el) => {
        if (!el.classList.contains('is-visible')) return;
        const speed = parseFloat(el.dataset.parallax || '0.05');
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const shift = Math.max(-28, Math.min(28, centerOffset * speed));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
      parallaxTicking = false;
    };

    const requestParallax = () => {
      if (parallaxTicking) return;
      parallaxTicking = true;
      window.requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', requestParallax, { passive: true });
    window.addEventListener('resize', requestParallax);
  }

  /* ========================================================================
     5. Voice Slider (iOS Safari Smooth Swipe + Drag + Controls)
     ======================================================================== */
  const slider = document.getElementById('voice-slider');
  const prevBtn = document.getElementById('voice-prev');
  const nextBtn = document.getElementById('voice-next');
  const dots = Array.from(document.querySelectorAll('#voice-dots .voice-dot'));

  if (slider) {
    const cards = Array.from(slider.querySelectorAll('.voice-card'));
    let currentIndex = 0;

    const getCardStep = () => {
      if (cards.length < 2) return slider.clientWidth;
      return cards[1].offsetLeft - cards[0].offsetLeft;
    };

    const updateDots = (index) => {
      currentIndex = Math.max(0, Math.min(index, cards.length - 1));
      dots.forEach((dot, i) => {
        const active = i === currentIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    };

    const scrollToIndex = (index) => {
      const clamped = (index + cards.length) % cards.length;
      const step = getCardStep();
      slider.scrollTo({
        left: clamped * step,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      updateDots(clamped);
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => scrollToIndex(currentIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => scrollToIndex(currentIndex + 1));
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.dataset.index || '0', 10);
        scrollToIndex(idx);
      });
    });

    let sliderScrollTick = false;
    slider.addEventListener(
      'scroll',
      () => {
        if (sliderScrollTick) return;
        sliderScrollTick = true;
        window.requestAnimationFrame(() => {
          const step = getCardStep();
          if (step > 0) {
            const idx = Math.round(slider.scrollLeft / step);
            updateDots(idx);
          }
          sliderScrollTick = false;
        });
      },
      { passive: true }
    );

    // Mouse drag support for desktop
    let isPointerDown = false;
    let startX = 0;
    let startScrollLeft = 0;

    slider.addEventListener('mousedown', (e) => {
      isPointerDown = true;
      slider.classList.add('is-dragging');
      startX = e.pageX - slider.offsetLeft;
      startScrollLeft = slider.scrollLeft;
    });

    const endDrag = () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      slider.classList.remove('is-dragging');
    };

    slider.addEventListener('mouseleave', endDrag);
    window.addEventListener('mouseup', endDrag);

    slider.addEventListener('mousemove', (e) => {
      if (!isPointerDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.25;
      slider.scrollLeft = startScrollLeft - walk;
    });
  }

  /* ========================================================================
     6. Gallery Lightbox Popup (Click, Prev/Next, Keyboard, Swipe, Close)
     ======================================================================== */
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const galleryTiles = Array.from(document.querySelectorAll('[data-gallery-index]'));

  if (lightbox && lightboxImg && galleryTiles.length > 0) {
    const galleryItems = galleryTiles.map((tile) => {
      const img = tile.querySelector('img');
      return {
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') : '',
      };
    });

    let activeIndex = 0;
    let isLightboxOpen = false;
    let lastFocusedEl = null;

    const renderLightbox = (index) => {
      activeIndex = (index + galleryItems.length) % galleryItems.length;
      const item = galleryItems[activeIndex];
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
      if (lightboxCounter) {
        const cur = String(activeIndex + 1).padStart(2, '0');
        const tot = String(galleryItems.length).padStart(2, '0');
        lightboxCounter.textContent = `${cur} / ${tot}`;
      }
    };

    const openLightbox = (index) => {
      lastFocusedEl = document.activeElement;
      renderLightbox(index);
      isLightboxOpen = true;
      document.body.classList.add('is-menu-open');
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      if (lightboxClose) {
        lightboxClose.focus();
      }
    };

    const closeLightbox = () => {
      if (!isLightboxOpen) return;
      isLightboxOpen = false;
      document.body.classList.remove('is-menu-open');
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    };

    galleryTiles.forEach((tile) => {
      tile.addEventListener('click', () => {
        const idx = parseInt(tile.dataset.galleryIndex || '0', 10);
        openLightbox(idx);
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightbox(activeIndex - 1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightbox(activeIndex + 1));

    document.addEventListener('keydown', (e) => {
      if (!isLightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') renderLightbox(activeIndex - 1);
      if (e.key === 'ArrowRight') renderLightbox(activeIndex + 1);
    });

    // Touch swipe support inside Lightbox for iOS Safari / Mobile
    let touchStartX = 0;
    lightbox.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
      }
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
      if (!isLightboxOpen || e.changedTouches.length !== 1) return;
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 48) {
        renderLightbox(diff > 0 ? activeIndex - 1 : activeIndex + 1);
      }
    }, { passive: true });
  }
})();
