/* ==========================================================================
   Clarion Call LP Interactive Script
   - Accessible Mobile Hamburger Menu (scroll lock, ESC, resize reset)
   - Header Scroll State & Back to Top Button
   - Scroll-triggered Section Animations (IntersectionObserver + fallback)
   - Subtle Parallax on About Image (PC only, respects reduced-motion)
   - Smooth Touch/Button Service Slider with Dot Indicators
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Enable progressive enhancement animations only when JS runs
  document.documentElement.classList.add("js-ready");

  // ===== 1. HEADER SCROLL, PROGRESS HAIRLINE & BACK TO TOP =====
  const header = document.getElementById("site-header");
  const backToTop = document.getElementById("back-to-top");
  const scrollProgress = document.getElementById("scroll-progress");

  function updateScrollUI() {
    const y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle("is-scrolled", y > 40);
    }
    if (backToTop) {
      backToTop.classList.toggle("is-visible", y > 420);
    }
    if (scrollProgress) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
      scrollProgress.style.width = pct.toFixed(2) + "%";
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // ===== 2. ACCESSIBLE MOBILE HAMBURGER MENU =====
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileMenuClose = document.getElementById("mobile-menu-close");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link, .mobile-menu-logo");

  function openMobileMenu() {
    if (!mobileMenu || !hamburgerBtn) return;
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    hamburgerBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("is-menu-open");
    if (mobileMenuClose) {
      mobileMenuClose.focus();
    }
  }

  function closeMobileMenu(restoreFocus) {
    if (!mobileMenu || !hamburgerBtn) return;
    if (!mobileMenu.classList.contains("is-open")) return;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-menu-open");
    if (restoreFocus) {
      hamburgerBtn.focus();
    }
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", function () {
      const isOpen = mobileMenu && mobileMenu.classList.contains("is-open");
      if (isOpen) {
        closeMobileMenu(true);
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener("click", function () {
      closeMobileMenu(true);
    });
  }

  mobileNavLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      closeMobileMenu(false);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeMobileMenu(true);
    }
  });

  // Reset menu state & scroll lock on resize to desktop
  window.addEventListener("resize", function () {
    if (window.innerWidth > 1024) {
      closeMobileMenu(false);
    }
  });

  // ===== 3. SCROLL REVEAL ANIMATIONS =====
  const revealEls = document.querySelectorAll(
    ".reveal-fade, .reveal-from-left, .reveal-from-right, .reveal-from-top, .reveal-slide-left, .reveal-clip, .reveal-scale, .reveal-stagger"
  );

  // Stagger delay for service cards
  const staggerCards = document.querySelectorAll(".reveal-stagger");
  staggerCards.forEach(function (card, index) {
    card.style.transitionDelay = Math.min(index * 90, 360) + "ms";
  });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.08
      }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });

    // Safety fallback: ensure elements near viewport or after long load never remain hidden
    window.setTimeout(function () {
      revealEls.forEach(function (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.1) {
          el.classList.add("is-visible");
        }
      });
    }, 900);
  }

  // ===== 4. SUBTLE PARALLAX & AMBIENT SCROLL DRIFT (PC ONLY, lightweight) =====
  const parallaxImg = document.querySelector(".parallax-img");
  const ambientBotanical = document.getElementById("ambient-botanical");
  const ambientWave = document.getElementById("ambient-wave");
  const sections = document.querySelectorAll(".section");
  let parallaxTicking = false;

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          entry.target.classList.toggle("is-in-view", entry.isIntersecting);
        });
      },
      { threshold: 0.14 }
    );
    sections.forEach(function (sec) {
      sectionObserver.observe(sec);
    });
  } else {
    sections.forEach(function (sec) {
      sec.classList.add("is-in-view");
    });
  }

  function updateParallax() {
    parallaxTicking = false;
    if (prefersReducedMotion || window.innerWidth < 1025) {
      if (parallaxImg) parallaxImg.style.transform = "";
      if (ambientBotanical) ambientBotanical.style.transform = "";
      if (ambientWave) ambientWave.style.transform = "";
      return;
    }

    const scrollY = window.scrollY || window.pageYOffset;
    if (ambientBotanical) {
      const botOffset = Math.min(90, scrollY * 0.035);
      ambientBotanical.style.transform = "translate3d(0, " + botOffset.toFixed(1) + "px, 0)";
    }
    if (ambientWave) {
      const waveOffset = Math.min(60, scrollY * 0.02);
      ambientWave.style.transform = "translate3d(0, " + (-waveOffset).toFixed(1) + "px, 0)";
    }

    if (parallaxImg) {
      const rect = parallaxImg.getBoundingClientRect();
      const viewH = window.innerHeight;
      if (rect.bottom >= 0 && rect.top <= viewH) {
        const progress = (rect.top + rect.height * 0.5 - viewH * 0.5) / viewH;
        const offset = Math.max(-18, Math.min(18, progress * -24));
        parallaxImg.style.transform = "scale(1.06) translateY(" + offset.toFixed(1) + "px)";
      }
    }
  }

  if (!prefersReducedMotion) {
    window.addEventListener(
      "scroll",
      function () {
        if (!parallaxTicking) {
          parallaxTicking = true;
          window.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  // ===== 5. POINT STICKY IMAGE CROSS-FADE (PC ONLY, SP = normal flow) =====
  const pointLayout = document.getElementById("point-sticky-layout");
  const pointStickyFrame = document.getElementById("point-sticky-frame");
  const pointCounter = document.getElementById("point-sticky-counter");
  const pointBarFill = document.getElementById("point-sticky-bar-fill");

  if (pointLayout && pointStickyFrame) {
    const pointItems = Array.from(pointLayout.querySelectorAll(".point-item"));
    const slides = [];

    // Build cross-fade slides dynamically from each Point's unique image (zero duplicate HTML img tags)
    pointItems.forEach(function (item, idx) {
      const srcImg = item.querySelector(".point-media img");
      if (!srcImg) return;
      const slideImg = document.createElement("img");
      slideImg.src = srcImg.getAttribute("src") || "";
      slideImg.alt = "";
      slideImg.className = "point-sticky-slide" + (idx === 0 ? " is-active" : "");
      slideImg.decoding = "async";
      pointStickyFrame.appendChild(slideImg);
      slides.push(slideImg);
    });

    function setActivePoint(index) {
      const clamped = Math.max(0, Math.min(pointItems.length - 1, index));
      pointItems.forEach(function (item, i) {
        item.classList.toggle("is-active", i === clamped);
      });
      slides.forEach(function (slide, i) {
        slide.classList.toggle("is-active", i === clamped);
      });
      if (pointCounter) {
        pointCounter.textContent = "0" + (clamped + 1) + " / 0" + pointItems.length;
      }
      if (pointBarFill && pointItems.length > 0) {
        pointBarFill.style.width = (((clamped + 1) / pointItems.length) * 100).toFixed(2) + "%";
      }
    }

    function syncStickyMode() {
      const enableSticky = window.innerWidth >= 1025 && !prefersReducedMotion;
      pointLayout.classList.toggle("is-sticky-active", enableSticky);
      if (enableSticky) {
        updateActivePointByScroll();
      }
    }

    let pointTicking = false;
    function updateActivePointByScroll() {
      pointTicking = false;
      if (!pointLayout.classList.contains("is-sticky-active")) return;
      const viewportCenter = window.innerHeight * 0.48;
      let closestIdx = 0;
      let closestDist = Infinity;
      pointItems.forEach(function (item, idx) {
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.top + rect.height * 0.5;
        const dist = Math.abs(itemCenter - viewportCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      setActivePoint(closestIdx);
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!pointTicking && pointLayout.classList.contains("is-sticky-active")) {
          pointTicking = true;
          window.requestAnimationFrame(updateActivePointByScroll);
        }
      },
      { passive: true }
    );

    window.addEventListener("resize", syncStickyMode);
    syncStickyMode();
  }

  // ===== 6. GALLERY LIGHTBOX POPUP (Open, Prev/Next, ESC, Backdrop, Touch Swipe) =====
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxBackdrop = document.getElementById("lightbox-backdrop");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const galleryTriggers = Array.from(document.querySelectorAll(".gallery-trigger"));

  if (lightbox && lightboxImg && galleryTriggers.length > 0) {
    const galleryItems = galleryTriggers.map(function (btn) {
      const img = btn.querySelector("img");
      return {
        src: img ? img.getAttribute("src") : "",
        alt: img ? img.getAttribute("alt") : ""
      };
    });

    let currentIndex = 0;
    let lastTrigger = null;
    let touchStartX = 0;

    function renderLightbox(index) {
      currentIndex = (index + galleryItems.length) % galleryItems.length;
      const item = galleryItems[currentIndex];
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
      if (lightboxCounter) {
        lightboxCounter.textContent = "0" + (currentIndex + 1) + " / 0" + galleryItems.length;
      }
    }

    function openLightbox(index, triggerEl) {
      lastTrigger = triggerEl || null;
      renderLightbox(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-menu-open");
      if (lightboxClose) {
        lightboxClose.focus();
      }
    }

    function closeLightbox() {
      if (!lightbox.classList.contains("is-open")) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-menu-open");
      if (lastTrigger) {
        lastTrigger.focus();
      }
    }

    galleryTriggers.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        openLightbox(idx, btn);
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    if (lightboxBackdrop) {
      lightboxBackdrop.addEventListener("click", closeLightbox);
    }

    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", function () {
        renderLightbox(currentIndex - 1);
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener("click", function () {
        renderLightbox(currentIndex + 1);
      });
    }

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        renderLightbox(currentIndex - 1);
      } else if (e.key === "ArrowRight") {
        renderLightbox(currentIndex + 1);
      }
    });

    lightbox.addEventListener(
      "touchstart",
      function (e) {
        if (e.touches && e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
        }
      },
      { passive: true }
    );

    lightbox.addEventListener(
      "touchend",
      function (e) {
        if (!e.changedTouches || e.changedTouches.length !== 1) return;
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 48) {
          if (deltaX > 0) {
            renderLightbox(currentIndex - 1);
          } else {
            renderLightbox(currentIndex + 1);
          }
        }
      },
      { passive: true }
    );
  }
})();
