/* =========================================================
   Ramil — Nail Salon LP / main.js (vanilla, no dependencies)
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mqMobile = window.matchMedia('(max-width: 1023px)');

  /* ---------- Hero intro & soft cross-fade slideshow ---------- */
  var hero = document.querySelector('.hero');
  var heroSlides = Array.prototype.slice.call(document.querySelectorAll('.hero__img'));
  var heroSlideIdx = 0;
  var heroTimer = null;
  var heroCleanTimer = null;
  var heroInView = true;

  function startHeroFade() {
    if (reduceMotion || heroSlides.length < 2 || heroTimer || !heroInView) return;
    heroTimer = setInterval(function () {
      var prev = heroSlideIdx;
      heroSlideIdx = (heroSlideIdx + 1) % heroSlides.length;
      if (heroCleanTimer) { clearTimeout(heroCleanTimer); heroCleanTimer = null; }
      heroSlides.forEach(function (s) { s.classList.remove('is-leaving'); });
      heroSlides[prev].classList.remove('is-active');
      heroSlides[prev].classList.add('is-leaving');
      // force clean start opacity/scale on incoming slide before soft fade-in on top
      void heroSlides[heroSlideIdx].offsetWidth;
      heroSlides[heroSlideIdx].classList.add('is-active');
      heroCleanTimer = setTimeout(function () {
        heroSlides[prev].classList.remove('is-leaving');
      }, 2700);
    }, 5600);
  }
  function stopHeroFade() {
    if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
  }

  function startHero() {
    if (!hero || hero.classList.contains('is-ready')) return;
    hero.classList.add('is-ready');
    setTimeout(runCounters, reduceMotion ? 0 : 1150);
    setTimeout(startHeroFade, 1600);
  }
  var heroImg = heroSlides[0];
  if (heroImg && !heroImg.complete) {
    heroImg.addEventListener('load', function () { requestAnimationFrame(startHero); }, { once: true });
    heroImg.addEventListener('error', startHero, { once: true });
    setTimeout(startHero, 1200); // safety: never keep hero hidden
  } else {
    requestAnimationFrame(startHero);
  }
  if (hero && heroSlides.length > 1 && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      heroInView = entries[0].isIntersecting;
      if (heroInView) startHeroFade(); else stopHeroFade();
    }, { threshold: 0.05 }).observe(hero);
  }

  /* ---------- Number counters (values from original content only) ---------- */
  function runCounters() {
    var els = document.querySelectorAll('.js-count');
    if (reduceMotion) return;
    els.forEach(function (el) {
      var to = parseInt(el.getAttribute('data-to'), 10);
      if (!to || to < 5) return; // e.g. "1" stays static
      var dur = 1600, start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(to * eased));
        if (p < 1) requestAnimationFrame(step); else el.textContent = String(to);
      }
      el.textContent = '0';
      requestAnimationFrame(step);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var animEls = Array.prototype.slice.call(document.querySelectorAll('[data-anim]'));
  function revealAll() { animEls.forEach(function (el) { el.classList.add('is-in'); }); }

  function revealVisible() {
    var vh = window.innerHeight || root.clientHeight;
    var trigger = vh * (mqMobile.matches ? 0.96 : 0.92);
    animEls.forEach(function (el) {
      if (el.classList.contains('is-in')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top <= trigger && rect.bottom >= 0) {
        el.classList.add('is-in');
      } else if (rect.bottom < 0) {
        // already scrolled past (e.g. direct anchor jump)
        el.classList.add('is-in');
      }
    });
  }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealAll();
  } else {
    // stagger siblings sharing the same parent
    animEls.forEach(function (el) {
      var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.hasAttribute('data-anim'); });
      var idx = sibs.indexOf(el);
      if (idx > 0) el.style.transitionDelay = Math.min(idx * 0.1, 0.5) + 's';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: mqMobile.matches ? '0px 0px -4% 0px' : '0px 0px -8% 0px', threshold: 0 });
    animEls.forEach(function (el) { io.observe(el); });
    window.addEventListener('load', function () { setTimeout(revealVisible, 250); });
    window.addEventListener('resize', revealVisible, { passive: true });
  }

  /* ---------- Header / fixed CTA / to-top on scroll ---------- */
  var header = document.getElementById('header');
  var spCta = document.getElementById('spCta');
  var toTop = document.getElementById('toTop');
  var ticking = false;

  /* parallax targets */
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var drift = document.querySelector('[data-drift]');

  function onScroll() {
    var y = window.pageYOffset || root.scrollTop;
    var vh = window.innerHeight;
    header.classList.toggle('is-scrolled', y > 40);
    var showFixed = y > vh * 0.6;
    if (spCta) spCta.classList.toggle('is-show', showFixed);
    if (toTop) toTop.classList.toggle('is-show', showFixed);

    if (!reduceMotion) {
      revealVisible();
      parallaxEls.forEach(function (el) {
        var r = el.parentNode.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0.08;
        var offset = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = 'translate3d(0,' + offset.toFixed(1) + 'px,0)';
      });
      if (drift) {
        var dr = drift.parentNode.getBoundingClientRect();
        if (dr.bottom > 0 && dr.top < vh) {
          drift.style.transform = 'translate3d(' + ((dr.top - vh / 2) * 0.15).toFixed(1) + 'px,0,0)';
        }
      }
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      var logo = document.querySelector('.header__logo');
      if (logo) logo.focus({ preventScroll: true });
    });
  }

  /* ---------- Hamburger drawer ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var drawer = document.getElementById('drawer');
  var drawerClose = document.getElementById('drawerClose');
  var lastFocus = null;
  var scrollY = 0;

  function lockScroll() {
    scrollY = window.pageYOffset;
    body.classList.add('is-locked');
    body.style.position = 'fixed';
    body.style.top = -scrollY + 'px';
    body.style.left = '0';
    body.style.right = '0';
  }
  function unlockScroll() {
    body.classList.remove('is-locked');
    body.style.position = '';
    body.style.top = '';
    body.style.left = '';
    body.style.right = '';
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, scrollY);
    root.style.scrollBehavior = '';
  }
  function isOpen() { return drawer.classList.contains('is-open'); }

  function openMenu() {
    if (isOpen()) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    drawer.removeAttribute('inert');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'メニューを閉じる');
    lockScroll();
    setTimeout(function () { drawerClose.focus(); }, 50);
  }
  function closeMenu(opts) {
    if (!isOpen()) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'メニューを開く');
    unlockScroll();
    if (!(opts && opts.noFocus) && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () { isOpen() ? closeMenu() : openMenu(); });
    drawerClose.addEventListener('click', function () { closeMenu(); });

    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href');
        if (href && href.charAt(0) === '#') {
          e.preventDefault();
          closeMenu({ noFocus: true });
          var target = document.querySelector(href);
          if (target) {
            requestAnimationFrame(function () {
              target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
            });
          }
        } else {
          closeMenu({ noFocus: true });
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape' || e.key === 'Esc') { closeMenu(); return; }
      if (e.key === 'Tab') { // focus trap
        var f = drawer.querySelectorAll('a[href], button:not([disabled])');
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // leaving mobile layout: reset menu state & scroll lock
    var onMqChange = function (e) { if (!e.matches) closeMenu({ noFocus: true }); };
    if (mqMobile.addEventListener) mqMobile.addEventListener('change', onMqChange);
    else if (mqMobile.addListener) mqMobile.addListener(onMqChange);
  }

  /* ---------- Gallery showcase carousel + lightbox ---------- */
  var stage = document.getElementById('galleryStage');
  var cards = Array.prototype.slice.call(document.querySelectorAll('#galleryCards .gcard'));
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('#galleryThumbs .gthumb'));
  var curEl = document.getElementById('galleryCur');
  var gPrev = document.getElementById('galleryPrev');
  var gNext = document.getElementById('galleryNext');

  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightboxImg');
  var lbClose = document.getElementById('lightboxClose');
  var lbPrev = document.getElementById('lightboxPrev');
  var lbNext = document.getElementById('lightboxNext');

  if (stage && cards.length) {
    var total = cards.length;
    var active = 0;
    var timer = null;
    var inView = true;
    var lbOpen = false;
    var lbFocus = null;

    function relPos(i) {
      var d = (i - active + total) % total;
      if (d > Math.floor(total / 2)) d -= total;
      return d;
    }

    function renderGallery(instant) {
      cards.forEach(function (card, i) {
        var oldPos = card.hasAttribute('data-pos') ? parseInt(card.getAttribute('data-pos'), 10) : null;
        var pos = relPos(i);
        var wrapped = !instant && oldPos !== null && Math.abs(pos - oldPos) > 2;
        if (wrapped) {
          card.classList.add('is-jump');
          card.setAttribute('data-pos', String(pos));
          void card.offsetWidth;
          card.classList.remove('is-jump');
        } else {
          card.setAttribute('data-pos', String(pos));
        }
        var isNow = pos === 0;
        card.classList.toggle('is-active', isNow);
        if (isNow && oldPos !== 0) {
          var imgEl = card.querySelector('.gcard__frame img');
          if (imgEl) {
            imgEl.style.animation = 'none';
            void imgEl.offsetWidth;
            imgEl.style.animation = '';
          }
        }
      });
      thumbs.forEach(function (t, i) {
        var on = i === active;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (curEl) curEl.textContent = '0' + (active + 1);
      if (lbOpen && lbImg) {
        var img = cards[active].querySelector('img');
        if (img) { lbImg.src = img.src; lbImg.alt = img.alt; }
      }
    }

    function go(idx) {
      active = (idx + total) % total;
      renderGallery(false);
    }

    function startAuto() {
      if (reduceMotion || timer || !inView || lbOpen) return;
      timer = setInterval(function () { go(active + 1); }, 3200);
    }
    function stopAuto() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    renderGallery(true);
    startAuto();

    if (gPrev) gPrev.addEventListener('click', function () { stopAuto(); go(active - 1); startAuto(); });
    if (gNext) gNext.addEventListener('click', function () { stopAuto(); go(active + 1); startAuto(); });
    thumbs.forEach(function (t) {
      t.addEventListener('click', function () {
        stopAuto();
        go(parseInt(t.getAttribute('data-go'), 10) || 0);
        startAuto();
      });
    });

    function openLb() {
      if (!lb || lbOpen) return;
      lbOpen = true;
      stopAuto();
      lbFocus = document.activeElement;
      var img = cards[active].querySelector('img');
      if (img && lbImg) { lbImg.src = img.src; lbImg.alt = img.alt; }
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      lb.removeAttribute('inert');
      lockScroll();
      setTimeout(function () { if (lbClose) lbClose.focus(); }, 40);
    }
    function closeLb() {
      if (!lb || !lbOpen) return;
      lbOpen = false;
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      lb.setAttribute('inert', '');
      unlockScroll();
      if (lbFocus && lbFocus.focus) lbFocus.focus({ preventScroll: true });
      startAuto();
    }

    cards.forEach(function (card, i) {
      var btn = card.querySelector('.gcard__btn');
      if (!btn) return;
      btn.addEventListener('click', function () {
        if (stage.dataset.dragged === '1') return;
        if (i === active) openLb();
        else { stopAuto(); go(i); startAuto(); }
      });
    });

    if (lbClose) lbClose.addEventListener('click', closeLb);
    if (lbPrev) lbPrev.addEventListener('click', function () { go(active - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { go(active + 1); });
    if (lb) {
      lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    }
    document.addEventListener('keydown', function (e) {
      if (lbOpen) {
        if (e.key === 'Escape' || e.key === 'Esc') closeLb();
        else if (e.key === 'ArrowLeft') go(active - 1);
        else if (e.key === 'ArrowRight') go(active + 1);
      } else if (document.activeElement === stage) {
        if (e.key === 'ArrowLeft') { stopAuto(); go(active - 1); startAuto(); }
        else if (e.key === 'ArrowRight') { stopAuto(); go(active + 1); startAuto(); }
      }
    });

    // swipe / drag (does not block vertical scroll)
    var gDown = false, gx = 0, gy = 0, gSwiped = false;
    stage.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      gDown = true; gSwiped = false; gx = e.clientX; gy = e.clientY;
      stage.dataset.dragged = '0';
      stopAuto();
    });
    stage.addEventListener('pointermove', function (e) {
      if (!gDown || gSwiped) return;
      var dx = e.clientX - gx, dy = e.clientY - gy;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        gSwiped = true;
        stage.dataset.dragged = '1';
        go(active + (dx < 0 ? 1 : -1));
      }
    });
    var endDrag = function () {
      if (!gDown) return;
      gDown = false;
      setTimeout(function () { stage.dataset.dragged = '0'; }, 80);
      startAuto();
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    stage.addEventListener('mouseenter', stopAuto);
    stage.addEventListener('mouseleave', startAuto);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) startAuto(); else stopAuto();
      }, { threshold: 0.1 }).observe(stage);
    }
  }

  /* ---------- ABOUT: 5-Scene Cinematic Scroll Transformation ---------- */
  var aboutTrack = document.getElementById('aboutTrack');
  var aboutStage = document.getElementById('aboutStage');
  if (aboutTrack && aboutStage) {
    var aboutIntro = document.getElementById('aboutIntro');
    var aboutIntroTitle = document.getElementById('about-title');
    var aboutGalleryCopy = document.getElementById('aboutGalleryCopy');
    var aboutStory = document.getElementById('aboutStory');
    var aboutFinale = document.getElementById('aboutFinale');
    var aboutWm = document.getElementById('aboutWm');
    var aboutAura = aboutStage.querySelector('.about-stage__aura');
    var aboutCanvas = aboutStage.querySelector('.about-stage__canvas');
    var aboutHudNum = document.getElementById('aboutHudNum');
    var aboutHudFill = document.getElementById('aboutHudFill');
    var aboutPhotos = Array.prototype.slice.call(aboutStage.querySelectorAll('.aphoto'));
    var aboutStoryLines = Array.prototype.slice.call(aboutStage.querySelectorAll('[data-story-line]'));
    var aboutPhotoImgs = aboutPhotos.map(function (el) { return el.querySelector('img'); });
    var aboutPhotoRing = aboutPhotos[0] ? aboutPhotos[0].querySelector('.aphoto__ring') : null;

    var clamp01 = function (v) { return v < 0 ? 0 : (v > 1 ? 1 : v); };
    var seg = function (p, a, b) { return clamp01((p - a) / (b - a)); };
    var ease = function (t) { return t * t * (3 - 2 * t); };
    var lerp = function (a, b, t) { return a + (b - a) * t; };

    /* Photo keyframe specs (ratios of canvas width/height from center):
       [0] Intro -> [1] Asymmetric Gallery (Scene 3) -> [2] Story Edge Frame (Scene 4) -> [3] Final Halo (Scene 5) */
    var photoSpecs = [
      {
        start:   { x:  0.00, y:  0.02, s: 1.06, r:  0.0, o: 1 },
        gallery: { x: -0.31, y: -0.15, s: 0.60, r: -1.0, o: 1 },
        story:   { x: -0.43, y: -0.23, s: 0.50, r: -1.4, o: 0.28 },
        finale:  { x: -0.41, y: -0.22, s: 0.54, r: -1.2, o: 0.52 },
        enter:   [0.00, 0.01]
      },
      {
        start:   { x:  0.46, y: -0.46, s: 0.72, r:  2.4, o: 0 },
        gallery: { x: -0.12, y: -0.21, s: 0.53, r:  0.9, o: 1 },
        story:   { x:  0.42, y: -0.25, s: 0.48, r:  1.4, o: 0.26 },
        finale:  { x:  0.41, y: -0.22, s: 0.54, r:  1.2, o: 0.52 },
        enter:   [0.19, 0.35]
      },
      {
        start:   { x: -0.50, y:  0.48, s: 0.72, r: -2.4, o: 0 },
        gallery: { x: -0.30, y:  0.23, s: 0.53, r:  0.7, o: 1 },
        story:   { x: -0.43, y:  0.24, s: 0.48, r:  1.2, o: 0.26 },
        finale:  { x: -0.40, y:  0.23, s: 0.52, r:  1.0, o: 0.48 },
        enter:   [0.23, 0.39]
      },
      {
        start:   { x:  0.54, y:  0.05, s: 0.76, r:  2.0, o: 0 },
        gallery: { x:  0.06, y: -0.02, s: 0.58, r: -0.8, o: 1 },
        story:   { x:  0.44, y:  0.02, s: 0.46, r: -1.2, o: 0.22 },
        finale:  { x:  0.48, y:  0.02, s: 0.40, r: -1.5, o: 0.00 },
        enter:   [0.27, 0.42]
      },
      {
        start:   { x:  0.40, y:  0.52, s: 0.72, r: -2.0, o: 0 },
        gallery: { x: -0.11, y:  0.23, s: 0.54, r: -1.0, o: 1 },
        story:   { x:  0.40, y:  0.27, s: 0.48, r: -1.4, o: 0.26 },
        finale:  { x:  0.40, y:  0.23, s: 0.52, r: -1.0, o: 0.48 },
        enter:   [0.30, 0.45]
      }
    ];

    var targetP = 0;
    var curP = 0;
    var rafId = null;

    function resetAboutInline() {
      aboutPhotos.forEach(function (el, idx) {
        el.style.transform = '';
        el.style.opacity = '';
        if (aboutPhotoImgs[idx]) aboutPhotoImgs[idx].style.transform = '';
      });
      if (aboutPhotoRing) { aboutPhotoRing.style.opacity = ''; aboutPhotoRing.style.transform = ''; }
      [aboutIntro, aboutIntroTitle, aboutGalleryCopy, aboutStory, aboutFinale, aboutWm, aboutAura].forEach(function (el) {
        if (!el) return;
        el.style.transform = '';
        el.style.opacity = '';
      });
      aboutStoryLines.forEach(function (el) { el.style.transform = ''; el.style.opacity = ''; });
      if (aboutFinale) aboutFinale.classList.add('is-interactive');
    }

    function computeRawP() {
      var rect = aboutTrack.getBoundingClientRect();
      var span = aboutTrack.offsetHeight - window.innerHeight;
      if (span <= 0) return 0;
      return clamp01(-rect.top / span);
    }

    function applyAboutScene(p) {
      var cw = aboutCanvas ? aboutCanvas.clientWidth : window.innerWidth;
      var ch = aboutStage.clientHeight || window.innerHeight;

      // Subtle atmospheric aura & giant background typography watermark
      if (aboutAura) {
        aboutAura.style.transform = 'translate3d(' + ((p - 0.5) * -40).toFixed(1) + 'px,' + ((p - 0.5) * 28).toFixed(1) + 'px,0)';
      }
      if (aboutWm) {
        var wmDriftX = lerp(8, -10, p);
        var wmStoryBoost = ease(seg(p, 0.60, 0.72)) * (1 - ease(seg(p, 0.84, 0.94)));
        aboutWm.style.transform = 'translate3d(calc(-50% + ' + wmDriftX.toFixed(2) + '%), -50%, 0)';
        aboutWm.style.opacity = (0.55 + wmStoryBoost * 0.95).toFixed(3);
      }

      // SCENE 1: Intro typography (visible 0 -> 0.16, exits 0.16 -> 0.25)
      var introExit = ease(seg(p, 0.15, 0.25));
      var introScale = lerp(1.00, 1.06, ease(seg(p, 0.00, 0.18)));
      if (aboutIntro) {
        aboutIntro.style.opacity = (1 - introExit).toFixed(3);
        aboutIntro.style.transform = 'translate3d(0,' + (-introExit * 44).toFixed(1) + 'px,0)';
      }
      if (aboutIntroTitle) {
        aboutIntroTitle.style.transform = 'translate3d(-50%, -50%, 0) scale(' + (introScale + introExit * 0.08).toFixed(3) + ')';
      }

      // SCENE 2 -> 3 -> 4 -> 5: 5 Original Nail Art Photographs
      var t2 = ease(seg(p, 0.18, 0.44)); // transform & assemble into asymmetric gallery
      var t4 = ease(seg(p, 0.62, 0.73)); // part outward for About Story
      var t5 = ease(seg(p, 0.83, 0.94)); // gather into Final Halo
      var galFloat = Math.sin(seg(p, 0.44, 0.64) * Math.PI); // gentle float while in gallery

      aboutPhotos.forEach(function (el, idx) {
        var sp = photoSpecs[idx];
        var x, y, s, r, o;
        if (idx === 0) {
          var introS = lerp(sp.start.s, 1.00, ease(seg(p, 0.00, 0.16)));
          x = lerp(sp.start.x, sp.gallery.x, t2);
          y = lerp(sp.start.y, sp.gallery.y, t2);
          s = lerp(introS, sp.gallery.s, t2);
          r = lerp(sp.start.r, sp.gallery.r, t2);
          o = 1;
          if (aboutPhotoRing) {
            aboutPhotoRing.style.opacity = (1 - t2 * 0.65).toFixed(3);
          }
        } else {
          var tIn = ease(seg(p, sp.enter[0], sp.enter[1]));
          x = lerp(sp.start.x, sp.gallery.x, tIn);
          y = lerp(sp.start.y, sp.gallery.y, tIn);
          s = lerp(sp.start.s, sp.gallery.s, tIn);
          r = lerp(sp.start.r, sp.gallery.r, tIn);
          o = clamp01(tIn * 1.45);
        }

        // subtle depth float in Scene 3
        y += galFloat * (idx % 2 === 0 ? -0.012 : 0.012);

        // Transition into Scene 4 (Story edge framing)
        if (t4 > 0) {
          x = lerp(x, sp.story.x, t4);
          y = lerp(y, sp.story.y, t4);
          s = lerp(s, sp.story.s, t4);
          r = lerp(r, sp.story.r, t4);
          o = lerp(o, sp.story.o, t4);
        }

        // Transition into Scene 5 (Final Experience Halo)
        if (t5 > 0) {
          x = lerp(x, sp.finale.x, t5);
          y = lerp(y, sp.finale.y, t5);
          s = lerp(s, sp.finale.s, t5);
          r = lerp(r, sp.finale.r, t5);
          o = lerp(o, sp.finale.o, t5);
        }

        el.style.transform =
          'translate3d(calc(-50% + ' + (x * cw).toFixed(1) + 'px), calc(-50% + ' + (y * ch).toFixed(1) + 'px), 0) scale(' + s.toFixed(3) + ') rotate(' + r.toFixed(2) + 'deg)';
        el.style.opacity = o.toFixed(3);

        if (aboutPhotoImgs[idx]) {
          var imgZoom = idx === 0
            ? lerp(1.08, 1.00, ease(seg(p, 0.00, 0.28)))
            : lerp(1.08, 1.00, ease(seg(p, sp.enter[0], sp.enter[1] + 0.08)));
          aboutPhotoImgs[idx].style.transform = 'scale(' + imgZoom.toFixed(3) + ')';
        }
      });

      // SCENE 3: Gallery Editorial Japanese Copy (enters 0.43 -> 0.52, exits 0.61 -> 0.67)
      if (aboutGalleryCopy) {
        var gIn = ease(seg(p, 0.43, 0.52));
        var gOut = ease(seg(p, 0.61, 0.67));
        var gOp = gIn * (1 - gOut);
        var gY = lerp(34, 0, gIn) - gOut * 28;
        aboutGalleryCopy.style.opacity = gOp.toFixed(3);
        aboutGalleryCopy.style.transform = 'translate3d(0, calc(-50% + ' + gY.toFixed(1) + 'px), 0)';
      }

      // SCENE 4: ABOUT Story Staggered Text (enters 0.64 -> 0.75, exits 0.82 -> 0.87)
      if (aboutStory) {
        var sIn = ease(seg(p, 0.63, 0.69));
        var sOut = ease(seg(p, 0.82, 0.87));
        aboutStory.style.opacity = (sIn * (1 - sOut)).toFixed(3);
        aboutStoryLines.forEach(function (line, i) {
          var lIn = ease(seg(p, 0.64 + i * 0.032, 0.69 + i * 0.032));
          line.style.opacity = lIn.toFixed(3);
          line.style.transform = 'translate3d(0,' + ((1 - lIn) * 24 - sOut * 20).toFixed(1) + 'px,0)';
        });
      }

      // SCENE 5: Final Experience & Reservation CTA (enters 0.85 -> 0.94)
      if (aboutFinale) {
        var fIn = ease(seg(p, 0.85, 0.94));
        aboutFinale.style.opacity = fIn.toFixed(3);
        aboutFinale.style.transform = 'translate3d(0,' + ((1 - fIn) * 32).toFixed(1) + 'px,0)';
        aboutFinale.classList.toggle('is-interactive', fIn > 0.55);
      }

      // Progress HUD (01 -> 05)
      if (aboutHudFill) aboutHudFill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (aboutHudNum) {
        var sceneNo = p < 0.20 ? '01' : (p < 0.44 ? '02' : (p < 0.64 ? '03' : (p < 0.84 ? '04' : '05')));
        if (aboutHudNum.textContent !== sceneNo) aboutHudNum.textContent = sceneNo;
      }
    }

    function tickAbout() {
      if (mqMobile.matches || reduceMotion) {
        rafId = null;
        return;
      }
      var diff = targetP - curP;
      if (Math.abs(diff) < 0.0006) {
        curP = targetP;
        applyAboutScene(curP);
        rafId = null;
        return;
      }
      curP += diff * 0.16;
      applyAboutScene(curP);
      rafId = requestAnimationFrame(tickAbout);
    }

    function syncAbout(instant) {
      if (mqMobile.matches || reduceMotion) {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        resetAboutInline();
        return;
      }
      targetP = computeRawP();
      if (instant) {
        curP = targetP;
        applyAboutScene(curP);
      } else if (!rafId) {
        rafId = requestAnimationFrame(tickAbout);
      }
    }

    window.addEventListener('scroll', function () { syncAbout(false); }, { passive: true });
    window.addEventListener('resize', function () { syncAbout(true); }, { passive: true });
    if (mqMobile.addEventListener) mqMobile.addEventListener('change', function () { syncAbout(true); });
    else if (mqMobile.addListener) mqMobile.addListener(function () { syncAbout(true); });
    syncAbout(true);
  }

  /* ---------- MENU: 6-Scene Full-Screen Scroll Transformation ---------- */
  var menuTrack = document.getElementById('menuTrack');
  var menuStage = document.getElementById('menuStage');
  var menuScenes = Array.prototype.slice.call(document.querySelectorAll('#menuStage .mscene'));
  var menuHudNum = document.getElementById('menuHudNum');
  var menuHudFill = document.getElementById('menuHudFill');
  var menuHudDots = Array.prototype.slice.call(document.querySelectorAll('#menuHudDots .menu-hud__dot'));

  if (menuTrack && menuStage && menuScenes.length === 6) {
    var mClamp = function (v) { return v < 0 ? 0 : (v > 1 ? 1 : v); };
    var mLerp = function (a, b, t) { return a + (b - a) * t; };
    var mSeg = function (p, a, b) { return mClamp((p - a) / (b - a)); };
    var mEase = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

    // Transition windows [enterStart, enterEnd, exitStart, exitEnd, wipeType]
    var sceneSpecs = [
      { inA: 0.00, inB: 0.00, outA: 0.12, outB: 0.21, wipe: 'base',   exitX:   0, exitY: -28 },
      { inA: 0.12, inB: 0.21, outA: 0.30, outB: 0.39, wipe: 'up',     exitX: -24, exitY:   0 },
      { inA: 0.30, inB: 0.39, outA: 0.48, outB: 0.57, wipe: 'left',   exitX:   0, exitY:  24 },
      { inA: 0.48, inB: 0.57, outA: 0.66, outB: 0.75, wipe: 'down',   exitX:  24, exitY:   0 },
      { inA: 0.66, inB: 0.75, outA: 0.83, outB: 0.92, wipe: 'right',  exitX:   0, exitY: -20 },
      { inA: 0.83, inB: 0.92, outA: 1.00, outB: 1.00, wipe: 'portal', exitX:   0, exitY:   0 }
    ];
    var jumpPoints = [0.02, 0.25, 0.43, 0.61, 0.79, 0.96];

    var sceneParts = menuScenes.map(function (el) {
      return {
        el: el,
        bg: el.querySelector('.mscene__bg'),
        wm: el.querySelector('.mscene__wm'),
        items: Array.prototype.slice.call(el.querySelectorAll('[data-mitem]'))
      };
    });

    var mTargetP = 0;
    var mCurP = 0;
    var mRafId = null;

    function resetMenuInline() {
      sceneParts.forEach(function (part) {
        part.el.style.clipPath = '';
        part.el.style.webkitClipPath = '';
        part.el.style.opacity = '';
        part.el.style.transform = '';
        part.el.style.visibility = '';
        part.el.classList.add('is-interactive');
        if (part.bg) part.bg.style.transform = '';
        if (part.wm) part.wm.style.transform = '';
        part.items.forEach(function (it) {
          it.style.opacity = '';
          it.style.transform = '';
        });
      });
      if (menuHudFill) menuHudFill.style.transform = '';
    }

    function computeMenuP() {
      var rect = menuTrack.getBoundingClientRect();
      var span = menuTrack.offsetHeight - window.innerHeight;
      if (span <= 0) return 0;
      return mClamp(-rect.top / span);
    }

    function applyMenuScenes(p) {
      // Active scene index (0..5)
      var activeIdx = 0;
      if (p >= 0.875) activeIdx = 5;
      else if (p >= 0.705) activeIdx = 4;
      else if (p >= 0.525) activeIdx = 3;
      else if (p >= 0.345) activeIdx = 2;
      else if (p >= 0.165) activeIdx = 1;

      sceneParts.forEach(function (part, idx) {
        var sp = sceneSpecs[idx];
        var tIn = idx === 0 ? 1 : mEase(mSeg(p, sp.inA, sp.inB));
        var tOut = idx === 5 ? 0 : mEase(mSeg(p, sp.outA, sp.outB));

        // Whole-viewport clip-path reveal per scene
        var clip = 'inset(0% 0% 0% 0%)';
        var sceneOp = 1;
        if (sp.wipe === 'up') {
          clip = 'inset(' + ((1 - tIn) * 100).toFixed(2) + '% 0% 0% 0%)';
        } else if (sp.wipe === 'left') {
          clip = 'inset(0% 0% 0% ' + ((1 - tIn) * 100).toFixed(2) + '%)';
        } else if (sp.wipe === 'down') {
          clip = 'inset(0% 0% ' + ((1 - tIn) * 100).toFixed(2) + '% 0%)';
        } else if (sp.wipe === 'right') {
          clip = 'inset(0% ' + ((1 - tIn) * 100).toFixed(2) + '% 0% 0%)';
        } else if (sp.wipe === 'portal') {
          var v = ((1 - tIn) * 16).toFixed(2);
          var h = ((1 - tIn) * 20).toFixed(2);
          var rTop = Math.round((1 - tIn) * 260);
          var rBot = Math.round((1 - tIn) * 20);
          clip = 'inset(' + v + '% ' + h + '% ' + v + '% ' + h + '% round ' + rTop + 'px ' + rTop + 'px ' + rBot + 'px ' + rBot + 'px)';
          sceneOp = mClamp(tIn * 2.2);
        }

        // Exit recede transform & visibility culling for GPU efficiency
        var visible = (idx === 0 || tIn > 0.002) && tOut < 0.998;
        part.el.style.visibility = visible ? 'visible' : 'hidden';
        part.el.classList.toggle('is-interactive', idx === activeIdx);

        if (!visible) return;

        var scaleOut = mLerp(1, 0.935, tOut);
        var txOut = (sp.exitX * tOut).toFixed(1);
        var tyOut = (sp.exitY * tOut).toFixed(1);
        var opOut = mLerp(1, 0.34, tOut);

        part.el.style.clipPath = clip;
        part.el.style.webkitClipPath = clip;
        part.el.style.opacity = (sceneOp * opOut).toFixed(3);
        part.el.style.transform = 'translate3d(' + txOut + 'px,' + tyOut + 'px,0) scale(' + scaleOut.toFixed(4) + ')';

        // Whole-viewport background zoom & parallax
        if (part.bg) {
          var bgScale = idx === 0
            ? mLerp(1.00, 1.07, tOut)
            : mLerp(1.10, 1.00, tIn) + tOut * 0.05;
          var bgY = idx === 0
            ? (tOut * -18)
            : mLerp(24, 0, tIn) - tOut * 16;
          part.bg.style.transform = 'translate3d(0,' + bgY.toFixed(1) + 'px,0) scale(' + bgScale.toFixed(4) + ')';
        }

        // Oversized watermark horizontal drift
        if (part.wm) {
          var localMid = idx === 0 ? 0.06 : (sp.inB + (idx === 5 ? 0.04 : 0.06));
          var wmShift = mClamp((p - localMid + 0.14) / 0.28);
          var wmX = mLerp(idx % 2 === 0 ? 7 : -7, idx % 2 === 0 ? -7 : 7, wmShift);
          part.wm.style.transform = 'translate3d(calc(-50% + ' + wmX.toFixed(2) + '%), -50%, 0)';
        }

        // Staggered item entrance synchronized with scene reveal
        var total = part.items.length;
        part.items.forEach(function (item, i) {
          if (idx === 0) {
            item.style.opacity = (1 - tOut * 0.6).toFixed(3);
            item.style.transform = 'translate3d(0,' + (-tOut * 14).toFixed(1) + 'px,0)';
            return;
          }
          var stepSpan = total > 1 ? 0.32 / (total - 1) : 0;
          var st = i * stepSpan;
          var itemT = mEase(mClamp((tIn - st) / (1 - st * 0.85)));
          var enterDx = sp.wipe === 'left' ? (1 - itemT) * 28 : (sp.wipe === 'right' ? (1 - itemT) * -28 : 0);
          var enterDy = sp.wipe === 'up' ? (1 - itemT) * 28 : (sp.wipe === 'down' ? (1 - itemT) * -24 : (sp.wipe === 'portal' ? (1 - itemT) * 22 : 0));
          item.style.opacity = itemT.toFixed(3);
          item.style.transform = 'translate3d(' + enterDx.toFixed(1) + 'px,' + enterDy.toFixed(1) + 'px,0)';
        });
      });

      // Scroll Progress HUD
      if (menuHudFill) menuHudFill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (menuHudNum) {
        var label = '0' + (activeIdx + 1);
        if (menuHudNum.textContent !== label) menuHudNum.textContent = label;
      }
      menuHudDots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === activeIdx);
      });
    }

    function tickMenu() {
      if (mqMobile.matches || reduceMotion) {
        mRafId = null;
        return;
      }
      var diff = mTargetP - mCurP;
      if (Math.abs(diff) < 0.0005) {
        mCurP = mTargetP;
        applyMenuScenes(mCurP);
        mRafId = null;
        return;
      }
      mCurP += diff * 0.16;
      applyMenuScenes(mCurP);
      mRafId = requestAnimationFrame(tickMenu);
    }

    function syncMenu(instant) {
      if (mqMobile.matches || reduceMotion) {
        if (mRafId) { cancelAnimationFrame(mRafId); mRafId = null; }
        resetMenuInline();
        return;
      }
      mTargetP = computeMenuP();
      if (instant) {
        mCurP = mTargetP;
        applyMenuScenes(mCurP);
      } else if (!mRafId) {
        mRafId = requestAnimationFrame(tickMenu);
      }
    }

    // HUD progress chapter scroll jump (scrolls window along track so real scroll transition plays)
    menuHudDots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var idx = parseInt(dot.getAttribute('data-jump'), 10);
        if (isNaN(idx) || idx < 0 || idx >= jumpPoints.length) return;
        var trackTop = menuTrack.getBoundingClientRect().top + window.scrollY;
        var span = menuTrack.offsetHeight - window.innerHeight;
        if (span <= 0) return;
        var dest = trackTop + span * jumpPoints[idx];
        window.scrollTo({ top: dest, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    });

    window.addEventListener('scroll', function () { syncMenu(false); }, { passive: true });
    window.addEventListener('resize', function () { syncMenu(true); }, { passive: true });
    if (mqMobile.addEventListener) mqMobile.addEventListener('change', function () { syncMenu(true); });
    else if (mqMobile.addListener) mqMobile.addListener(function () { syncMenu(true); });
    syncMenu(true);

    // Animated featured price reveal (4,000)
    var priceEl = document.getElementById('mfeatPrice');
    if (priceEl && !reduceMotion && 'IntersectionObserver' in window) {
      var priceRan = false;
      var priceIo = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting || priceRan) return;
        priceRan = true;
        priceIo.disconnect();
        var target = parseInt(priceEl.getAttribute('data-price'), 10) || 4000;
        var dur = 1100, start = null;
        function step(ts) {
          if (!start) start = ts;
          var prog = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - prog, 3);
          priceEl.textContent = Math.round(target * eased).toLocaleString('en-US');
          if (prog < 1) requestAnimationFrame(step);
          else priceEl.textContent = target.toLocaleString('en-US');
        }
        requestAnimationFrame(step);
      }, { threshold: 0.25 });
      priceIo.observe(priceEl);
    }
  }

  /* ---------- SERVICE: 3-Scene Cinematic Full-Screen Experience ---------- */
  var serviceTrack = document.getElementById('serviceTrack');
  var serviceStage = document.getElementById('serviceStage');
  var serviceScenes = Array.prototype.slice.call(document.querySelectorAll('#serviceStage .sscene'));
  var srvHudNum = document.getElementById('srvHudNum');
  var srvHudFill = document.getElementById('srvHudFill');
  var srvHudDots = Array.prototype.slice.call(document.querySelectorAll('#srvHudDots .srv-hud__dot'));

  if (serviceTrack && serviceStage && serviceScenes.length === 3) {
    var sClamp = function (v) { return v < 0 ? 0 : (v > 1 ? 1 : v); };
    var sLerp = function (a, b, t) { return a + (b - a) * t; };
    var sSeg = function (p, a, b) { return sClamp((p - a) / (b - a)); };
    var sEase = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

    var srvSpecs = [
      { inA: 0.00, inB: 0.00, outA: 0.25, outB: 0.43, wipe: 'base', exitX: -30, exitY:   0 },
      { inA: 0.25, inB: 0.43, outA: 0.63, outB: 0.81, wipe: 'left', exitX:   0, exitY: -28 },
      { inA: 0.63, inB: 0.81, outA: 1.00, outB: 1.00, wipe: 'up',   exitX:   0, exitY:   0 }
    ];
    var srvJumps = [0.04, 0.52, 0.93];

    var srvParts = serviceScenes.map(function (el) {
      return {
        el: el,
        bg: el.querySelector('.sscene__bg'),
        wm: el.querySelector('.sscene__wm'),
        grid: el.querySelector('.sscene__grid'),
        media: el.querySelector('[data-smedia]'),
        frame: el.querySelector('[data-sframe]'),
        img: el.querySelector('[data-simg]'),
        texts: Array.prototype.slice.call(el.querySelectorAll('[data-stext]'))
      };
    });

    var sTargetP = 0;
    var sCurP = 0;
    var sRafId = null;

    function resetServiceInline() {
      serviceStage.classList.remove('is-dark');
      srvParts.forEach(function (part) {
        part.el.style.clipPath = '';
        part.el.style.webkitClipPath = '';
        part.el.style.opacity = '';
        part.el.style.transform = '';
        part.el.style.visibility = '';
        part.el.classList.add('is-interactive');
        if (part.bg) part.bg.style.transform = '';
        if (part.wm) part.wm.style.transform = '';
        if (part.grid) { part.grid.style.transform = ''; part.grid.style.opacity = ''; }
        if (part.media) part.media.style.transform = '';
        if (part.frame) { part.frame.style.clipPath = ''; part.frame.style.webkitClipPath = ''; }
        if (part.img) part.img.style.transform = '';
        part.texts.forEach(function (t) {
          t.style.opacity = '';
          t.style.transform = '';
        });
      });
      if (srvHudFill) srvHudFill.style.transform = '';
    }

    function computeServiceP() {
      var rect = serviceTrack.getBoundingClientRect();
      var span = serviceTrack.offsetHeight - window.innerHeight;
      if (span <= 0) return 0;
      return sClamp(-rect.top / span);
    }

    function applyServiceScenes(p) {
      var activeIdx = p >= 0.72 ? 2 : (p >= 0.34 ? 1 : 0);
      serviceStage.classList.toggle('is-dark', activeIdx === 1);

      srvParts.forEach(function (part, idx) {
        var sp = srvSpecs[idx];
        var tIn = idx === 0 ? 1 : sEase(sSeg(p, sp.inA, sp.inB));
        var tOut = idx === 2 ? 0 : sEase(sSeg(p, sp.outA, sp.outB));

        // Whole-viewport transition clip-path (stays 100% edge-to-edge full-bleed)
        var clip = 'inset(0% 0% 0% 0%)';
        if (sp.wipe === 'left') {
          clip = 'inset(0% 0% 0% ' + ((1 - tIn) * 100).toFixed(2) + '%)';
        } else if (sp.wipe === 'up') {
          clip = 'inset(' + ((1 - tIn) * 100).toFixed(2) + '% 0% 0% 0%)';
        }

        var visible = (idx === 0 || tIn > 0.002) && tOut < 0.998;
        part.el.style.visibility = visible ? 'visible' : 'hidden';
        part.el.classList.toggle('is-interactive', idx === activeIdx);
        if (!visible) return;

        part.el.style.clipPath = clip;
        part.el.style.webkitClipPath = clip;
        part.el.style.opacity = '1';
        part.el.style.transform = '';

        // Inner editorial spread recedes smoothly while full-bleed scene background holds the edges
        if (part.grid) {
          var scaleOut = sLerp(1, 0.935, tOut);
          var txOut = (sp.exitX * tOut).toFixed(1);
          var tyOut = (sp.exitY * tOut).toFixed(1);
          var opOut = sLerp(1, 0.28, tOut);
          part.grid.style.transform = 'translate3d(' + txOut + 'px,' + tyOut + 'px,0) scale(' + scaleOut.toFixed(4) + ')';
          part.grid.style.opacity = opOut.toFixed(3);
        }

        // Background subtle parallax & scale
        if (part.bg) {
          var bgY = idx === 0
            ? (tOut * -22)
            : sLerp(28, 0, tIn) - tOut * 20;
          var bgS = idx === 0
            ? sLerp(1.00, 1.07, tOut)
            : sLerp(1.09, 1.00, tIn) + tOut * 0.05;
          part.bg.style.transform = 'translate3d(0,' + bgY.toFixed(1) + 'px,0) scale(' + bgS.toFixed(4) + ')';
        }

        // Oversized serif number watermark drift
        if (part.wm) {
          var wmRange = idx === 0 ? sSeg(p, 0.00, 0.38) : (idx === 1 ? sSeg(p, 0.25, 0.78) : sSeg(p, 0.63, 1.00));
          var wmY = sLerp(22, -26, wmRange);
          part.wm.style.transform = 'translate3d(0, calc(-50% + ' + wmY.toFixed(1) + 'px), 0)';
        }

        // Secondary photo frame clip-path reveal + continuous gentle image zoom
        if (part.frame && part.img) {
          if (idx === 0) {
            part.frame.style.clipPath = 'inset(0% 0% 0% 0%)';
            part.frame.style.webkitClipPath = 'inset(0% 0% 0% 0%)';
            var z0 = sLerp(1.08, 1.00, sEase(sSeg(p, 0.00, 0.22))) + tOut * 0.05;
            part.img.style.transform = 'scale(' + z0.toFixed(4) + ')';
            if (part.media) part.media.style.transform = 'translate3d(0,' + (tOut * -16).toFixed(1) + 'px,0)';
          } else if (idx === 1) {
            var imgT1 = sEase(sSeg(p, 0.28, 0.45));
            var fc1 = 'inset(' + ((1 - imgT1) * 52).toFixed(2) + '% 0% 0% 0%)';
            part.frame.style.clipPath = fc1;
            part.frame.style.webkitClipPath = fc1;
            var z1 = sLerp(1.15, 1.00, imgT1) + tOut * 0.05;
            part.img.style.transform = 'scale(' + z1.toFixed(4) + ')';
            if (part.media) part.media.style.transform = 'translate3d(0,' + (sLerp(26, 0, imgT1) - tOut * 14).toFixed(1) + 'px,0)';
          } else {
            var imgT2 = sEase(sSeg(p, 0.66, 0.84));
            var side = ((1 - imgT2) * 26).toFixed(2);
            var fc2 = 'inset(0% ' + side + '% 0% ' + side + '%)';
            part.frame.style.clipPath = fc2;
            part.frame.style.webkitClipPath = fc2;
            var z2 = sLerp(1.15, 1.00, imgT2);
            part.img.style.transform = 'scale(' + z2.toFixed(4) + ')';
            if (part.media) part.media.style.transform = 'translate3d(0,' + sLerp(24, 0, imgT2).toFixed(1) + 'px,0)';
          }
        }

        // Separate staggered typography reveals
        var totalT = part.texts.length;
        part.texts.forEach(function (el, i) {
          if (idx === 0) {
            el.style.opacity = (1 - tOut * 0.65).toFixed(3);
            el.style.transform = 'translate3d(' + (-tOut * 14).toFixed(1) + 'px,0,0)';
            return;
          }
          var delay = totalT > 1 ? (i / (totalT - 1)) * 0.34 : 0;
          var tt = sEase(sClamp((tIn - delay) / (1 - delay * 0.85)));
          var dx = sp.wipe === 'left' ? (1 - tt) * -28 : 0;
          var dy = sp.wipe === 'up' ? (1 - tt) * 28 : (1 - tt) * 14;
          el.style.opacity = tt.toFixed(3);
          el.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0)';
        });
      });

      // Update Scroll Progress HUD
      if (srvHudFill) srvHudFill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (srvHudNum) {
        var lbl = '0' + (activeIdx + 1);
        if (srvHudNum.textContent !== lbl) srvHudNum.textContent = lbl;
      }
      srvHudDots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === activeIdx);
      });
    }

    function tickService() {
      if (mqMobile.matches || reduceMotion) {
        sRafId = null;
        return;
      }
      var diff = sTargetP - sCurP;
      if (Math.abs(diff) < 0.0005) {
        sCurP = sTargetP;
        applyServiceScenes(sCurP);
        sRafId = null;
        return;
      }
      sCurP += diff * 0.16;
      applyServiceScenes(sCurP);
      sRafId = requestAnimationFrame(tickService);
    }

    function syncService(instant) {
      if (mqMobile.matches || reduceMotion) {
        if (sRafId) { cancelAnimationFrame(sRafId); sRafId = null; }
        resetServiceInline();
        return;
      }
      sTargetP = computeServiceP();
      if (instant) {
        sCurP = sTargetP;
        applyServiceScenes(sCurP);
      } else if (!sRafId) {
        sRafId = requestAnimationFrame(tickService);
      }
    }

    srvHudDots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var idx = parseInt(dot.getAttribute('data-sjump'), 10);
        if (isNaN(idx) || idx < 0 || idx >= srvJumps.length) return;
        var trackTop = serviceTrack.getBoundingClientRect().top + window.scrollY;
        var span = serviceTrack.offsetHeight - window.innerHeight;
        if (span <= 0) return;
        window.scrollTo({ top: trackTop + span * srvJumps[idx], behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    });

    window.addEventListener('scroll', function () { syncService(false); }, { passive: true });
    window.addEventListener('resize', function () { syncService(true); }, { passive: true });
    if (mqMobile.addEventListener) mqMobile.addEventListener('change', function () { syncService(true); });
    else if (mqMobile.addListener) mqMobile.addListener(function () { syncService(true); });
    syncService(true);
  }

  /* ---------- Text copy & selection protection ---------- */
  function isEditable(el) {
    return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
  }
  ['copy', 'cut', 'selectstart', 'contextmenu'].forEach(function (evt) {
    document.addEventListener(evt, function (e) {
      if (!isEditable(e.target)) e.preventDefault();
    });
  });
  document.addEventListener('keydown', function (e) {
    if (isEditable(e.target)) return;
    if ((e.ctrlKey || e.metaKey) && /^(c|x|a)$/i.test(e.key)) {
      e.preventDefault();
    }
  });
})();
