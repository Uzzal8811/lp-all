/* まちの保健室 とこわか LP — main.js (vanilla, no dependencies) */
(function () {
  'use strict';

  var doc = document.documentElement;
  var body = document.body;
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var pcMQ = window.matchMedia('(min-width: 1180px)');
  window.__twReady = true;

  /* ---------- intro ---------- */
  function onLoaded() { requestAnimationFrame(function () { doc.classList.add('is-loaded'); }); }
  if (document.readyState === 'complete') onLoaded();
  else window.addEventListener('load', onLoaded, { once: true });
  // フォント/画像が遅い場合でも1.2秒で開始
  setTimeout(onLoaded, 1200);

  /* ---------- header state / float-dock / sp-cta ---------- */
  var header = document.getElementById('header');
  var floatDock = document.getElementById('floatDock');
  var spCta = document.getElementById('spCta');
  var ticking = false;
  function onScroll() {
    var y = window.pageYOffset || doc.scrollTop;
    header.classList.toggle('is-scrolled', y > 20);
    if (floatDock) floatDock.classList.toggle('is-show', y > 360);
    spCta.classList.toggle('is-show', y > 360);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- SP menu ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var menu = document.getElementById('spMenu');
  var menuClose = document.getElementById('menuClose');
  var scrollY = 0;
  var isOpen = false;

  function lockScroll() {
    scrollY = window.pageYOffset;
    body.style.top = -scrollY + 'px';
    body.classList.add('is-locked');
  }
  function unlockScroll() {
    if (!body.classList.contains('is-locked')) return;
    body.classList.remove('is-locked');
    body.style.top = '';
    var html = doc;
    var prev = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, scrollY);
    html.style.scrollBehavior = prev;
  }
  function openMenu() {
    if (isOpen) return;
    isOpen = true;
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'メニューを閉じる');
    lockScroll();
    setTimeout(function () { menuClose.focus(); }, 60);
  }
  function closeMenu(restoreFocus) {
    if (!isOpen) return;
    isOpen = false;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'メニューを開く');
    unlockScroll();
    if (restoreFocus) menuBtn.focus();
  }
  menuBtn.addEventListener('click', function () { isOpen ? closeMenu(true) : openMenu(); });
  menuClose.addEventListener('click', function () { closeMenu(true); });
  menu.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) === '#') {
      e.preventDefault();
      closeMenu(false);
      var t = document.querySelector(href);
      if (t) requestAnimationFrame(function () { t.scrollIntoView({ behavior: reduceMQ.matches ? 'auto' : 'smooth' }); });
    } else {
      closeMenu(false);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (!isOpen) return;
    if (e.key === 'Escape' || e.key === 'Esc') { closeMenu(true); return; }
    if (e.key === 'Tab') { // focus trap
      var f = menu.querySelectorAll('a[href], button');
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  function onBreakpoint() { if (pcMQ.matches) closeMenu(false); }
  if (pcMQ.addEventListener) pcMQ.addEventListener('change', onBreakpoint); else pcMQ.addListener(onBreakpoint);

  /* ---------- hero slideshow ---------- */
  var slides = document.querySelectorAll('.hero__img');
  var dots = document.querySelectorAll('.hero__dots li');
  var cur = 0;
  if (slides.length > 1 && !reduceMQ.matches) {
    setInterval(function () {
      if (document.hidden) return;
      slides[cur].classList.remove('is-active'); dots[cur] && dots[cur].classList.remove('is-active');
      cur = (cur + 1) % slides.length;
      slides[cur].classList.add('is-active'); dots[cur] && dots[cur].classList.add('is-active');
    }, 6500);
  }

  /* ---------- scroll reveal ---------- */
  var targets = document.querySelectorAll('[data-anim]');
  Array.prototype.forEach.call(document.querySelectorAll('[data-anim="stagger"]'), function (g) {
    var items = g.querySelector('.rail__track') ? g.querySelector('.rail__track').children : g.children;
    Array.prototype.forEach.call(items, function (el, i) { el.style.setProperty('--i', Math.min(i, 6)); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-anim="lines"]'), function (g) {
    Array.prototype.forEach.call(g.querySelectorAll('.ln > span'), function (el, i) { el.style.setProperty('--i', i); });
  });
  if ('IntersectionObserver' in window && !reduceMQ.matches) {
    // clip-path で完全に隠れた要素は交差判定されないため、親要素を監視する
    var proxyMap = new Map();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        (proxyMap.get(en.target) || [en.target]).forEach(function (t) { t.classList.add('is-inview'); });
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(targets, function (el) {
      var a = el.getAttribute('data-anim');
      if (a.indexOf('clip') === 0) {
        var p = el.parentElement;
        if (!proxyMap.has(p)) { proxyMap.set(p, []); io.observe(p); }
        proxyMap.get(p).push(el);
      } else {
        io.observe(el);
      }
    });
  } else {
    Array.prototype.forEach.call(targets, function (el) { el.classList.add('is-inview'); });
  }
  // 安全策: ページ末尾へ一気にジャンプした場合などに取り残された要素を表示
  window.addEventListener('scroll', function sweep() {
    if ((window.innerHeight + window.pageYOffset) >= doc.scrollHeight - 4) {
      Array.prototype.forEach.call(targets, function (el) { el.classList.add('is-inview'); });
      window.removeEventListener('scroll', sweep);
    }
  }, { passive: true });

  /* ---------- parallax (PC/tablet only, light) ---------- */
  var px = document.querySelectorAll('[data-parallax]');
  var wideMQ = window.matchMedia('(min-width: 768px)');
  var pxTick = false;
  function parallax() {
    pxTick = false;
    if (reduceMQ.matches || !wideMQ.matches) {
      Array.prototype.forEach.call(px, function (el) { el.style.transform = ''; });
      return;
    }
    var vh = window.innerHeight;
    Array.prototype.forEach.call(px, function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var k = parseFloat(el.getAttribute('data-parallax')) || 0.05;
      var d = (r.top + r.height / 2 - vh / 2) * -k;
      el.style.transform = 'translate3d(0,' + d.toFixed(1) + 'px,0)';
    });
  }
  if (px.length) {
    window.addEventListener('scroll', function () { if (!pxTick) { pxTick = true; requestAnimationFrame(parallax); } }, { passive: true });
    window.addEventListener('resize', parallax);
    parallax();
  }

  /* ---------- therapy rail ---------- */
  var rail = document.getElementById('therapyRail');
  if (rail) {
    var prev = document.querySelector('[data-rail-prev]');
    var next = document.querySelector('[data-rail-next]');
    var bar = document.getElementById('railBar');
    var step = function () {
      var c = rail.querySelector('.tcard');
      var gap = parseFloat(getComputedStyle(rail.querySelector('.rail__track')).columnGap) || 20;
      return c ? c.getBoundingClientRect().width + gap : 300;
    };
    var update = function () {
      var max = rail.scrollWidth - rail.clientWidth;
      var p = max > 0 ? rail.scrollLeft / max : 0;
      var ratio = max > 0 ? rail.clientWidth / rail.scrollWidth : 1;
      bar.style.width = (ratio * 100).toFixed(2) + '%';
      bar.style.transform = 'translateX(' + (p * (1 / ratio - 1) * 100).toFixed(2) + '%)';
      prev.disabled = rail.scrollLeft <= 2;
      next.disabled = rail.scrollLeft >= max - 2;
    };
    var go = function (dir) { rail.scrollBy({ left: dir * step(), behavior: reduceMQ.matches ? 'auto' : 'smooth' }); };
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    rail.addEventListener('keydown', function (e) {
      if (e.target !== rail) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    var railTick = false;
    rail.addEventListener('scroll', function () { if (!railTick) { railTick = true; requestAnimationFrame(function () { railTick = false; update(); }); } }, { passive: true });
    window.addEventListener('resize', update);
    update();

    // マウスのみドラッグスクロール（タッチはネイティブスクロールを使用）
    var down = false, moved = false, startX = 0, startL = 0;
    rail.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startL = rail.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) { moved = true; rail.classList.add('is-dragging'); }
      if (moved) { rail.scrollLeft = startL - dx; e.preventDefault(); }
    });
    var end = function () {
      if (!down) return;
      down = false;
      if (moved) {
        rail.classList.remove('is-dragging');
        // ドラッグ終了位置から最寄りのカードへスナップ
        var s = step();
        rail.scrollTo({ left: Math.round(rail.scrollLeft / s) * s, behavior: 'smooth' });
      }
    };
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    rail.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
    rail.addEventListener('dragstart', function (e) { e.preventDefault(); });
  }

  /* ---------- gallery lightbox modal ---------- */
  var gmodal = document.getElementById('galleryModal');
  var gbtns = document.querySelectorAll('.gcard__btn');
  if (gmodal && gbtns.length) {
    var gImg = document.getElementById('gmodalImg');
    var gCap = document.getElementById('gmodalCap');
    var gCount = document.getElementById('gmodalCount');
    var gClose = document.getElementById('gmodalClose');
    var gPrev = document.getElementById('gmodalPrev');
    var gNext = document.getElementById('gmodalNext');
    var gOpen = false;
    var gIdx = 0;
    var gTrigger = null;

    var gItems = Array.prototype.map.call(gbtns, function (btn) {
      var img = btn.querySelector('img');
      var cap = btn.querySelector('.gcard__cap');
      return {
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') : '',
        cap: cap ? cap.textContent : ''
      };
    });

    function showGallery(idx) {
      gIdx = (idx + gItems.length) % gItems.length;
      var item = gItems[gIdx];
      gImg.src = item.src;
      gImg.alt = item.alt;
      gCap.textContent = item.cap;
      gCount.textContent = (gIdx + 1) + ' / ' + gItems.length;
    }

    function openGallery(idx, trigger) {
      gTrigger = trigger || null;
      showGallery(idx);
      if (!gOpen) {
        gOpen = true;
        gmodal.classList.add('is-open');
        gmodal.setAttribute('aria-hidden', 'false');
        lockScroll();
        setTimeout(function () { gClose.focus(); }, 40);
      }
    }

    function closeGallery() {
      if (!gOpen) return;
      gOpen = false;
      gmodal.classList.remove('is-open');
      gmodal.setAttribute('aria-hidden', 'true');
      unlockScroll();
      if (gTrigger) gTrigger.focus();
    }

    Array.prototype.forEach.call(gbtns, function (btn, i) {
      btn.addEventListener('click', function () { openGallery(i, btn); });
    });
    gClose.addEventListener('click', closeGallery);
    gPrev.addEventListener('click', function () { showGallery(gIdx - 1); });
    gNext.addEventListener('click', function () { showGallery(gIdx + 1); });
    gmodal.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-gmodal-close')) closeGallery();
    });
    document.addEventListener('keydown', function (e) {
      if (!gOpen) return;
      if (e.key === 'Escape' || e.key === 'Esc') { closeGallery(); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); showGallery(gIdx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); showGallery(gIdx + 1); }
    });
  }

  /* ---------- copy & right-click protection ---------- */
  ['copy', 'cut', 'contextmenu', 'selectstart', 'dragstart'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { e.preventDefault(); });
  });
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && ['c', 'u', 's', 'a', 'x'].indexOf((e.key || '').toLowerCase()) !== -1) {
      e.preventDefault();
    }
  });

  /* ---------- button hover light ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.btn'), function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      b.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    });
  });
})();
