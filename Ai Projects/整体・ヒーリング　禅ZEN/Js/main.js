document.addEventListener('DOMContentLoaded', () => {

  // FV Swiper
  const fvSwiper = new Swiper('.fv-swiper', {
    effect: 'fade',
    fadeEffect: {
      crossFade: true
    },
    loop: true,
    speed: 2500,
    autoplay: {
      delay: 6000,
      disableOnInteraction: false,
    },
    pagination: false,
    navigation: false,
  });

  // Gallery Modal Setup (Unique Images)
  const uniqueGalleryImgs = document.querySelectorAll('.gallery-marquee-item:nth-child(-n+6) img');
  const galleryImgSources = Array.from(uniqueGalleryImgs).map(img => img.src);
  let currentModalIndex = 0;

  // Since we replaced Swiper with Pure CSS Marquee, we no longer initialize it.
  
  // Modal Gallery Logic with Navigation
  const modal = document.getElementById('gallery-modal');
  const modalImg = document.getElementById('modal-img');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');

  const updateModalContent = (index) => {
    currentModalIndex = (index + galleryImgSources.length) % galleryImgSources.length;
    modalImg.src = galleryImgSources[currentModalIndex];
  };

  // Add click to EACH image in the marquee
  document.addEventListener('click', (e) => {
    const marqueeItem = e.target.closest('.gallery-marquee-item');
    if (marqueeItem) {
      const clickedImg = marqueeItem.querySelector('img');
      const src = clickedImg.getAttribute('src');
      // Find index by unique filename to avoid duplicates in nav
      const index = galleryImgSources.findIndex(s => s.endsWith(src));
      
      if (index !== -1) {
        modal.classList.add('show');
        updateModalContent(index);
        document.body.style.overflow = 'hidden';
      }
    }
  });

  if (modalPrev) modalPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    updateModalContent(currentModalIndex - 1);
  });
  
  if (modalNext) modalNext.addEventListener('click', (e) => {
    e.stopPropagation();
    updateModalContent(currentModalIndex + 1);
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target === modalImg.parentElement || e.target.classList.contains('close-modal')) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
      }
    });
  }

  // Voice Swiper
  const voiceSwiper = new Swiper('.voice-swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      }
    }
  });

  // Hamburger Menu
  const hamburger = document.querySelector('.hamburger-btn');
  const menuOverlay = document.querySelector('.menu-overlay');
  const closeMenu = document.querySelector('.close-menu');
  const menuLinks = document.querySelectorAll('.menu-overlay nav ul li a');

  const openMenu = () => {
    menuOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMenuFunc = () => {
    menuOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (hamburger) hamburger.addEventListener('click', openMenu);
  if (closeMenu) closeMenu.addEventListener('click', closeMenuFunc);
  menuLinks.forEach(link => link.addEventListener('click', closeMenuFunc));

  // Scroll Header & Back to Top
  const header = document.querySelector('header');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
      backToTop.classList.add('show');
    } else {
      header.classList.remove('scrolled');
      backToTop.classList.remove('show');
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before it hits the viewport
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // Right-click disable
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });
});
