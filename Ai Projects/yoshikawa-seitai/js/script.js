/* ============================================================
   敷戸マッサージ - script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------
     コピペ防止（右クリック無効）
     ------------------------------------------------------------ */
  // document.addEventListener('contextmenu', (e) => e.preventDefault()); // Right-click allowed
  document.addEventListener('selectstart', (e) => e.preventDefault());
  document.addEventListener('dragstart', (e) => e.preventDefault());
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && ['c','a','u','s','p'].includes(e.key.toLowerCase())) {
      e.preventDefault();
    }
  });


  /* ------------------------------------------------------------
     Header スクロール追従
     ------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });


  /* ------------------------------------------------------------
     ハンバーガー / オーバーレイメニュー
     ------------------------------------------------------------ */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const overlay      = document.getElementById('nav-overlay');
  const closeBtn     = document.getElementById('overlay-close-btn');
  const overlayLinks = overlay.querySelectorAll('a');

  function openMenu() {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    hamburgerBtn.setAttribute('aria-expanded', 'true');
  }
  function closeMenu() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }

  hamburgerBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  overlayLinks.forEach(link => link.addEventListener('click', closeMenu));

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeMenu();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeMenu();
  });


  /* ------------------------------------------------------------
     FV Swiper （クロスフェード）
     ------------------------------------------------------------ */
  const swiperFv = new Swiper('.swiper-fv', {
    effect: 'fade',
    fadeEffect: { crossFade: true },
    loop: true,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
    },
    speed: 2500,
    allowTouchMove: false,
  });


  /* ------------------------------------------------------------
     Gallery Swiper
     ------------------------------------------------------------ */
  const swiperGallery = new Swiper('.swiper-gallery', {
    slidesPerView: 1, // Full width on SP
    spaceBetween: 0,
    centeredSlides: true,
    loop: true,
    navigation: {
      nextEl: '#gallery-next',
      prevEl: '#gallery-prev',
    },
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    breakpoints: {
      768: { slidesPerView: 2, spaceBetween: 24 },
      1024: { slidesPerView: 3, spaceBetween: 24 },
    },
  });
 
 
   /* ------------------------------------------------------------
      Recommend Menu Swiper
      ------------------------------------------------------------ */
   const swiperRecommend = new Swiper('.swiper-recommend', {
     effect: 'fade',
     fadeEffect: { crossFade: true },
     loop: true,
     autoplay: {
       delay: 4000,
       disableOnInteraction: false,
     },
     speed: 2000, // Slower speed for more elegant fade
     watchSlidesProgress: true,
   });


  /* ------------------------------------------------------------
     Gallery モーダル
     ------------------------------------------------------------ */
  const galleryModal    = document.getElementById('gallery-modal');
  const galleryModalImg = document.getElementById('gallery-modal-img');
  const gallerySlides   = document.querySelectorAll('.swiper-gallery .swiper-slide:not(.swiper-slide-duplicate) img');

  document.querySelectorAll('.swiper-gallery .swiper-slide').forEach(slide => {
    slide.addEventListener('click', () => {
      const img = slide.querySelector('img');
      if (img) {
        galleryModalImg.src = img.src;
        galleryModalImg.alt = img.alt;
        galleryModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeModal() {
    galleryModal.classList.remove('active');
    document.body.style.overflow = '';
    galleryModalImg.src = '';
  }

  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  galleryModal.addEventListener('click', (e) => {
    if (e.target === galleryModal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && galleryModal.classList.contains('active')) closeModal();
  });


  /* ------------------------------------------------------------
     Scroll To Top
     ------------------------------------------------------------ */
  const scrollTopBtn = document.getElementById('scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ------------------------------------------------------------
     スムーズスクロール（ヘッダー分オフセット）
     ------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') { e.preventDefault(); return; }
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerH = document.getElementById('site-header').offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ------------------------------------------------------------
     IntersectionObserver (Scroll Reveal)
     ------------------------------------------------------------ */
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });

});
