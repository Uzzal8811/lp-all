(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('site-header');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavClose = document.getElementById('mobile-nav-close');
  const backToTop = document.getElementById('back-to-top');

  /* --------------------------------------------------------------------------
     1. Progressive Animation Activation + Hero Reveal
     -------------------------------------------------------------------------- */
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-anim');
  }

  const heroItems = document.querySelectorAll('.hero-anim');
  const showHero = () => {
    heroItems.forEach((el) => el.classList.add('is-visible'));
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      requestAnimationFrame(showHero);
    });
  } else {
    requestAnimationFrame(showHero);
  }

  /* --------------------------------------------------------------------------
     2. Scroll Reveal (IntersectionObserver + Safety Fallback)
     -------------------------------------------------------------------------- */
  const revealTargets = document.querySelectorAll(
    '.reveal-up, .reveal-clip, .reveal-slide-left, .reveal-slide-right, .reveal-scale'
  );

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealTargets.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08,
      }
    );

    revealTargets.forEach((el) => observer.observe(el));

    // Safety fallback: ensure elements near or above viewport never remain hidden
    window.addEventListener('load', () => {
      revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add('is-visible');
        }
      });
    });
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  /* --------------------------------------------------------------------------
     3. Header Scroll State, Back to Top, & Subtle PC Parallax
     -------------------------------------------------------------------------- */
  const parallaxItems = document.querySelectorAll('[data-parallax]');
  let ticking = false;

  const onScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 48);
    }

    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollY > 360);
    }

    if (!prefersReducedMotion && window.innerWidth >= 1024 && parallaxItems.length > 0) {
      const vh = window.innerHeight;
      parallaxItems.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0.05;
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
          const img = el.querySelector('img');
          if (img) {
            img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.06)`;
          }
        }
      });
    }

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );
  onScroll();

  /* --------------------------------------------------------------------------
     4. Accessible Mobile Hamburger Menu
     -------------------------------------------------------------------------- */
  let lastFocused = null;

  const openMenu = () => {
    if (!mobileNav || !hamburgerBtn) return;
    lastFocused = document.activeElement;
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    hamburgerBtn.setAttribute('aria-label', 'メニューを閉じる');
    document.body.classList.add('is-menu-open');
    if (mobileNavClose) {
      mobileNavClose.focus();
    }
  };

  const closeMenu = (restoreFocus = true) => {
    if (!mobileNav || !hamburgerBtn) return;
    if (!mobileNav.classList.contains('is-open')) return;
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    hamburgerBtn.setAttribute('aria-label', 'メニューを開く');
    document.body.classList.remove('is-menu-open');
    if (restoreFocus && lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  if (hamburgerBtn && mobileNav) {
    hamburgerBtn.addEventListener('click', () => {
      if (mobileNav.classList.contains('is-open')) {
        closeMenu(true);
      } else {
        openMenu();
      }
    });
  }

  if (mobileNavClose) {
    mobileNavClose.addEventListener('click', () => closeMenu(true));
  }

  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('is-open')) {
      closeMenu(true);
    }
  });

  // Reset mobile menu state and parallax transform on viewport resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 767 && mobileNav && mobileNav.classList.contains('is-open')) {
      closeMenu(false);
    }
    if (window.innerWidth < 1024 && parallaxItems.length > 0) {
      parallaxItems.forEach((el) => {
        const img = el.querySelector('img');
        if (img) img.style.transform = '';
      });
    }
  });

  /* --------------------------------------------------------------------------
     5. Safari-Safe Gallery Slider (Touch / Drag / Buttons / Dots / Autoplay)
     -------------------------------------------------------------------------- */
  const galleryTrack = document.getElementById('gallery-track');
  const galleryPrev = document.getElementById('gallery-prev');
  const galleryNext = document.getElementById('gallery-next');
  const galleryDotsWrap = document.getElementById('gallery-dots');

  if (galleryTrack) {
    const slides = Array.from(galleryTrack.querySelectorAll('.gallery-slide'));
    let activeIndex = 0;
    let autoplayTimer = null;
    let isPointerDown = false;
    let startX = 0;
    let startScrollLeft = 0;

    const getStepWidth = () => {
      if (slides.length < 2) return slides[0] ? slides[0].offsetWidth : 320;
      const gap = parseFloat(getComputedStyle(galleryTrack).gap) || 16;
      return slides[0].offsetWidth + gap;
    };

    const updateDots = (index) => {
      activeIndex = index;
      if (!galleryDotsWrap) return;
      const dots = galleryDotsWrap.querySelectorAll('.gallery-dot');
      dots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === index);
        dot.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
    };

    const scrollToIndex = (index) => {
      if (!slides.length) return;
      const safeIndex = ((index % slides.length) + slides.length) % slides.length;
      const step = getStepWidth();
      galleryTrack.scrollTo({
        left: step * safeIndex,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      updateDots(safeIndex);
    };

    if (galleryDotsWrap && slides.length > 0) {
      slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'gallery-dot' + (idx === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', `${idx + 1}枚目の写真を表示`);
        dot.setAttribute('aria-current', idx === 0 ? 'true' : 'false');
        dot.addEventListener('click', () => {
          stopAutoplay();
          scrollToIndex(idx);
          startAutoplay();
        });
        galleryDotsWrap.appendChild(dot);
      });
    }

    if (galleryPrev) {
      galleryPrev.addEventListener('click', () => {
        stopAutoplay();
        scrollToIndex(activeIndex - 1);
        startAutoplay();
      });
    }

    if (galleryNext) {
      galleryNext.addEventListener('click', () => {
        stopAutoplay();
        scrollToIndex(activeIndex + 1);
        startAutoplay();
      });
    }

    // Sync active dot on native scroll (iPhone Safari friendly)
    let scrollSyncRaf = null;
    galleryTrack.addEventListener(
      'scroll',
      () => {
        if (scrollSyncRaf) return;
        scrollSyncRaf = requestAnimationFrame(() => {
          const step = getStepWidth();
          if (step > 0) {
            const idx = Math.min(slides.length - 1, Math.max(0, Math.round(galleryTrack.scrollLeft / step)));
            updateDots(idx);
          }
          scrollSyncRaf = null;
        });
      },
      { passive: true }
    );

    // Desktop mouse drag support (does not block touch scrolling on iOS)
    galleryTrack.addEventListener('mousedown', (e) => {
      isPointerDown = true;
      startX = e.pageX - galleryTrack.offsetLeft;
      startScrollLeft = galleryTrack.scrollLeft;
      galleryTrack.classList.add('is-dragging');
      stopAutoplay();
    });

    const endDrag = () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      galleryTrack.classList.remove('is-dragging');
      startAutoplay();
    };

    galleryTrack.addEventListener('mousemove', (e) => {
      if (!isPointerDown) return;
      e.preventDefault();
      const x = e.pageX - galleryTrack.offsetLeft;
      const walk = (x - startX) * 1.15;
      galleryTrack.scrollLeft = startScrollLeft - walk;
    });

    galleryTrack.addEventListener('mouseup', endDrag);
    galleryTrack.addEventListener('mouseleave', endDrag);

    // Pause autoplay on hover/touch/focus
    const stopAutoplay = () => {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    const startAutoplay = () => {
      if (prefersReducedMotion || slides.length < 2) return;
      stopAutoplay();
      autoplayTimer = setInterval(() => {
        const maxScroll = galleryTrack.scrollWidth - galleryTrack.clientWidth - 8;
        if (galleryTrack.scrollLeft >= maxScroll) {
          scrollToIndex(0);
        } else {
          scrollToIndex(activeIndex + 1);
        }
      }, 4500);
    };

    galleryTrack.addEventListener('mouseenter', stopAutoplay);
    galleryTrack.addEventListener('mouseleave', startAutoplay);
    galleryTrack.addEventListener('touchstart', stopAutoplay, { passive: true });
    galleryTrack.addEventListener('touchend', startAutoplay, { passive: true });
    galleryTrack.addEventListener('focusin', stopAutoplay);
    galleryTrack.addEventListener('focusout', startAutoplay);

    startAutoplay();
  }
})();
