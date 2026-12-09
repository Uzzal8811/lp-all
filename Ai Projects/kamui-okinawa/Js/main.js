document.addEventListener('DOMContentLoaded', () => {

  // 1. 右クリック禁止 (コピペ防止)
  document.addEventListener('contextmenu', event => event.preventDefault());

  // 2. スクロールアニメーション (フェードイン)
  // FVとカバー(背景全塗り等メインビジュアル）以外に対して発火想定
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target); // 一度発火したら監視終了
      }
    });
  }, {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  });

  const fadeElements = document.querySelectorAll('.fade-in');
  fadeElements.forEach(el => observer.observe(el));

  // 3. FV スライダー (Swiper) - フェードエフェクト
  if(document.querySelector('.fv-swiper')) {
    new Swiper('.fv-swiper', {
      effect: 'fade',
      fadeEffect: { crossFade: true },
      speed: 2000,
      loop: true,
      autoplay: { delay: 4500, disableOnInteraction: false },
      allowTouchMove: true
    });
  }

  // 4. Voice(口コミ) スライダー (Swiper)
  if(document.querySelector('.voice-swiper')) {
    new Swiper('.voice-swiper', {
      slidesPerView: 1.2,
      spaceBetween: 20,
      centeredSlides: true,
      loop: true,
      breakpoints: {
        768: { slidesPerView: 3, spaceBetween: 30, centeredSlides: false }
      },
      autoplay: { delay: 5000, disableOnInteraction: false }
    });
  }

  // 5. ハンバーガーメニュー
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const spMenu = document.querySelector('.sp-menu');
  const menuLinks = document.querySelectorAll('.sp-menu a');

  if(hamburgerBtn && spMenu) {
    hamburgerBtn.addEventListener('click', () => {
      hamburgerBtn.classList.toggle('is-active');
      spMenu.classList.toggle('is-active');
      // 背面のスクロールを禁止
      if(spMenu.classList.contains('is-active')){
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });
    
    // リンクタップ時も閉じる
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('is-active');
        spMenu.classList.remove('is-active');
        document.body.style.overflow = '';
      });
    });
  }

  // 6. TOPへ戻るボタン
  const toTopBtn = document.querySelector('.totop-btn');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      toTopBtn.classList.add('is-show');
    } else {
      toTopBtn.classList.remove('is-show');
    }
  });
  if(toTopBtn) {
    toTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 7. Infinity Marquee (無限オートスクロールギャラリー) DOM複製
  const marqueeContent = document.querySelector('.marquee-content');
  if(marqueeContent) {
    const clone = marqueeContent.innerHTML;
    marqueeContent.insertAdjacentHTML('beforeend', clone);
  }

  // 8. ギャラリー モーダル (Lightbox代わり・Next/Prev機能付き)
  const modal = document.querySelector('.gallery-modal');
  const modalImg = document.querySelector('.gallery-modal img');
  const modalClose = document.querySelector('.modal-close');
  const btnPrev = document.querySelector('.modal-prev');
  const btnNext = document.querySelector('.modal-next');
  let currentIdx = 0;
  let gallerySrcList = [];

  // DOM構築後にギャラリー画像一覧を取得 (クローンを含めると重複するためオリジナル分のみ)
  const originalItems = document.querySelectorAll('.marquee-content .marquee-item:not(.cloned) img'); 
  // ※実際のHTML側でオリジナルにだけ処理すれば楽だが、今回はとりあえず全部取得してSetで重複排除する
  const allGalleryImgs = document.querySelectorAll('.marquee-item img');
  allGalleryImgs.forEach(img => {
    if(!gallerySrcList.includes(img.src)) {
      gallerySrcList.push(img.src);
    }
  });

  if (modal && gallerySrcList.length > 0) {
    // クリックイベントの登録 (デリゲート)
    document.addEventListener('click', (e) => {
      const targetImg = e.target.closest('.marquee-item img');
      if(targetImg) {
        currentIdx = gallerySrcList.indexOf(targetImg.src);
        if(currentIdx === -1) currentIdx = 0;
        showModal(currentIdx);
      }
    });

    const showModal = (index) => {
      modalImg.src = gallerySrcList[index];
      modal.classList.add('is-active');
    };

    const hideModal = () => {
      modal.classList.remove('is-active');
      modalImg.src = '';
    };

    modalClose.addEventListener('click', hideModal);
    
    // 背景クリックで閉じる
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('gallery-modal-content')) {
        hideModal();
      }
    });

    // Prev / Next
    btnPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      currentIdx = (currentIdx - 1 + gallerySrcList.length) % gallerySrcList.length;
      showModal(currentIdx);
    });

    btnNext.addEventListener('click', (e) => {
      e.stopPropagation();
      currentIdx = (currentIdx + 1) % gallerySrcList.length;
      showModal(currentIdx);
    });
  }
});
