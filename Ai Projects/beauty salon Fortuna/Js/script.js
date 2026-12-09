document.addEventListener('DOMContentLoaded', () => {
  /* Header Scroll */
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  /* Hamburger Menu */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const overlay      = document.getElementById('nav-overlay');
  const closeBtn     = document.getElementById('overlay-close-btn');
  const overlayLinks = overlay.querySelectorAll('a');

  function openMenu() {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburgerBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  overlayLinks.forEach(link => link.addEventListener('click', closeMenu));
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeMenu(); });

  /* Scroll To Top */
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

  /* Smooth Scroll */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerH = document.getElementById('site-header').offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* Scroll Reveal */
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  };
  const revealObserver = new IntersectionObserver(revealCallback, {
    threshold: 0.15, rootMargin: '0px 0px -50px 0px'
  });
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-top, .reveal-scale').forEach(el => {
    revealObserver.observe(el);
  });

  /* Gallery Filter & Lightbox */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = lightbox?.querySelector('.lightbox-close');
  const lightboxPrev = lightbox?.querySelector('.lightbox-prev');
  const lightboxNext = lightbox?.querySelector('.lightbox-next');

  let currentActiveIndex = 0;

  // Filter functionality
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // Lightbox functionality
  const getVisibleItems = () => {
    return Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
  };

  const updateLightboxImage = (index) => {
    const visibleItems = getVisibleItems();
    if (index >= 0 && index < visibleItems.length) {
      currentActiveIndex = index;
      const targetItem = visibleItems[index];
      const imgEl = targetItem.querySelector('img');
      const titleEl = targetItem.querySelector('.gallery-item-title');

      if (imgEl && lightboxImg && lightboxCaption) {
        lightboxImg.src = imgEl.src;
        lightboxImg.alt = imgEl.alt;
        lightboxCaption.textContent = titleEl ? titleEl.textContent : imgEl.alt;
      }
    }
  };

  galleryItems.forEach(item => {
    const overlay = item.querySelector('.gallery-item-overlay');
    overlay?.addEventListener('click', () => {
      const visibleItems = getVisibleItems();
      const itemIndex = visibleItems.indexOf(item);
      if (itemIndex !== -1 && lightbox) {
        updateLightboxImage(itemIndex);
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Lock background scroll
      }
    });
  });

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = ''; // Restore background scroll
    }
  };

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  lightboxPrev?.addEventListener('click', (e) => {
    e.stopPropagation();
    const visibleItems = getVisibleItems();
    let newIndex = currentActiveIndex - 1;
    if (newIndex < 0) {
      newIndex = visibleItems.length - 1;
    }
    updateLightboxImage(newIndex);
  });

  lightboxNext?.addEventListener('click', (e) => {
    e.stopPropagation();
    const visibleItems = getVisibleItems();
    let newIndex = currentActiveIndex + 1;
    if (newIndex >= visibleItems.length) {
      newIndex = 0;
    }
    updateLightboxImage(newIndex);
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('open')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      lightboxPrev?.click();
    } else if (e.key === 'ArrowRight') {
      lightboxNext?.click();
    }
  });

  // 右クリック禁止・コピー禁止
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('copy', e => e.preventDefault());

  // すべてのpタグ内の「。」の直後に改行を追加（すでに<br>がある場合は除く）
  document.querySelectorAll('p').forEach(p => {
    p.innerHTML = p.innerHTML.replace(/。(?!<br>)/g, '。<br>');
  });
});

