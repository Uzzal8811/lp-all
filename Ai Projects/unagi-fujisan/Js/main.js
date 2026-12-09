document.addEventListener('DOMContentLoaded', () => {
  // Initialize AOS (Animations)
  if(typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
    });
  }

  // Swiper First View
  if(typeof Swiper !== 'undefined') {
    const fvSwiper = new Swiper('.fv-swiper', {
      effect: 'fade',
      fadeEffect: { crossFade: true },
      loop: true,
      autoplay: { delay: 4000, disableOnInteraction: false },
      allowTouchMove: true,
    });

    // Side Swipers (Left and Right panels) - Dynamic direction handling on load/resize
    let fvLeftSwiper = null;
    let fvRightSwiper = null;
    let currentFvDirection = null;

    function initFvSwipers() {
      const isMobile = window.matchMedia('(max-width: 1023px)').matches;
      const targetDirection = isMobile ? 'vertical' : 'horizontal';

      if (currentFvDirection === targetDirection) return;

      if (fvLeftSwiper) fvLeftSwiper.destroy(true, true);
      if (fvRightSwiper) fvRightSwiper.destroy(true, true);

      currentFvDirection = targetDirection;

      fvLeftSwiper = new Swiper('.fv-left-swiper', {
        direction: targetDirection,
        effect: 'slide',
        loop: true,
        autoplay: { 
          delay: 3500, 
          disableOnInteraction: false,
          reverseDirection: isMobile ? true : false
        },
        speed: 1200,
        allowTouchMove: true,
      });

      fvRightSwiper = new Swiper('.fv-right-swiper', {
        direction: targetDirection,
        effect: 'slide',
        loop: true,
        autoplay: { 
          delay: 3500, 
          disableOnInteraction: false,
          reverseDirection: isMobile ? true : false
        },
        speed: 1200,
        allowTouchMove: true,
      });
    }

    initFvSwipers();

    window.addEventListener('resize', () => {
      clearTimeout(window.fvResizeTimer);
      window.fvResizeTimer = setTimeout(initFvSwipers, 250);
    });

    // Swiper Voice
    const voiceSwiper = new Swiper('.voice-swiper', {
      slidesPerView: 1.2,
      spaceBetween: 20,
      centeredSlides: true,
      loop: true,
      autoplay: { delay: 5000, disableOnInteraction: false },
      breakpoints: {
        768: { 
          slidesPerView: 2, 
          centeredSlides: false, 
          loop: false,
          spaceBetween: 24 
        },
        1024: { 
          slidesPerView: 3, 
          centeredSlides: false, 
          loop: false,
          spaceBetween: 28 
        }
      }
    });


  }

  // Hamburger Menu
  const btnMenu = document.getElementById('btn-menu');
  const btnCloseMenu = document.getElementById('btn-close-menu');
  const menuOverlay = document.getElementById('menu-overlay');
  
  if (menuOverlay) {
    const menuLinks = menuOverlay.querySelectorAll('a');
    const openMenu = () => { menuOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; };
    const closeMenu = () => { menuOverlay.classList.remove('open'); document.body.style.overflow = ''; };

    if(btnMenu) btnMenu.addEventListener('click', openMenu);
    if(btnCloseMenu) btnCloseMenu.addEventListener('click', closeMenu);
    menuLinks.forEach(link => link.addEventListener('click', closeMenu));
  }

  // Scroll to Top
  const scrollTopBtn = document.getElementById('scroll-top');
  window.addEventListener('scroll', () => {
    if(scrollTopBtn) {
      if (window.scrollY > 300) scrollTopBtn.classList.add('show');
      else scrollTopBtn.classList.remove('show');
    }
  });
  if(scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Floating CTA on SP
  const floatingCta = document.getElementById('floating-cta');
  const fvSection = document.getElementById('fv');
  window.addEventListener('scroll', () => {
    if (window.innerWidth < 768 && floatingCta) {
      if (fvSection && window.scrollY > fvSection.offsetHeight) floatingCta.classList.add('show');
      else floatingCta.classList.remove('show');
    }
  });

  // Gallery Modal with Prev/Next
  const modal = document.getElementById('gallery-modal');
  const modalImg = document.getElementById('gallery-modal-img');
  const btnClose = document.getElementById('modal-close');
  const btnPrev = document.getElementById('modal-prev');
  const btnNext = document.getElementById('modal-next');
  const galleryItems = document.querySelectorAll('.marquee-item img');
  
  // Extract unique image sources
  const imgSrcs = [];
  galleryItems.forEach(img => {
    if(!imgSrcs.includes(img.src)) imgSrcs.push(img.src);
  });

  let currentIndex = 0;

  const updateModalImg = (index) => {
    if(imgSrcs.length === 0) return;
    if(index < 0) index = imgSrcs.length - 1;
    if(index >= imgSrcs.length) index = 0;
    currentIndex = index;
    modalImg.src = imgSrcs[currentIndex];
  };

  galleryItems.forEach(img => {
    img.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = imgSrcs.indexOf(img.src);
      updateModalImg(idx);
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  if(btnClose) btnClose.addEventListener('click', () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  });

  if(btnPrev) btnPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    updateModalImg(currentIndex - 1);
  });
  if(btnNext) btnNext.addEventListener('click', (e) => {
    e.stopPropagation();
    updateModalImg(currentIndex + 1);
  });

  if(modal) {
    modal.addEventListener('click', (e) => {
      if(e.target === modal || e.target.classList.contains('gallery-modal-content')) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // Flyer / Info Image Modal Functionality
  const flyerTrigger = document.getElementById('flyer-trigger');
  const flyerModal = document.getElementById('flyer-modal');
  const flyerModalClose = document.getElementById('flyer-modal-close');
  const flyerModalImg = flyerModal ? flyerModal.querySelector('img') : null;

  const openFlyer = (imgSrc) => {
    if (flyerModal && flyerModalImg) {
      flyerModalImg.src = imgSrc;
      flyerModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  };

  if (flyerTrigger) {
    flyerTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      openFlyer('img/cta_01.jpg');
    });
  }

  // Handle zoomable images
  const zoomableImgs = document.querySelectorAll('.zoomable-img');
  zoomableImgs.forEach(img => {
    img.addEventListener('click', (e) => {
      e.stopPropagation();
      openFlyer(img.getAttribute('src'));
    });
  });

  if (flyerModal) {
    if (flyerModalClose) {
      flyerModalClose.addEventListener('click', () => {
        flyerModal.classList.remove('open');
        document.body.style.overflow = '';
      });
    }

    flyerModal.addEventListener('click', (e) => {
      if (e.target === flyerModal || e.target.classList.contains('flyer-modal-content')) {
        flyerModal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

});
