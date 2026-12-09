/* ─── Language Switcher (Moved to top for robustness) ─── */
document.addEventListener('DOMContentLoaded', () => {
  const langBtns = document.querySelectorAll('.lang-btn');
  const currentLang = localStorage.getItem('site-lang') || 'ja';

  function setLanguage(lang) {
    document.body.setAttribute('data-current-lang', lang);
    localStorage.setItem('site-lang', lang);

    langBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.langTarget === lang);
    });
  }

  langBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      setLanguage(btn.dataset.langTarget);
    });
  });

  // Initialize
  setLanguage(currentLang);
});

/* ─── Main Script ─── */
document.addEventListener('DOMContentLoaded', () => {

  /* ─── コピー禁止 ─── */
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('selectstart', e => e.preventDefault());

  /* ─── Header scroll & SP fixed CTA visibility ─── */
  const header = document.getElementById('site-header');

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ─── Hamburger / SP Menu ─── */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const spMenu = document.getElementById('sp-menu');
  const spMenuClose = document.getElementById('sp-menu-close');

  function openSPMenu() {
    if (spMenu && hamburgerBtn) {
      spMenu.classList.add('open');
      hamburgerBtn.classList.add('active');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  }
  function closeSPMenu() {
    if (spMenu && hamburgerBtn) {
      spMenu.classList.remove('open');
      hamburgerBtn.classList.remove('active');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      if (spMenu.classList.contains('open')) {
        closeSPMenu();
      } else {
        openSPMenu();
      }
    });
  }
  if (spMenuClose) spMenuClose.addEventListener('click', closeSPMenu);
  if (spMenu) {
    spMenu.addEventListener('click', e => { if (e.target === spMenu) closeSPMenu(); });
  }

  window.closeSPMenu = closeSPMenu; // Expose to global for inline onclick

  /* ─── Scroll Reveal ─── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  /* ─── Swiper Initializations ─── */
  try {
    if (typeof Swiper !== 'undefined') {
      new Swiper('.menu-slider', {
        loop: true,
        speed: 1000,
        autoplay: { delay: 3000, disableOnInteraction: false },
        effect: 'fade',
        fadeEffect: { crossFade: true }
      });

      new Swiper('.fv-bg-swiper', {
        loop: true,
        speed: 1500,
        autoplay: { delay: 4000, disableOnInteraction: false },
        allowTouchMove: false
      });

      new Swiper('.fv-right-swiper', {
        loop: true,
        speed: 1000,
        autoplay: { delay: 3000, disableOnInteraction: false },
        slidesPerView: 1.5,
        spaceBetween: 16,
        breakpoints: {
          768: {
            slidesPerView: 3.5,
            spaceBetween: 20,
          }
        }
      });

      new Swiper('.about-slider', {
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        speed: 1000,
        autoplay: { delay: 4000, disableOnInteraction: false },
        pagination: {
          el: '.about-slider-pagination',
          clickable: true
        }
      });

      new Swiper('.price-vertical-slider', {
        direction: 'vertical',
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        speed: 2000,
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
          reverseDirection: true
        }
      });
    }
  } catch (e) { console.error("Swiper init error:", e); }

  /* ─── Scroll to Top ─── */
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('show', window.scrollY > 400);
    }, { passive: true });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ─── Lightbox ─── */
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');

    let currentImages = [];
    let currentIndex = 0;

    const triggers = document.querySelectorAll('.lightbox-trigger');
    triggers.forEach((item) => {
      item.addEventListener('click', (e) => {
        const container = item.closest('.js-gallery-list') || document;
        const validTriggers = Array.from(container.querySelectorAll('.lightbox-trigger'))
          .filter(el => !el.closest('[aria-hidden="true"]'));

        currentImages = validTriggers.map(el => (el.tagName === 'IMG' ? el.src : el.querySelector('img').src));

        const src = item.tagName === 'IMG' ? item.src : item.querySelector('img').src;
        currentIndex = currentImages.indexOf(src);
        if (currentIndex === -1) currentIndex = 0;

        if (lightboxImg) lightboxImg.src = currentImages[currentIndex];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';

        if (lightboxPrev) lightboxPrev.style.display = currentImages.length > 1 ? 'flex' : 'none';
        if (lightboxNext) lightboxNext.style.display = currentImages.length > 1 ? 'flex' : 'none';
      });
    });

    const updateImage = () => {
      if (currentImages.length > 0 && lightboxImg) {
        lightboxImg.src = currentImages[currentIndex];
      }
    };

    lightboxPrev?.addEventListener('click', (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
      updateImage();
    });

    lightboxNext?.addEventListener('click', (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex + 1) % currentImages.length;
      updateImage();
    });

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    };

    lightboxClose?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.id === 'lightbox-body') {
        closeLightbox();
      }
    });
  }
});
