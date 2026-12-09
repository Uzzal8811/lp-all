document.addEventListener('DOMContentLoaded', () => {
      // Initialize Lucide icons
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }

      // Auto line break after Japanese period '。' in all paragraphs
      document.querySelectorAll('p').forEach(p => {
        let html = p.innerHTML;
        // Replace '。' that is not followed by '<br>' or '<br />' and not at the end of the text
        html = html.replace(/。(?!<br\s*\/?>|$)/gi, '。<br>');
        p.innerHTML = html;
      });

      // Scroll Reveal Animation (Intersection Observer)
      const revealElements = document.querySelectorAll('.reveal');
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });
      revealElements.forEach(el => revealObserver.observe(el));

      // Hamburger Menu Logic
      const hamburgerBtn = document.querySelector('.hamburger-btn');
      const navLinks = document.querySelector('.nav-links');
      const navItems = document.querySelectorAll('.nav-links a');

      if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener('click', () => {
          hamburgerBtn.classList.toggle('is-open');
          navLinks.classList.toggle('is-open');
        });

        navItems.forEach(item => {
          item.addEventListener('click', () => {
            hamburgerBtn.classList.remove('is-open');
            navLinks.classList.remove('is-open');
          });
        });
      }

      // Voice Read More Logic
      const voiceCards = document.querySelectorAll('.voice-card');
      voiceCards.forEach(card => {
        const textElement = card.querySelector('.voice-text');
        const readMoreBtn = card.querySelector('.voice-read-more');
        if (!textElement || !readMoreBtn) return;
        
        // 最初は3行に制限するクラスを付与
        textElement.classList.add('is-clamped');
        
        // 実際のテキストの高さが制限された高さより大きい場合のみボタンを表示
        if (textElement.scrollHeight > textElement.clientHeight) {
          readMoreBtn.style.display = 'inline-flex';
          readMoreBtn.addEventListener('click', () => {
            textElement.classList.toggle('is-clamped');
            readMoreBtn.classList.toggle('is-open');
            const btnText = readMoreBtn.querySelector('.btn-text');
            if (readMoreBtn.classList.contains('is-open')) {
              btnText.textContent = '閉じる';
            } else {
              btnText.textContent = '続きを読む';
            }
          });
        } else {
          // 3行以下の場合はボタンを隠す
          readMoreBtn.style.display = 'none';
          textElement.classList.remove('is-clamped');
        }
      });

      // Pricing Parallax Logic (iOS/SP/PC共通)
      const pricingBgJs = document.querySelector('.pricing-bg-js');
      const pricingSec = document.querySelector('#pricing');
      if (pricingBgJs && pricingSec) {
        const updateParallax = () => {
          const rect = pricingSec.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          if (rect.top <= windowHeight && rect.bottom >= 0) {
            // 移動量を0.15から0.4に増やし、よりはっきりとパララックスが分かるように調整
            const scrollDistance = windowHeight - rect.top;
            pricingBgJs.style.transform = `translate3d(0, ${scrollDistance * 0.4}px, 0)`;
          }
        };
        // 初期化時とスクロール時に実行
        updateParallax();
        window.addEventListener('scroll', updateParallax, { passive: true });
      }

      // Pricing Swiper Initialization
      let pricingSwiper;
      if (document.querySelector('.pricing-swiper')) {
        pricingSwiper = new Swiper('.pricing-swiper', {
          loop: true,
          autoplay: {
            delay: 3000,
            disableOnInteraction: false,
          },
          pagination: {
            el: '.swiper-pagination',
            clickable: true,
          },
          navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          },
        });
      }

      // Drink Menu Swiper Initialization
      let drinkSwiper;
      if (document.querySelector('.drink-swiper')) {
        drinkSwiper = new Swiper('.drink-swiper', {
          loop: true,
          spaceBetween: 20,
          slidesPerView: 1,
          autoplay: {
            delay: 4000,
            disableOnInteraction: false,
          },
          pagination: {
            el: '.drink-swiper .swiper-pagination',
            clickable: true,
          },
          navigation: {
            nextEl: '.drink-swiper .swiper-button-next',
            prevEl: '.drink-swiper .swiper-button-prev',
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
      }

      // Drink Menu Popup Logic
      const drinkPopupOverlay  = document.getElementById('drink-popup');
      const drinkPopupImg      = document.getElementById('drink-popup-img');
      const drinkPopupClose    = document.getElementById('drink-popup-close');
      const drinkPopupPrev     = document.getElementById('drink-popup-prev');
      const drinkPopupNext     = document.getElementById('drink-popup-next');
      const drinkPopupCounter  = document.getElementById('drink-popup-counter');

      // Collect all drink images in order (from DOM)
      const drinkSlides = Array.from(document.querySelectorAll('.drink-swiper .swiper-slide:not(.swiper-slide-duplicate)'));
      const drinkImages = drinkSlides.map(slide => {
        const img = slide.querySelector('img');
        return img ? img.getAttribute('src') : '';
      }).filter(Boolean);

      let currentDrinkIndex = 0;

      const openDrinkPopup = (index) => {
        currentDrinkIndex = ((index % drinkImages.length) + drinkImages.length) % drinkImages.length;
        drinkPopupImg.src = drinkImages[currentDrinkIndex];
        drinkPopupCounter.textContent = `${currentDrinkIndex + 1} / ${drinkImages.length}`;
        drinkPopupOverlay.classList.add('is-active');
        document.body.style.overflow = 'hidden';
        if (drinkSwiper && drinkSwiper.autoplay) drinkSwiper.autoplay.stop();
        if (typeof lucide !== 'undefined') lucide.createIcons();
      };

      const closeDrinkPopup = () => {
        drinkPopupOverlay.classList.remove('is-active');
        document.body.style.overflow = '';
        if (drinkSwiper && drinkSwiper.autoplay) drinkSwiper.autoplay.start();
      };

      const showDrinkPrev = (e) => {
        e.stopPropagation();
        openDrinkPopup(currentDrinkIndex - 1);
      };

      const showDrinkNext = (e) => {
        e.stopPropagation();
        openDrinkPopup(currentDrinkIndex + 1);
      };

      if (drinkPopupOverlay && drinkImages.length > 0) {
        // Click on slide to open popup (Using event delegation and data-swiper-slide-index for Swiper loop compatibility)
        const drinkWrapper = document.querySelector('.drink-swiper .swiper-wrapper');
        if (drinkWrapper) {
          drinkWrapper.addEventListener('click', (e) => {
            const slide = e.target.closest('.swiper-slide');
            if (slide) {
              const realIdxAttr = slide.getAttribute('data-swiper-slide-index');
              let realIdx = parseInt(realIdxAttr, 10);
              if (isNaN(realIdx)) {
                // Fallback: search index by image src
                const img = slide.querySelector('img');
                const src = img ? img.getAttribute('src') : '';
                realIdx = drinkImages.indexOf(src);
              }
              if (realIdx >= 0) {
                openDrinkPopup(realIdx);
              }
            }
          });
        }

        // Close button
        drinkPopupClose.addEventListener('click', (e) => { e.stopPropagation(); closeDrinkPopup(); });

        // Click overlay background to close
        drinkPopupOverlay.addEventListener('click', closeDrinkPopup);
        drinkPopupOverlay.querySelector('.drink-popup-content').addEventListener('click', (e) => e.stopPropagation());

        // Prev / Next
        drinkPopupPrev.addEventListener('click', showDrinkPrev);
        drinkPopupNext.addEventListener('click', showDrinkNext);

        // Keyboard
        document.addEventListener('keydown', (e) => {
          if (!drinkPopupOverlay.classList.contains('is-active')) return;
          if (e.key === 'Escape')      closeDrinkPopup();
          if (e.key === 'ArrowLeft')   showDrinkPrev(e);
          if (e.key === 'ArrowRight')  showDrinkNext(e);
        });
      }

      // Back to Top Button Logic
      const backToTopBtn = document.getElementById('back-to-top');
      if (backToTopBtn) {
        window.addEventListener('scroll', () => {
          if (window.scrollY > 300) {
            backToTopBtn.classList.add('is-visible');
          } else {
            backToTopBtn.classList.remove('is-visible');
          }
        }, { passive: true });

        backToTopBtn.addEventListener('click', () => {
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
        });
      }

      // Lightbox Logic
      const galleryItems = document.querySelectorAll('.gallery-item');
      const lightbox = document.getElementById('gallery-lightbox');
      const lightboxImg = document.getElementById('lightbox-img');
      const lightboxClose = document.querySelector('.lightbox-close');
      const lightboxPrev = document.querySelector('.lightbox-prev');
      const lightboxNext = document.querySelector('.lightbox-next');
      
      let currentGalleryIndex = 0;

      if (lightbox && galleryItems.length > 0) {
        // Dynamically fetch the current image paths from HTML gallery items
        const getGalleryImages = () => {
          return Array.from(galleryItems).map(item => {
            const img = item.querySelector('.gallery-img-wrap img');
            return img ? img.getAttribute('src') : '';
          });
        };

        const openLightbox = (index) => {
          const galleryImages = getGalleryImages();
          currentGalleryIndex = index;
          lightboxImg.src = galleryImages[currentGalleryIndex];
          lightbox.classList.add('is-active');
          document.body.style.overflow = 'hidden';
        };

        const closeLightbox = () => {
          lightbox.classList.remove('is-active');
          document.body.style.overflow = '';
        };

        const showPrevImage = (e) => {
          e.stopPropagation();
          const galleryImages = getGalleryImages();
          currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
          lightboxImg.src = galleryImages[currentGalleryIndex];
        };

        const showNextImage = (e) => {
          e.stopPropagation();
          const galleryImages = getGalleryImages();
          currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
          lightboxImg.src = galleryImages[currentGalleryIndex];
        };

        galleryItems.forEach((item, index) => {
          item.addEventListener('click', () => {
            openLightbox(index);
          });
        });

        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', closeLightbox);
        lightboxImg.addEventListener('click', (e) => e.stopPropagation());
        
        lightboxPrev.addEventListener('click', showPrevImage);
        lightboxNext.addEventListener('click', showNextImage);

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
          if (!lightbox.classList.contains('is-active')) return;
          if (e.key === 'Escape') closeLightbox();
          if (e.key === 'ArrowLeft') showPrevImage(e);
          if (e.key === 'ArrowRight') showNextImage(e);
        });
      }

      // Recommended menu image click logic to change main image
      const recommendedSubImgs = document.querySelectorAll('.recommended-sub-img');
      const recommendedMainImg = document.querySelector('.recommended-main-img');
      if (recommendedMainImg && recommendedSubImgs.length > 0) {
        recommendedSubImgs.forEach(img => {
          img.addEventListener('click', () => {
            const newSrc = img.getAttribute('src');
            const newAlt = img.getAttribute('alt');
            
            // Add a smooth fade-out and fade-in transition
            recommendedMainImg.style.transition = 'opacity 0.2s ease-in-out';
            recommendedMainImg.style.opacity = '0';
            
            setTimeout(() => {
              recommendedMainImg.src = newSrc;
              recommendedMainImg.alt = newAlt;
              recommendedMainImg.style.opacity = '1';
            }, 200);
          });
        });
      }
    });
