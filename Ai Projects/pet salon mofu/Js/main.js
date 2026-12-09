/* -------------------------------------------------------------
  pet salon mofu - Custom JavaScript
------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  // 1. コピペ防止 ＆ 右クリック禁止 (ドラッグ、選択、キーボードの完全制限)
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });
  document.addEventListener('selectstart', (e) => {
    e.preventDefault();
  });
  document.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });
  document.addEventListener('keydown', (e) => {
    // Ctrl+C, Ctrl+U, Ctrl+S, Ctrl+A などのコピーやソース表示コマンドの防止
    if (e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 's' || e.key === 'a' || e.key === 'p')) {
      e.preventDefault();
    }
    // F12キーの防止
    if (e.key === 'F12') {
      e.preventDefault();
    }
  });

  // 2. ハンバーガーメニュー制御
  const menuTrigger = document.getElementById('menu-trigger');
  const menuClose = document.getElementById('menu-close');
  const spMenu = document.getElementById('sp-menu');
  const spMenuLinks = spMenu ? spMenu.querySelectorAll('a') : [];

  if (menuTrigger && spMenu && menuClose) {
    // 開く
    menuTrigger.addEventListener('click', () => {
      spMenu.classList.remove('translate-x-full');
      document.body.style.overflow = 'hidden'; // 背後スクロール防止
    });

    // 閉じる
    const closeMenu = () => {
      spMenu.classList.add('translate-x-full');
      document.body.style.overflow = '';
    };

    menuClose.addEventListener('click', closeMenu);

    // メニュー内リンククリックで閉じる
    spMenuLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  // 3. スクロール追従ヘッダー & トップ戻るボタン表示
  const header = document.querySelector('header');
  const toTopBtn = document.getElementById('totop-btn');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // ヘッダー背景切り替え
    if (header) {
      if (scrollY > 50) {
        header.classList.add('bg-opacity-95', 'shadow-md');
        header.classList.remove('bg-opacity-85');
      } else {
        header.classList.add('bg-opacity-85');
        header.classList.remove('shadow-md', 'bg-opacity-95');
      }
    }

    // トップに戻るボタン
    if (toTopBtn) {
      if (scrollY > 300) {
        toTopBtn.classList.add('show');
      } else {
        toTopBtn.classList.remove('show');
      }
    }
  });

  // トップに戻るスムーズスクロール
  if (toTopBtn) {
    toTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 4. Swiper.js 初期化 (FV ＆ Voice 用のみ)
  // FV (First View) スライダー (クロスフェード)
  try {
    if (typeof Swiper !== 'undefined') {
      const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: {
          crossFade: true
        },
        loop: true,
        speed: 1500,
        autoplay: {
          delay: 4000,
          disableOnInteraction: false,
        },
        allowTouchMove: true,
      });

      // Voice スライダー (自動スライド)
      const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
          delay: 4000,
          disableOnInteraction: false,
        },
        breakpoints: {
          768: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
        },
        pagination: {
          el: '.voice-swiper-pagination',
          clickable: true,
        },
      });
    } else {
      console.warn('Swiper library is not loaded. Sliders will not be initialized.');
    }
  } catch (error) {
    console.error('Error initializing Swiper:', error);
  }

  // 5. シンプルフェードインアニメーション (多様なクラスに対応)
  const fadeEls = document.querySelectorAll('.fade-in-el, .fade-in-left, .fade-in-right, .zoom-in-el');
  if ('IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          fadeObserver.unobserve(entry.target); // 一度表示されたら監視終了
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeEls.forEach(el => {
      fadeObserver.observe(el);
    });
  } else {
    // 互換性維持のため、ブラウザが非対応の場合は即時表示
    fadeEls.forEach(el => el.classList.add('is-visible'));
  }

  // 6. プロフェッショナル自作モーダル (中央配置・Prev/Next・「x」のみ)
  const modal = document.getElementById('gallery-modal');
  const modalImg = document.getElementById('modal-img');
  const modalClose = document.querySelector('.modal-close');
  const modalPrev = document.querySelector('.modal-prev');
  const modalNext = document.querySelector('.modal-next');
  
  // ギャラリーの全画像（マーキー接続用を含む）を取得し、ユニークな配列を作る
  const galleryTriggers = Array.from(document.querySelectorAll('.gallery-image-trigger'));
  
  // 重複を除いたユニークな画像の配列 (data-index 0〜5 の6枚)
  const uniqueGallery = [];
  const indexCheck = new Set();
  
  galleryTriggers.forEach(img => {
    const idx = img.getAttribute('data-index');
    if (!indexCheck.has(idx)) {
      indexCheck.add(idx);
      uniqueGallery.push(img);
    }
  });

  let currentImgIndex = 0;

  if (modal && modalImg) {
    // 画像クリックでポップアップ表示
    galleryTriggers.forEach(img => {
      img.addEventListener('click', (e) => {
        e.stopPropagation(); // バブリング防止 (再オープンや即閉じを防ぐ)
        const idx = parseInt(img.getAttribute('data-index'), 10);
        currentImgIndex = idx;
        
        // 画像を切り替えてモーダル表示
        updateModalImage();
        modal.style.display = 'flex'; // 水平・垂直中央揃えのためflexを使用
        document.body.style.overflow = 'hidden'; // 背後スクロール防止
      });
    });

    // モーダル画像を更新する関数
    const updateModalImage = () => {
      const activeImg = uniqueGallery[currentImgIndex];
      if (activeImg) {
        modalImg.src = activeImg.getAttribute('data-large-src') || activeImg.src;
      }
    };

    // 前へ
    if (modalPrev) {
      modalPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImgIndex = (currentImgIndex - 1 + uniqueGallery.length) % uniqueGallery.length;
        updateModalImage();
      });
    }

    // 次へ
    if (modalNext) {
      modalNext.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImgIndex = (currentImgIndex + 1) % uniqueGallery.length;
        updateModalImage();
      });
    }

    // モーダルを閉じる
    const closeModal = () => {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    };

    if (modalClose) {
      modalClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeModal();
      });
    }

    // 背景をクリックしても閉じる (画像とナビ以外の部分)
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('modal-wrapper')) {
        closeModal();
      }
    });

    // キーボードの矢印キー操作のサポート
    document.addEventListener('keydown', (e) => {
      if (modal.style.display === 'flex') {
        if (e.key === 'Escape') {
          closeModal();
        } else if (e.key === 'ArrowLeft' && modalPrev) {
          modalPrev.click();
        } else if (e.key === 'ArrowRight' && modalNext) {
          modalNext.click();
        }
      }
    });
  }

  // 7. 自作ビデオモーダル制御
  const videoModal = document.getElementById('video-modal');
  const modalVideo = document.getElementById('modal-video');
  const videoModalClose = document.querySelector('.video-modal-close');
  const videoTriggers = document.querySelectorAll('.video-trigger');

  if (videoModal && modalVideo && videoModalClose) {
    videoTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const videoSrc = trigger.getAttribute('data-video-src');
        if (videoSrc) {
          modalVideo.src = videoSrc;
          modalVideo.muted = true; // 音声付き動画のブラウザブロックポリシーを回避
          modalVideo.load(); // ソース変更をブラウザに明示的に通知して即時読込
          videoModal.style.display = 'flex';
          document.body.style.overflow = 'hidden'; // 背後スクロール防止
          modalVideo.play().catch(error => {
            console.log("Auto-play failed, waiting for user interaction: ", error);
          });
        }
      });
    });

    const closeVideoModal = () => {
      videoModal.style.display = 'none';
      modalVideo.pause();
      modalVideo.src = ''; // ストリームを切断してデータ消費を抑える
      document.body.style.overflow = '';
    };

    videoModalClose.addEventListener('click', (e) => {
      e.stopPropagation();
      closeVideoModal();
    });

    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal || e.target.classList.contains('modal-wrapper')) {
        closeVideoModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (videoModal.style.display === 'flex' && e.key === 'Escape') {
        closeVideoModal();
      }
    });
  }

  // 8. 自作イメージポップアップモーダル制御 (G.pngなど)
  const imageModal = document.getElementById('image-popup-modal');
  const popupModalImg = document.getElementById('popup-modal-img');
  const imageModalClose = document.querySelector('.image-modal-close');
  const signatureImg = document.getElementById('signature-img');

  if (imageModal && popupModalImg) {
    const closeImageModal = () => {
      imageModal.style.display = 'none';
      popupModalImg.src = '';
      document.body.style.overflow = '';
    };

    if (signatureImg) {
      signatureImg.addEventListener('click', (e) => {
        e.stopPropagation();
        popupModalImg.src = signatureImg.src;
        imageModal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // 背後スクロール防止
      });
    }

    if (imageModalClose) {
      imageModalClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeImageModal();
      });
    }

    imageModal.addEventListener('click', (e) => {
      if (e.target === imageModal || e.target.classList.contains('modal-wrapper')) {
        closeImageModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (imageModal.style.display === 'flex' && e.key === 'Escape') {
        closeImageModal();
      }
    });
  }
});
