/* =========================================================
   スポーツ＆ブレイン保育園 LP - main.js (vanilla, no dependencies)
========================================================= */
(function () {
  'use strict';

  window.__lpReady = true;
  var doc = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mqMobileMenu = window.matchMedia('(max-width: 1023px)');

  /* ---------- Hero intro ---------- */
  var hero = document.querySelector('.hero');
  function startHero() {
    if (hero) hero.classList.add('is-ready');
  }
  if (reduceMotion) {
    startHero();
  } else {
    setTimeout(startHero, 150);
  }

  /* ---------- Header state / back to top / fixed CTA ---------- */
  var header = document.getElementById('header');
  var toTop = document.getElementById('toTop');
  var fixedCta = document.getElementById('fixedCta');
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || doc.scrollTop;
    var vh = window.innerHeight;
    if (header) header.classList.toggle('is-scrolled', y > 20);
    if (toTop) toTop.classList.toggle('is-show', y > vh * 0.6);
    if (fixedCta) fixedCta.classList.toggle('is-show', y > vh * 0.35);
    updateParallax(y, vh);
    if (typeof revealVisible === 'function') revealVisible();
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });

  /* ---------- Light parallax (desktop only) ---------- */
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var aboutImg = document.querySelector('.parallax-img');
  var messageBg = document.querySelector('.message__bg');
  var mqDesktop = window.matchMedia('(min-width: 768px)');

  function updateParallax(y, vh) {
    if (reduceMotion) return;
    var desktop = mqDesktop.matches;
    parallaxEls.forEach(function (el) {
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
      el.style.transform = desktop ? 'translate3d(0,' + (y * speed).toFixed(1) + 'px,0)' : '';
    });
    [[aboutImg, 40], [messageBg, 60]].forEach(function (pair) {
      var el = pair[0];
      if (!el) return;
      if (!desktop) { el.style.transform = ''; return; }
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1..1
      el.style.transform = 'translate3d(0,' + (p * pair[1]).toFixed(1) + 'px,0)';
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealSelector = '.fade-up, .fade-in, .slide-l, .slide-r, .slide-u, .pop, .voice, .svc, .blob-reveal, .wipe, .feat, .reveal-mask, .message__title';
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(revealSelector));

  function setStagger(list, step) {
    list.forEach(function (el, i) { el.style.transitionDelay = (i * step).toFixed(2) + 's'; });
  }
  setStagger(Array.prototype.slice.call(document.querySelectorAll('.worry__item')), 0.08);
  setStagger(Array.prototype.slice.call(document.querySelectorAll('.voice')), 0.15);
  setStagger(Array.prototype.slice.call(document.querySelectorAll('.about__text .fade-up')), 0.12);
  setStagger(Array.prototype.slice.call(document.querySelectorAll('.message__text > *')), 0.15);

  function revealAll() {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
    runCounters();
  }

  function revealVisible() {
    var vh = window.innerHeight;
    revealEls.forEach(function (el) {
      if (!el.classList.contains('is-in')) {
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.96 && r.bottom > 0) {
          el.classList.add('is-in');
          if (el.classList.contains('feat')) runCounters(el);
        }
      }
    });
  }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          if (entry.target.classList.contains('feat')) runCounters(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0.01 });
    revealEls.forEach(function (el) { io.observe(el); });

    // Safety net: reveal any element currently in or above the viewport on load/hashchange/scroll.
    window.addEventListener('load', function () { setTimeout(revealVisible, 300); setTimeout(revealVisible, 1200); });
    window.addEventListener('hashchange', function () { setTimeout(revealVisible, 300); });
  }

  /* ---------- Number counter (only numbers in original text) ---------- */
  function runCounters(scope) {
    var els = (scope || document).querySelectorAll('.count[data-count]');
    Array.prototype.forEach.call(els, function (el) {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      var target = parseInt(el.getAttribute('data-count'), 10);
      if (reduceMotion || isNaN(target)) { el.textContent = String(target); return; }
      var start = null, dur = 1200;
      el.textContent = '0';
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step); else el.textContent = String(target);
      }
      setTimeout(function () { requestAnimationFrame(step); }, 500);
    });
  }

  /* ---------- Service sticky stage (desktop) ---------- */
  var stageItems = Array.prototype.slice.call(document.querySelectorAll('.stage__item'));
  var stageDots = Array.prototype.slice.call(document.querySelectorAll('.stage__dots li'));
  var svcs = Array.prototype.slice.call(document.querySelectorAll('.svc'));
  function setStage(idx) {
    stageItems.forEach(function (el, i) { el.classList.toggle('is-active', i === idx); });
    stageDots.forEach(function (el, i) { el.classList.toggle('is-active', i === idx); });
    svcs.forEach(function (el, i) { el.classList.toggle('is-current', i === idx); });
  }
  if ('IntersectionObserver' in window && svcs.length) {
    var stageIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setStage(parseInt(entry.target.getAttribute('data-index'), 10) || 0);
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
    svcs.forEach(function (el) { stageIo.observe(el); });
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById('menuToggle');
  var menu = document.getElementById('spMenu');
  var closeBtn = document.getElementById('menuClose');
  var scrollY = 0;
  var isOpen = false;

  function lockScroll() {
    scrollY = window.pageYOffset || doc.scrollTop;
    document.body.style.position = 'fixed';
    document.body.style.top = -scrollY + 'px';
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
  }
  function unlockScroll(restore) {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    if (restore !== false) {
      doc.style.scrollBehavior = 'auto';
      window.scrollTo(0, scrollY);
      doc.style.scrollBehavior = '';
    }
  }

  function openMenu() {
    if (isOpen || !menu) return;
    isOpen = true;
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    menu.removeAttribute('inert');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'メニューを閉じる');
    lockScroll();
    setTimeout(function () { if (isOpen && closeBtn) closeBtn.focus({ preventScroll: true }); }, 50);
  }
  function closeMenu(opts) {
    if (!isOpen || !menu) return;
    opts = opts || {};
    isOpen = false;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    menu.setAttribute('inert', '');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'メニューを開く');
    unlockScroll(opts.restore);
    if (opts.focusToggle) toggle.focus({ preventScroll: true });
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () { isOpen ? closeMenu({ focusToggle: true }) : openMenu(); });
    if (closeBtn) closeBtn.addEventListener('click', function () { closeMenu({ focusToggle: true }); });

    // Close after tapping a link: restore position first, then navigate to the anchor.
    Array.prototype.forEach.call(menu.querySelectorAll('a'), function (a) {
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href') || '';
        if (href.charAt(0) === '#') {
          var target = document.querySelector(href);
          e.preventDefault();
          closeMenu();
          if (target) {
            requestAnimationFrame(function () {
              target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
              if (history.replaceState) history.replaceState(null, '', href);
            });
          }
        } else {
          closeMenu();
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (!isOpen) return;
      if (e.key === 'Escape' || e.key === 'Esc') { closeMenu({ focusToggle: true }); return; }
      if (e.key === 'Tab') {
        // focus trap within the menu
        var focusables = menu.querySelectorAll('a[href], button:not([disabled])');
        if (!focusables.length) return;
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    var onMqChange = function (e) { if (!e.matches) closeMenu({ restore: true }); };
    if (mqMobileMenu.addEventListener) mqMobileMenu.addEventListener('change', onMqChange);
    else if (mqMobileMenu.addListener) mqMobileMenu.addListener(onMqChange);
  }

  /* ---------- Gallery Lightbox Popup ---------- */
  var ribbon = document.querySelector('.ribbon');
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCount = document.getElementById('lbCount');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var galleryItems = [
    { src: 'images/gallery01.jpg', alt: '園での活動の様子 1' },
    { src: 'images/gallery02.jpg', alt: '園での活動の様子 2' },
    { src: 'images/gallery03.jpg', alt: '園での活動の様子 3' },
    { src: 'images/gallery04.jpg', alt: '園での活動の様子 4' },
    { src: 'images/gallery05.jpg', alt: '園での活動の様子 5' },
    { src: 'images/gallery06.jpg', alt: '園での活動の様子 6' }
  ];
  var lbOpen = false;
  var lbIdx = 0;
  var lbTrigger = null;

  function showLbItem(idx) {
    lbIdx = (idx + galleryItems.length) % galleryItems.length;
    var item = galleryItems[lbIdx];
    if (lbImg) { lbImg.src = item.src; lbImg.alt = item.alt; }
    if (lbCount) lbCount.textContent = (lbIdx + 1) + ' / ' + galleryItems.length;
  }

  function openLightbox(idx, trigger) {
    if (!lb || lbOpen) return;
    lbOpen = true;
    lbTrigger = trigger || null;
    showLbItem(idx);
    if (ribbon) ribbon.classList.add('is-paused');
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    lb.removeAttribute('inert');
    lockScroll();
    setTimeout(function () { if (lbOpen && lbClose) lbClose.focus({ preventScroll: true }); }, 50);
  }

  function closeLightbox() {
    if (!lb || !lbOpen) return;
    lbOpen = false;
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    lb.setAttribute('inert', '');
    if (ribbon) ribbon.classList.remove('is-paused');
    unlockScroll(true);
    if (lbTrigger && lbTrigger.focus) lbTrigger.focus({ preventScroll: true });
  }

  if (lb) {
    Array.prototype.forEach.call(document.querySelectorAll('.ribbon__btn[data-gallery]'), function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-gallery'), 10) || 0;
        openLightbox(idx, btn);
      });
    });
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { showLbItem(lbIdx - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { showLbItem(lbIdx + 1); });
    Array.prototype.forEach.call(lb.querySelectorAll('[data-lb-close]'), function (el) {
      el.addEventListener('click', closeLightbox);
    });
    document.addEventListener('keydown', function (e) {
      if (!lbOpen) return;
      if (e.key === 'Escape' || e.key === 'Esc') { closeLightbox(); }
      else if (e.key === 'ArrowLeft') { showLbItem(lbIdx - 1); }
      else if (e.key === 'ArrowRight') { showLbItem(lbIdx + 1); }
    });
  }

  /* ---------- Back to top ---------- */
  if (toTop) {
    toTop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    });
  }

  window.addEventListener('resize', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });

  onScroll();
})();
