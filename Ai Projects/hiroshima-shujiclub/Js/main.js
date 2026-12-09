/* ============================================================
   光咲書道教室 LP – main.js
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ── 右クリック禁止 ── */
  document.addEventListener('contextmenu', e => e.preventDefault());

  /* ── ヘッダー スクロール効果 ── */
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── ハンバーガーメニュー ── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close');
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

  const openMenu = () => {
    mobileMenu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };
  const closeMenu = () => {
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  if (hamburger) hamburger.addEventListener('click', openMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  /* ── FV Swiper（クロスフェード） ── */
  const isSP = () => window.innerWidth < 768;

  // PCとSPで画像を切り替える
  const fvSlides = document.querySelectorAll('.fv-slide');
  const updateFvImages = () => {
    fvSlides.forEach(slide => {
      const img = slide.querySelector('img');
      if (!img) return;
      const src = isSP() ? slide.dataset.sp : slide.dataset.pc;
      if (img.src !== src) img.src = src;
    });
  };
  updateFvImages();
  window.addEventListener('resize', updateFvImages, { passive: true });

  if (typeof Swiper !== 'undefined' && document.querySelector('.fv-swiper')) {
    const fvSlideCount = document.querySelectorAll('.fv-swiper .swiper-slide').length;
    new Swiper('.fv-swiper', {
      loop: fvSlideCount > 1,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      autoplay: fvSlideCount > 1 ? {
        delay: 4500,
        disableOnInteraction: false,
      } : false,
      speed: 1200,
      grabCursor: fvSlideCount > 1,
      lazy: { loadPrevNext: true },
    });
  }

  /* ── Gallery Swiper ── */
  if (typeof Swiper !== 'undefined' && document.querySelector('.gallery-swiper')) {
    new Swiper('.gallery-swiper', {
      slidesPerView: 'auto',
      spaceBetween: 20,
      grabCursor: true,
      loop: true,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      navigation: {
        nextEl: '.gallery-next',
        prevEl: '.gallery-prev',
      },
      pagination: {
        el: '.gallery-pagination',
        clickable: true,
      },
    });
  }

  /* ── Gallery Lightbox Modal ── */
  const modal = document.getElementById('gallery-modal');
  const modalImg = document.getElementById('modal-img');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('.gallery-thumb').forEach(img => {
    img.addEventListener('click', () => {
      modalImg.src = img.src;
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  /* ── スクロールトップ ── */
  const scrollTopBtn = document.getElementById('scroll-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add('is-visible');
    } else {
      scrollTopBtn.classList.remove('is-visible');
    }
  }, { passive: true });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── スムーズスクロール（アンカーリンク） ── */
  document.querySelectorAll('a').forEach(anchor => {
    const href = anchor.getAttribute('href');
    if (!href) return;
    
    let targetId = '';
    if (href.startsWith('#')) {
      targetId = href;
    } else if (href.includes('#')) {
      const parts = href.split('#');
      const urlBeforeHash = parts[0];
      const hash = parts[1];
      
      // Check if it's a local page anchor
      const isLocal = urlBeforeHash === '' || 
                      urlBeforeHash === window.location.href.split('#')[0] ||
                      urlBeforeHash === window.location.origin + window.location.pathname;
      
      if (isLocal) {
        targetId = '#' + hash;
      }
    }
    
    if (targetId && targetId !== '#') {
      anchor.addEventListener('click', e => {
        const target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        const headerH = header ? header.offsetHeight : 70;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 10;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    }
  });

  /* ── Intersection Observer（フェードイン） ── */
  const fadeEls = document.querySelectorAll('.fade-in');
  if (fadeEls.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    fadeEls.forEach(el => io.observe(el));
  }

});
