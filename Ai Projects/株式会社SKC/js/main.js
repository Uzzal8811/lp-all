/**
 * 株式会社SKC様 LP専用 JavaScript
 * 安定稼働と滑らかなインタラクションを実現します
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. Swiper初期化
  // ==========================================

  // FVスライダー (クロスフェード)
  const fvSwiper = new Swiper('.swiper-fv', {
    effect: 'fade',
    fadeEffect: {
      crossFade: true
    },
    loop: true,
    speed: 1200,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    allowTouchMove: true,
    navigation: false,
    pagination: false
  });

  // Voiceカルーセル
  const voiceSwiper = new Swiper('.swiper-voice', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 24
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 32
      }
    },
    pagination: {
      el: '.swiper-pagination-voice',
      clickable: true
    }
  });

  // ==========================================
  // 2. ハンバーガーメニュー (全画面表示)
  // ==========================================
  const burgerBtn = document.getElementById('burger-btn');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const fullscreenMenu = document.getElementById('fullscreen-menu');
  const menuLinks = document.querySelectorAll('.menu-link');

  const openMenu = () => {
    fullscreenMenu.classList.add('active');
    document.body.style.overflow = 'hidden'; // 背面スクロール停止
  };

  const closeMenu = () => {
    fullscreenMenu.classList.remove('active');
    document.body.style.overflow = ''; // スクロール復帰
  };

  if (burgerBtn && fullscreenMenu) {
    burgerBtn.addEventListener('click', openMenu);
  }

  if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', closeMenu);
  }

  // リンククリック時に閉じる
  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // ==========================================
  // 3. 自作Lightbox（モーダル拡大・左右矢印・reopen防止）
  // ==========================================
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeLightboxBtn = document.getElementById('close-lightbox');
  const prevLightboxBtn = document.getElementById('prev-lightbox');
  const nextLightboxBtn = document.getElementById('next-lightbox');
  const galleryItems = document.querySelectorAll('.gallery-item');

  // ギャラリー画像の一覧（インデックス管理用）
  const galleryImages = [
    'img/15.jpg',
    'img/16.jpg',
    'img/17.jpg',
    'img/18.jpg',
    'img/19.jpg',
    'img/20.jpg'
  ];
  let currentIndex = 0;

  if (lightboxModal && lightboxImg && galleryItems.length > 0) {
    
    // Lightboxを開く処理
    galleryItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation(); // バブリング停止でモーダル再展開を防ぐ
        
        const rawHref = item.getAttribute('href');
        // 配列から対応する画像インデックスを検索
        const matchedIndex = galleryImages.findIndex(src => rawHref.includes(src));
        if (matchedIndex !== -1) {
          currentIndex = matchedIndex;
        } else {
          currentIndex = 0;
        }
        
        updateLightboxImg();
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    // 画像切り替え処理
    const updateLightboxImg = () => {
      lightboxImg.setAttribute('src', galleryImages[currentIndex]);
    };

    // 次の画像へ
    const showNext = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      currentIndex = (currentIndex + 1) % galleryImages.length;
      updateLightboxImg();
    };

    // 前の画像へ
    const showPrev = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
      updateLightboxImg();
    };

    // 矢印ボタンイベント登録
    if (nextLightboxBtn) {
      nextLightboxBtn.addEventListener('click', showNext);
    }
    if (prevLightboxBtn) {
      prevLightboxBtn.addEventListener('click', showPrev);
    }

    // 閉じる処理
    const closeLightbox = () => {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => {
        lightboxImg.setAttribute('src', ''); // 画像リセット
      }, 300);
    };

    if (closeLightboxBtn) {
      closeLightboxBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeLightbox();
      });
    }

    // 背景クリックで閉じる
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.id === 'lightbox-modal') {
        closeLightbox();
      }
    });

    // キーボード操作（ESCで閉じる、左右矢印で画像切り替え）
    document.addEventListener('keydown', (e) => {
      if (lightboxModal.classList.contains('active')) {
        if (e.key === 'Escape') {
          closeLightbox();
        } else if (e.key === 'ArrowRight') {
          showNext();
        } else if (e.key === 'ArrowLeft') {
          showPrev();
        }
      }
    });
  }

  // ==========================================
  // 4. スクロールトップボタン & スムーススクロール
  // ==========================================
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.remove('opacity-0', 'pointer-events-none');
        scrollTopBtn.classList.add('opacity-100');
      } else {
        scrollTopBtn.classList.remove('opacity-100');
        scrollTopBtn.classList.add('opacity-0', 'pointer-events-none');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================
  // 5. スクロールフェードインアニメーションの監視
  // ==========================================
  const fadeElements = document.querySelectorAll('.fade-in-el');
  if (fadeElements.length > 0) {
    const fadeObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-active');
          observer.unobserve(entry.target); // 一度発火したら監視を解除
        }
      });
    }, {
      root: null,
      threshold: 0.1, // 10%表示されたら発火
      rootMargin: '0px 0px -50px 0px' // 少し手前で発火させる
    });

    fadeElements.forEach(el => {
      fadeObserver.observe(el);
    });
  }

  // ==========================================
  // 6. コピペ・右クリック防止機能（強化版）
  // ==========================================

  // 右クリックメニュー無効
  document.addEventListener('contextmenu', (e) => { e.preventDefault(); });

  // コピー・切り取り無効
  document.addEventListener('copy', (e) => { e.preventDefault(); });
  document.addEventListener('cut', (e) => { e.preventDefault(); });

  // ドラッグ無効
  document.addEventListener('dragstart', (e) => { e.preventDefault(); });

  // キーボードショートカット無効
  document.addEventListener('keydown', (e) => {
    // F12（DevTools）/ PrintScreen
    if (e.key === 'F12' || e.key === 'PrintScreen') {
      e.preventDefault();
      return;
    }
    if (e.ctrlKey || e.metaKey) {
      switch (e.key.toLowerCase()) {
        case 'u': // ソース表示
        case 's': // 保存
        case 'a': // 全選択
        case 'c': // コピー
        case 'x': // 切り取り
        case 'p': // 印刷
          e.preventDefault();
          break;
      }
      // Ctrl+Shift+I / J / C（DevTools）
      if (e.shiftKey && ['i', 'j', 'c'].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
    }
  });
});
