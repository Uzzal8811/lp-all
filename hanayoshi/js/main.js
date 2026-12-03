/**
 * 有限会社花儀生花店 Landing Page Interactions
 * - Hamburger Menu Fixer (Open/Close, ESC, Scroll Lock, Resize Reset, Focus)
 * - iPhone Safari Smooth Native Scroll-Snap Gallery Controls
 * - Q&A Accordion
 * - Back to Top Button
 * - Subtle IntersectionObserver Scroll Reveal
 * - Copy Protection (Text selection, Copy/Cut, Drag — Inspect/DevTools allowed)
 */
(function () {
  "use strict";

  /* --------------------------------------------------------------------------
     1. Text Copy Protection (Right-Click / Inspect Allowed)
     -------------------------------------------------------------------------- */
  function initCopyProtection() {
    document.addEventListener("copy", function (e) {
      e.preventDefault();
    });
    document.addEventListener("cut", function (e) {
      e.preventDefault();
    });
    document.addEventListener("selectstart", function (e) {
      e.preventDefault();
    });
    document.addEventListener("dragstart", function (e) {
      e.preventDefault();
    });
    document.addEventListener("keydown", function (e) {
      var key = (e.key || "").toLowerCase();
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && (key === "c" || key === "x" || key === "a")) {
        e.preventDefault();
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. Hamburger Menu Fixer (SP Drawer)
     -------------------------------------------------------------------------- */
  function initMobileDrawer() {
    var hamburgerBtn = document.getElementById("hamburger-btn");
    var drawer = document.getElementById("sp-drawer");
    var closeBtn = document.getElementById("sp-drawer-close");
    if (!hamburgerBtn || !drawer || !closeBtn) return;

    var drawerLinks = drawer.querySelectorAll("[data-drawer-link]");
    var savedScrollY = 0;
    var isOpen = false;

    function lockScroll() {
      savedScrollY = window.scrollY || window.pageYOffset || 0;
      document.body.classList.add("is-drawer-open");
      document.body.style.position = "fixed";
      document.body.style.top = "-" + savedScrollY + "px";
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";
    }

    function unlockScroll(restorePosition) {
      document.body.classList.remove("is-drawer-open");
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";
      if (restorePosition) {
        window.scrollTo(0, savedScrollY);
      }
    }

    function openDrawer() {
      if (isOpen) return;
      isOpen = true;
      lockScroll();
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      hamburgerBtn.setAttribute("aria-expanded", "true");
      hamburgerBtn.setAttribute("aria-label", "メニューを閉じる");
      drawer.scrollTop = 0;
      window.setTimeout(function () {
        closeBtn.focus();
      }, 60);
    }

    function closeDrawer(options) {
      if (!isOpen) return;
      var opts = options || {};
      var shouldRestoreScroll = opts.restoreScroll !== false;
      var shouldReturnFocus = opts.returnFocus !== false;

      isOpen = false;
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      hamburgerBtn.setAttribute("aria-expanded", "false");
      hamburgerBtn.setAttribute("aria-label", "メニューを開く");
      unlockScroll(shouldRestoreScroll);

      if (shouldReturnFocus) {
        hamburgerBtn.focus();
      }
    }

    hamburgerBtn.addEventListener("click", function () {
      if (isOpen) {
        closeDrawer({ restoreScroll: true, returnFocus: true });
      } else {
        openDrawer();
      }
    });

    closeBtn.addEventListener("click", function () {
      closeDrawer({ restoreScroll: true, returnFocus: true });
    });

    for (var i = 0; i < drawerLinks.length; i++) {
      drawerLinks[i].addEventListener("click", function (e) {
        var href = this.getAttribute("href");
        if (href && href.charAt(0) === "#") {
          e.preventDefault();
          var targetEl = document.querySelector(href);
          closeDrawer({ restoreScroll: true, returnFocus: false });
          if (targetEl) {
            window.requestAnimationFrame(function () {
              targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            });
          }
        } else {
          closeDrawer({ restoreScroll: true, returnFocus: false });
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen) {
        closeDrawer({ restoreScroll: true, returnFocus: true });
      }
    });

    // Reset SP menu state and scroll lock cleanly when resizing to PC width
    var desktopMQ = window.matchMedia("(min-width: 961px)");
    function handleResizeToPC(e) {
      if (e.matches && isOpen) {
        closeDrawer({ restoreScroll: true, returnFocus: false });
      }
    }
    if (desktopMQ.addEventListener) {
      desktopMQ.addEventListener("change", handleResizeToPC);
    } else if (desktopMQ.addListener) {
      desktopMQ.addListener(handleResizeToPC);
    }
  }

  /* --------------------------------------------------------------------------
     3. Voice Auto-Slider (3-Up Infinite Loop on PC, 1-Up on SP, Touch Swipe)
     -------------------------------------------------------------------------- */
  function initVoiceSlider() {
    var viewport = document.getElementById("voice-track");
    var rail = document.getElementById("voice-rail");
    var dotsWrap = document.getElementById("voice-dots");
    if (!viewport || !rail) return;

    var origSlides = Array.prototype.slice.call(rail.querySelectorAll(".voice-slide"));
    var total = origSlides.length;
    if (total < 2) return;

    // Append cloned set for seamless continuous infinite sliding (keeps 3 cards visible on PC)
    for (var c = 0; c < total; c++) {
      var clone = origSlides[c].cloneNode(true);
      clone.classList.remove("is-active");
      clone.setAttribute("aria-hidden", "true");
      rail.appendChild(clone);
    }

    var allSlides = rail.querySelectorAll(".voice-slide");
    var dots = [];
    var current = 0;
    var autoTimer = null;
    var isPaused = false;
    var intervalMs = 3600;

    if (dotsWrap) {
      dotsWrap.innerHTML = "";
      for (var i = 0; i < total; i++) {
        (function (index) {
          var dot = document.createElement("button");
          dot.type = "button";
          dot.className = "gallery-dot" + (index === 0 ? " is-active" : "");
          dot.setAttribute("aria-label", (index + 1) + "件目のお客様の声へ");
          dot.addEventListener("click", function () {
            goToSlide(index, true);
            restartAuto();
          });
          dotsWrap.appendChild(dot);
          dots.push(dot);
        })(i);
      }
    }

    function getStepPx() {
      if (allSlides.length >= 2) {
        return Math.max(1, allSlides[1].offsetLeft - allSlides[0].offsetLeft);
      }
      return Math.max(1, allSlides[0].offsetWidth);
    }

    function updateActiveUI(logicalIdx) {
      var mod = ((logicalIdx % total) + total) % total;
      for (var s = 0; s < allSlides.length; s++) {
        allSlides[s].classList.toggle("is-active", (s % total) === mod);
      }
      for (var d = 0; d < dots.length; d++) {
        dots[d].classList.toggle("is-active", d === mod);
      }
    }

    function applyTransform(index, animate) {
      var shift = Math.round(index * getStepPx());
      if (!animate) {
        rail.style.transition = "none";
      } else {
        rail.style.transition = "";
      }
      rail.style.webkitTransform = "translate3d(-" + shift + "px, 0, 0)";
      rail.style.transform = "translate3d(-" + shift + "px, 0, 0)";
      if (!animate) {
        void rail.offsetWidth;
        rail.style.transition = "";
      }
    }

    function goToSlide(nextIndex, animate) {
      if (nextIndex < 0) {
        current = total;
        applyTransform(current, false);
        current = total - 1;
        applyTransform(current, true);
        updateActiveUI(current);
        return;
      }
      current = nextIndex;
      applyTransform(current, animate !== false);
      updateActiveUI(current);
    }

    rail.addEventListener("transitionend", function (e) {
      if (e.propertyName !== "transform") return;
      if (current >= total) {
        current = current % total;
        applyTransform(current, false);
      }
    });

    function restartAuto() {
      window.clearInterval(autoTimer);
      autoTimer = window.setInterval(function () {
        if (!isPaused && !document.hidden) {
          if (current >= total) {
            current = current % total;
            applyTransform(current, false);
          }
          goToSlide(current + 1, true);
        }
      }, intervalMs);
    }

    viewport.addEventListener("mouseenter", function () { isPaused = true; }, { passive: true });
    viewport.addEventListener("mouseleave", function () { isPaused = false; }, { passive: true });
    viewport.addEventListener("focusin", function () { isPaused = true; });
    viewport.addEventListener("focusout", function () { isPaused = false; });

    var startX = 0;
    var startY = 0;
    viewport.addEventListener("touchstart", function (e) {
      if (!e.touches || !e.touches.length) return;
      isPaused = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });

    viewport.addEventListener("touchend", function (e) {
      if (e.changedTouches && e.changedTouches.length) {
        var dx = e.changedTouches[0].clientX - startX;
        var dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
          goToSlide(dx < 0 ? current + 1 : current - 1, true);
          restartAuto();
        }
      }
      window.setTimeout(function () { isPaused = false; }, 2200);
    }, { passive: true });

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        applyTransform(current % total, false);
      }, 150);
    }, { passive: true });

    applyTransform(0, false);
    updateActiveUI(0);
    restartAuto();
  }

  function initGallery() {
    initVoiceSlider();
  }

  /* --------------------------------------------------------------------------
     3b. Gallery Image Lightbox Popup (All Gallery Images + Close / Prev / Next)
     -------------------------------------------------------------------------- */
  function initGalleryLightbox() {
    var modal = document.getElementById("gallery-lightbox");
    var imgEl = document.getElementById("lightbox-img");
    var titleEl = document.getElementById("lightbox-title");
    var counterEl = document.getElementById("lightbox-counter");
    var closeBtn = document.getElementById("lightbox-close");
    var prevBtn = document.getElementById("lightbox-prev");
    var nextBtn = document.getElementById("lightbox-next");
    var pieces = document.querySelectorAll("#gallery-track .gallery-piece");
    if (!modal || !imgEl || !pieces.length) return;

    var items = [];
    var current = 0;
    var isOpen = false;
    var lastTrigger = null;

    for (var i = 0; i < pieces.length; i++) {
      var piece = pieces[i];
      var pic = piece.querySelector("img");
      var cap = piece.querySelector("figcaption");
      if (!pic) continue;
      var idx = items.length;
      items.push({
        src: pic.getAttribute("src") || "",
        alt: pic.getAttribute("alt") || "",
        caption: cap ? cap.textContent.trim() : (pic.getAttribute("alt") || "")
      });
      piece.setAttribute("tabindex", "0");
      piece.setAttribute("role", "button");
      piece.setAttribute("aria-label", (cap ? cap.textContent.trim() : "商品写真") + "を拡大表示");
      (function (index, trigger) {
        trigger.addEventListener("click", function () {
          openLightbox(index, trigger);
        });
        trigger.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox(index, trigger);
          }
        });
      })(idx, piece);
    }

    var captionEl = modal.querySelector(".lightbox-caption");
    var switchTimer = 0;

    function preloadAdjacent(index) {
      var prevIdx = (index - 1 + items.length) % items.length;
      var nextIdx = (index + 1) % items.length;
      [prevIdx, nextIdx].forEach(function (i) {
        if (items[i] && items[i].src) {
          var pre = new Image();
          pre.src = items[i].src;
        }
      });
    }

    function applySlideContent(item) {
      imgEl.src = item.src;
      imgEl.alt = item.alt;
      if (titleEl) titleEl.textContent = item.caption;
      if (counterEl) {
        var num = (current + 1 < 10 ? "0" : "") + (current + 1);
        var tot = (items.length < 10 ? "0" : "") + items.length;
        counterEl.textContent = num + " / " + tot;
      }
      preloadAdjacent(current);
    }

    function renderSlide(index, animate) {
      var nextIndex = (index + items.length) % items.length;
      var item = items[nextIndex];
      var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      current = nextIndex;

      if (!animate || reduceMotion) {
        if (switchTimer) {
          window.clearTimeout(switchTimer);
          switchTimer = 0;
        }
        imgEl.classList.remove("is-switching");
        if (captionEl) captionEl.classList.remove("is-switching");
        applySlideContent(item);
        return;
      }

      if (switchTimer) window.clearTimeout(switchTimer);
      imgEl.classList.add("is-switching");
      if (captionEl) captionEl.classList.add("is-switching");

      switchTimer = window.setTimeout(function () {
        applySlideContent(item);
        var reveal = function () {
          window.requestAnimationFrame(function () {
            imgEl.classList.remove("is-switching");
            if (captionEl) captionEl.classList.remove("is-switching");
          });
        };
        if (imgEl.complete && imgEl.naturalWidth > 0) {
          reveal();
        } else {
          imgEl.onload = reveal;
          imgEl.onerror = reveal;
        }
      }, 150);
    }

    function openLightbox(index, trigger) {
      lastTrigger = trigger || null;
      renderSlide(index, false);
      isOpen = true;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.documentElement.style.overflow = "hidden";
      if (closeBtn) {
        window.setTimeout(function () { closeBtn.focus(); }, 60);
      }
    }

    function closeLightbox() {
      if (!isOpen) return;
      isOpen = false;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.documentElement.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    var closers = modal.querySelectorAll("[data-lightbox-close]");
    for (var c = 0; c < closers.length; c++) {
      closers[c].addEventListener("click", closeLightbox);
    }
    if (prevBtn) prevBtn.addEventListener("click", function () { renderSlide(current - 1, true); });
    if (nextBtn) nextBtn.addEventListener("click", function () { renderSlide(current + 1, true); });

    document.addEventListener("keydown", function (e) {
      if (!isOpen) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") renderSlide(current - 1, true);
      else if (e.key === "ArrowRight") renderSlide(current + 1, true);
    });

    var startX = 0;
    modal.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches.length) startX = e.touches[0].clientX;
    }, { passive: true });
    modal.addEventListener("touchend", function (e) {
      if (!isOpen || !e.changedTouches || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) {
        renderSlide(dx < 0 ? current + 1 : current - 1, true);
      }
    }, { passive: true });
  }

  /* --------------------------------------------------------------------------
     4. Q&A Accordion
     -------------------------------------------------------------------------- */
  function initQA() {
    var buttons = document.querySelectorAll(".qa-question");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var item = this.closest(".qa-item");
        if (!item) return;
        var expanded = this.getAttribute("aria-expanded") === "true";
        this.setAttribute("aria-expanded", expanded ? "false" : "true");
        item.classList.toggle("is-open", !expanded);
      });
    }
  }

  /* --------------------------------------------------------------------------
     5. Back to Top Button
     -------------------------------------------------------------------------- */
  function initBackToTop() {
    var btn = document.getElementById("back-to-top");
    if (!btn) return;

    var ticking = false;
    function updateVisibility() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (y > 360) {
        btn.classList.add("is-visible");
      } else {
        btn.classList.remove("is-visible");
      }
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateVisibility);
        }
      },
      { passive: true }
    );

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    updateVisibility();
  }

  /* --------------------------------------------------------------------------
     6. Varied Directional & Alternating Line-by-Line Text Animations
     -------------------------------------------------------------------------- */
  function prepareLineAnimations() {
    var lineTargets = document.querySelectorAll("[data-anim-lines]");
    for (var i = 0; i < lineTargets.length; i++) {
      var el = lineTargets[i];
      var mode = el.getAttribute("data-anim-lines") || "alt";
      var baseDelay = parseInt(el.getAttribute("data-anim-delay") || "0", 10) || 0;
      var startRight = mode === "alt-rev";

      // Split strictly on plain <br> (preserving <br class="sp-only"> and all inner HTML untouched)
      var rawHtml = el.innerHTML;
      var parts = rawHtml.split(/<br\s*\/?>/i);
      if (!parts.length) continue;

      var rebuilt = "";
      var lineIdx = 0;
      for (var j = 0; j < parts.length; j++) {
        var trimmed = parts[j].trim();
        if (!trimmed) continue;
        var isRight = startRight ? (lineIdx % 2 === 0) : (lineIdx % 2 === 1);
        var dirClass = isRight ? "anim-line-right" : "anim-line-left";
        var delayMs = baseDelay + lineIdx * 85;
        rebuilt += '<span class="anim-line-chunk ' + dirClass + '" style="transition-delay:' + delayMs + 'ms">' + trimmed + "</span>";
        lineIdx++;
      }
      if (rebuilt) {
        el.innerHTML = rebuilt;
      }
    }
  }

  function initReveal() {
    prepareLineAnimations();

    var targets = document.querySelectorAll(".reveal, [data-anim], [data-anim-lines]");
    if (!targets.length) return;

    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      for (var i = 0; i < targets.length; i++) {
        targets[i].classList.add("is-shown");
      }
      return;
    }

    for (var d = 0; d < targets.length; d++) {
      var delayAttr = targets[d].getAttribute("data-anim-delay");
      if (delayAttr && !targets[d].hasAttribute("data-anim-lines")) {
        targets[d].style.transitionDelay = parseInt(delayAttr, 10) + "ms";
      }
    }

    document.documentElement.classList.add("js-reveal-ready");

    var observer = new IntersectionObserver(
      function (entries) {
        for (var j = 0; j < entries.length; j++) {
          if (entries[j].isIntersecting) {
            entries[j].target.classList.add("is-shown");
            observer.unobserve(entries[j].target);
          }
        }
      },
      { rootMargin: "0px 0px -24px 0px", threshold: 0.04 }
    );

    var initialVisible = [];
    for (var k = 0; k < targets.length; k++) {
      var rect = targets[k].getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        initialVisible.push(targets[k]);
      } else {
        observer.observe(targets[k]);
      }
    }

    if (initialVisible.length) {
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          for (var m = 0; m < initialVisible.length; m++) {
            initialVisible[m].classList.add("is-shown");
          }
        });
      });
    }

    function revealInViewport() {
      var vh = window.innerHeight || 800;
      for (var n = 0; n < targets.length; n++) {
        if (targets[n].classList.contains("is-shown")) continue;
        var r = targets[n].getBoundingClientRect();
        if (r.top < vh + 40 && r.bottom > -40) {
          targets[n].classList.add("is-shown");
          observer.unobserve(targets[n]);
        }
      }
    }

    window.addEventListener("hashchange", function () {
      window.setTimeout(revealInViewport, 80);
    });
    window.addEventListener("scroll", revealInViewport, { passive: true });
  }

  /* --------------------------------------------------------------------------
     7. Subtle Hero Parallax (GPU translate3d, Passive RAF, Reduced-Motion Safe)
     -------------------------------------------------------------------------- */
  function initHeroParallax() {
    var hero = document.getElementById("hero");
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    var heroLayers = hero ? hero.querySelectorAll("[data-hero-parallax]") : [];
    var bgLayers = document.querySelectorAll("[data-bg-parallax]");
    var galleryLayers = document.querySelectorAll("[data-gallery-parallax]");
    if (!heroLayers.length && !bgLayers.length && !galleryLayers.length) return;

    var heroHeight = hero ? (hero.offsetHeight || 800) : 800;
    var finePointer = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)").matches : true;
    var ticking = false;

    function syncGalleryParallaxState() {
      var enable = finePointer && window.innerWidth > 768;
      for (var k = 0; k < galleryLayers.length; k++) {
        var media = galleryLayers[k];
        var pic = media.querySelector("img");
        if (enable) {
          media.classList.add("is-parallax");
        } else {
          media.classList.remove("is-parallax");
          if (pic) pic.style.setProperty("--gal-py", "0px");
        }
      }
    }

    syncGalleryParallaxState();

    function updateParallax() {
      var y = window.scrollY || window.pageYOffset || 0;
      var vh = window.innerHeight || 800;

      if (heroLayers.length && y <= heroHeight + 120) {
        var clampedY = Math.max(0, y);
        for (var i = 0; i < heroLayers.length; i++) {
          var el = heroLayers[i];
          var speed = parseFloat(el.getAttribute("data-hero-parallax") || "0");
          var offset = Math.round(clampedY * speed * 10) / 10;
          if (el.classList.contains("fv-arch-slides")) {
            el.style.transform = "scale(1.04) translate3d(0, " + offset + "px, 0)";
          } else {
            el.style.transform = "translate3d(0, " + offset + "px, 0)";
          }
        }
      }

      if (bgLayers.length) {
        for (var j = 0; j < bgLayers.length; j++) {
          var bgEl = bgLayers[j];
          var parent = bgEl.parentElement;
          if (!parent) continue;
          var rect = parent.getBoundingClientRect();
          if (rect.bottom < -120 || rect.top > vh + 120) continue;
          var sp = parseFloat(bgEl.getAttribute("data-bg-parallax") || "0");
          var rel = (rect.top - vh * 0.5) * sp;
          var clamped = Math.max(-24, Math.min(24, Math.round(rel * 10) / 10));
          bgEl.style.setProperty("--bg-py", clamped + "px");
        }
      }

      if (galleryLayers.length && finePointer && window.innerWidth > 768) {
        for (var g = 0; g < galleryLayers.length; g++) {
          var gMedia = galleryLayers[g];
          var gRect = gMedia.getBoundingClientRect();
          if (gRect.bottom < -100 || gRect.top > vh + 100) continue;
          var gPic = gMedia.querySelector("img");
          if (!gPic) continue;
          var gSpeed = parseFloat(gMedia.getAttribute("data-gallery-parallax") || "0");
          var centerDelta = (gRect.top + gRect.height * 0.5) - vh * 0.5;
          var gOffset = Math.max(-8, Math.min(8, Math.round(centerDelta * gSpeed * 10) / 10));
          gPic.style.setProperty("--gal-py", gOffset + "px");
        }
      }

      ticking = false;
    }

    updateParallax();

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "resize",
      function () {
        heroHeight = hero ? (hero.offsetHeight || 800) : 800;
        finePointer = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)").matches : true;
        syncGalleryParallaxState();
        updateParallax();
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------------------------
     8. Hero Arch Luxury Crossfade Slider (Auto, Dots & Touch Swipe)
     -------------------------------------------------------------------------- */
  function initHeroSlider() {
    var frame = document.getElementById("fv-arch-frame");
    var container = document.getElementById("fv-slider");
    if (!frame || !container) return;

    var slides = container.querySelectorAll(".fv-arch-slide");
    var dots = frame.querySelectorAll(".fv-slider-dot");
    if (slides.length < 2) return;

    var current = 0;
    var timer = null;
    var isPaused = false;
    var intervalMs = 4800;
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function goTo(index) {
      var next = (index + slides.length) % slides.length;
      if (next === current) return;

      slides[current].classList.remove("is-active");
      slides[current].setAttribute("aria-hidden", "true");
      if (dots[current]) {
        dots[current].classList.remove("is-active");
        dots[current].setAttribute("aria-selected", "false");
      }

      current = next;
      slides[current].classList.add("is-active");
      slides[current].setAttribute("aria-hidden", "false");
      if (dots[current]) {
        dots[current].classList.add("is-active");
        dots[current].setAttribute("aria-selected", "true");
      }
    }

    function startAuto() {
      if (reduceMotion) return;
      window.clearInterval(timer);
      timer = window.setInterval(function () {
        if (!isPaused && !document.hidden) {
          goTo(current + 1);
        }
      }, intervalMs);
    }

    for (var i = 0; i < dots.length; i++) {
      (function (idx) {
        dots[idx].addEventListener("click", function () {
          goTo(idx);
          startAuto();
        });
      })(i);
    }

    frame.addEventListener("mouseenter", function () { isPaused = true; }, { passive: true });
    frame.addEventListener("mouseleave", function () { isPaused = false; }, { passive: true });

    var touchStartX = 0;
    var touchStartY = 0;
    frame.addEventListener("touchstart", function (e) {
      if (!e.touches || !e.touches.length) return;
      isPaused = true;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    frame.addEventListener("touchend", function (e) {
      if (e.changedTouches && e.changedTouches.length) {
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
          goTo(dx < 0 ? current + 1 : current - 1);
          startAuto();
        }
      }
      window.setTimeout(function () { isPaused = false; }, 2200);
    }, { passive: true });

    startAuto();
  }

  /* --------------------------------------------------------------------------
     Boot
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initCopyProtection();
    initMobileDrawer();
    initGallery();
    initGalleryLightbox();
    initQA();
    initBackToTop();
    initReveal();
    initHeroParallax();
    initHeroSlider();
  });
})();
