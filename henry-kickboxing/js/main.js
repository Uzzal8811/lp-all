/* ==========================================================================
   山形キックボクシングHenryGYM — Varied Cinematic Sports Choreography Script
   - Distinct per-section animations (left, right, top, bottom, clip-path, zoom, tilt)
   - Line-by-line alternating text animations (1 line left, 1 line right)
   - GSAP 3 + ScrollTrigger powered with seamless IntersectionObserver fallback
   - Full prefers-reduced-motion compliance & zero layout/overflow side effects
   - Interactive Horizontal Gallery Slider (Auto-slide + Drag + Touch + Lightbox)
   - Copy protection (keeps DevTools / Right-Click Inspect fully usable)
   ========================================================================== */

(function () {
  "use strict";

  const body = document.body;
  const header = document.getElementById("siteHeader");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const spMenuDrawer = document.getElementById("spMenuDrawer");
  const spMenuClose = document.getElementById("spMenuClose");
  const backToTop = document.getElementById("backToTop");
  const scrollProgress = document.getElementById("scrollProgress");

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let savedScrollY = 0;
  let isMenuOpen = false;
  let isLightboxOpen = false;

  /* ==================== SCROLL LOCK HELPER (iOS SAFARI SAFE) ==================== */
  function lockBodyScroll(className) {
    if (!body.classList.contains("is-menu-open") && !body.classList.contains("is-lightbox-open")) {
      savedScrollY = window.scrollY || window.pageYOffset || 0;
      body.style.top = `-${savedScrollY}px`;
    }
    body.classList.add(className);
  }

  function unlockBodyScroll(className, skipRestore) {
    body.classList.remove(className);
    if (!body.classList.contains("is-menu-open") && !body.classList.contains("is-lightbox-open")) {
      body.style.top = "";
      if (!skipRestore) {
        window.scrollTo(0, savedScrollY);
      }
    }
  }

  /* ==================== 0. SP HAMBURGER MENU ==================== */
  function openMenu() {
    if (isMenuOpen || !spMenuDrawer || !hamburgerBtn) return;
    isMenuOpen = true;
    lockBodyScroll("is-menu-open");

    spMenuDrawer.classList.add("is-open");
    spMenuDrawer.setAttribute("aria-hidden", "false");
    hamburgerBtn.setAttribute("aria-expanded", "true");
    hamburgerBtn.setAttribute("aria-label", "メニューを閉じる");

    if (spMenuClose) {
      spMenuClose.focus({ preventScroll: true });
    }
  }

  function closeMenu(options) {
    const opts = options || {};
    if (!isMenuOpen || !spMenuDrawer || !hamburgerBtn) return;
    isMenuOpen = false;

    spMenuDrawer.classList.remove("is-open");
    spMenuDrawer.setAttribute("aria-hidden", "true");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    hamburgerBtn.setAttribute("aria-label", "メニューを開く");

    unlockBodyScroll("is-menu-open", opts.skipRestoreScroll);

    if (opts.restoreFocus) {
      hamburgerBtn.focus({ preventScroll: true });
    }
  }

  if (hamburgerBtn && spMenuDrawer) {
    hamburgerBtn.addEventListener("click", function () {
      if (isMenuOpen) {
        closeMenu({ restoreFocus: true });
      } else {
        openMenu();
      }
    });
  }

  if (spMenuClose) {
    spMenuClose.addEventListener("click", function () {
      closeMenu({ restoreFocus: true });
    });
  }

  if (spMenuDrawer) {
    spMenuDrawer.querySelectorAll("[data-close-menu]").forEach(function (link) {
      link.addEventListener("click", function (e) {
        const href = link.getAttribute("href") || "";
        if (href.startsWith("#")) {
          e.preventDefault();
          const targetEl = href === "#top" ? document.body : document.querySelector(href);
          closeMenu({ skipRestoreScroll: false });
          if (targetEl) {
            requestAnimationFrame(function () {
              scrollToTarget(targetEl);
            });
          }
        } else {
          closeMenu();
        }
      });
    });
  }

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1024 && isMenuOpen) {
      closeMenu();
    }
  });

  /* ==================== 1. SMOOTH ANCHOR SCROLL ==================== */
  function scrollToTarget(el) {
    if (el === document.body) {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      return;
    }
    const headerOffset = header ? header.offsetHeight + 10 : 12;
    const targetTop = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    if (anchor.hasAttribute("data-close-menu")) return;
    anchor.addEventListener("click", function (e) {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const targetEl = href === "#top" ? document.body : document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        scrollToTarget(targetEl);
      }
    });
  });

  /* ==================== 2. HEADER STATE, SCROLL PROGRESS & BACK TO TOP ==================== */
  let ticking = false;

  function updateScrollUI() {
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) {
      header.classList.toggle("is-scrolled", y > 24);
    }
    if (backToTop) {
      backToTop.classList.toggle("is-visible", y > 400);
    }
    if (scrollProgress && typeof gsap === "undefined") {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, y / maxScroll))})`;
    }
  }

  window.addEventListener(
    "scroll",
    function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        updateScrollUI();
        ticking = false;
      });
    },
    { passive: true }
  );
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    });
  }

  /* ==================== 3. VARIED PER-SECTION GSAP CHOREOGRAPHY ==================== */
  function animateAlternatingLines(containerSelector, opts) {
    const cfg = opts || {};
    const dist = cfg.distance || 36;
    const duration = cfg.duration || 0.72;
    const stagger = cfg.stagger || 0.1;

    document.querySelectorAll(containerSelector).forEach(function (container) {
      const lines = container.querySelectorAll(":scope > .anim-line");
      if (!lines.length) return;

      gsap.fromTo(
        lines,
        {
          x: function (i, el) {
            if (el.classList.contains("anim-line-right")) return dist;
            if (el.classList.contains("anim-line-left")) return -dist;
            return i % 2 === 0 ? -dist : dist;
          },
          y: cfg.y || 8,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: duration,
          stagger: stagger,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: container,
            start: "top 88%",
            once: true,
          },
        }
      );
    });
  }

  function initGSAPStorytelling() {
    gsap.registerPlugin(ScrollTrigger);
    const isMobile = window.innerWidth <= 768;
    const dx = isMobile ? 20 : 32; // Gentle, welcoming slide amplitude
    const dy = isMobile ? 18 : 26;

    // 3.0 Top Scroll Progress Hairline
    if (scrollProgress) {
      gsap.to(scrollProgress, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2,
        },
      });
    }

    // 3.1 HERO: Converging Cinema Opening (Left/Right Alternating + Zoom + Tri-Direction Badges)
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    const heroImg = document.querySelector(".fv-hero-img");
    const heroBrush = document.querySelector(".fv-brand-brush");
    const heroLines = document.querySelectorAll(".fv-title-line");
    const heroSlash = document.querySelector(".fv-title-slash");
    const heroSub = document.querySelector(".fv-title-sub");
    const heroBadges = document.querySelectorAll(".fv-badge");
    const heroCta = document.querySelector(".fv-cta-wrap");

    if (heroImg) {
      heroTl.fromTo(
        heroImg,
        { scale: 1.1, opacity: 0.55 },
        { scale: 1.01, opacity: 1, duration: 1.15, ease: "power2.out" },
        0
      );
    }
    if (heroBrush) {
      heroTl.fromTo(heroBrush, { x: -dx, opacity: 0 }, { x: 0, opacity: 1, duration: 0.68 }, 0.06);
    }
    heroLines.forEach(function (line, i) {
      const fromX = i % 2 === 0 ? -dx * 1.15 : dx * 1.15;
      heroTl.fromTo(
        line,
        { x: fromX, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.75, clearProps: "transform" },
        0.14 + i * 0.12
      );
    });
    if (heroSlash) {
      heroTl.fromTo(
        heroSlash,
        { scaleX: 0, transformOrigin: "left center", opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.65 },
        0.34
      );
    }
    if (heroSub) {
      heroTl.fromTo(
        heroSub,
        { x: -dx * 0.75, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, clearProps: "transform" },
        0.38
      );
    }
    heroBadges.forEach(function (badge, i) {
      const fromVars =
        i === 0
          ? { x: -dx * 0.8, y: 0, opacity: 0 }
          : i === 1
          ? { x: 0, y: dy * 0.8, opacity: 0 }
          : { x: dx * 0.8, y: 0, opacity: 0 };
      heroTl.fromTo(
        badge,
        fromVars,
        { x: 0, y: 0, opacity: 1, duration: 0.6, clearProps: "transform" },
        0.44 + i * 0.08
      );
    });
    if (heroCta) {
      heroTl.fromTo(
        heroCta,
        { y: dy, scale: 0.93, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.65, clearProps: "transform" },
        0.62
      );
    }

    if (!isMobile && heroImg) {
      gsap.to(".fv-media", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: ".fv", start: "top top", end: "bottom top", scrub: true },
      });
    }

    // 3.2 Oversized Watermarks Scrubbed Horizontal Drift (PC)
    if (!isMobile) {
      gsap.utils.toArray(".section-watermark").forEach(function (wm, idx) {
        const dir = idx % 2 === 0 ? 1 : -1;
        gsap.fromTo(
          wm,
          { xPercent: -50 - dir * 6 },
          {
            xPercent: -50 + dir * 6,
            ease: "none",
            scrollTrigger: {
              trigger: wm.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });
    }

    // 3.3 CAMPAIGN BANNER 1: Converging Split Impact (Left Badge + Right/Left Lines + Split Buttons)
    const cta1 = document.querySelector(".cta-banner--fv");
    if (cta1) {
      const priceBadge = cta1.querySelector(".cta-price-badge");
      const perks = cta1.querySelectorAll(".cta-perk-chip");
      const btns = cta1.querySelectorAll(".cta-banner-actions .btn");

      if (priceBadge) {
        gsap.fromTo(
          priceBadge,
          { x: -dx * 1.1, scale: 0.94, opacity: 0 },
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.78,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: cta1, start: "top 84%", once: true },
          }
        );
      }
      if (perks.length) {
        gsap.fromTo(
          perks,
          { y: -dy * 0.65, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.1,
            delay: 0.2,
            ease: "power2.out",
            scrollTrigger: { trigger: cta1, start: "top 84%", once: true },
          }
        );
      }
      btns.forEach(function (btn, idx) {
        gsap.fromTo(
          btn,
          { x: idx === 0 ? -dx * 0.9 : dx * 0.9, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.68,
            delay: 0.16 + idx * 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: cta1, start: "top 82%", once: true },
          }
        );
      });
    }

    // 3.4 RECOMMEND SECTION: Multi-Direction Cross-Glide Cards (Left / Top / Right / Diag-BL / Diag-BR)
    const recSec = document.getElementById("recommend");
    if (recSec) {
      const eyebrow = recSec.querySelector(".section-eyebrow");
      const cards = recSec.querySelectorAll(".recommend-card");
      const closing = recSec.querySelector(".recommend-closing");

      if (eyebrow) {
        gsap.fromTo(
          eyebrow,
          { y: -dy * 0.7, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: { trigger: recSec, start: "top 86%", once: true },
          }
        );
      }

      const cardMoves = [
        { x: -dx, y: 0 },
        { x: 0, y: -dy },
        { x: dx, y: 0 },
        { x: -dx * 0.9, y: dy * 0.7 },
        { x: dx * 0.9, y: dy * 0.7 },
      ];
      cards.forEach(function (card, i) {
        const mv = cardMoves[i % cardMoves.length];
        gsap.fromTo(
          card,
          { x: mv.x, y: mv.y, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.74,
            delay: i * 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: card, start: "top 88%", once: true },
          }
        );
      });

      if (closing) {
        gsap.fromTo(
          closing,
          { scale: 0.92, y: dy * 0.7, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: closing, start: "top 88%", once: true },
          }
        );
      }
    }

    // 3.5 ABOUT & SERVICE CLIP-PATH CURTAIN REVEALS (Unique Directions per Chapter)
    gsap.utils.toArray("[data-clip-reveal]").forEach(function (wrap, idx) {
      const dir = wrap.getAttribute("data-clip-reveal") || "up";
      let fromClip = "inset(0 0 18% 0 round 22px)";
      let fromX = 0;
      let fromY = 24;

      if (dir === "left") {
        fromClip = "inset(0 22% 0 0 round 22px)";
        fromX = -dx * 0.8;
        fromY = 0;
      } else if (dir === "right") {
        fromClip = "inset(0 0 0 22% round 22px)";
        fromX = dx * 0.8;
        fromY = 0;
      }
      // Service 03 (4th clip element): distinctive bottom-up curtain!
      if (idx === 3) {
        fromClip = "inset(22% 0 0 0 round 22px)";
        fromX = 0;
        fromY = dy * 1.1;
      }

      gsap.fromTo(
        wrap,
        { clipPath: fromClip, x: fromX, y: fromY, opacity: 0.1 },
        {
          clipPath: "inset(0 0% 0 0% round 22px)",
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.98,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: wrap, start: "top 86%", once: true },
        }
      );

      const innerImg = wrap.querySelector("[data-parallax-img]");
      if (innerImg) {
        gsap.fromTo(
          innerImg,
          { scale: 1.12 },
          {
            scale: 1,
            duration: 1.15,
            ease: "power2.out",
            scrollTrigger: { trigger: wrap, start: "top 86%", once: true },
          }
        );
        if (!isMobile) {
          gsap.fromTo(
            innerImg,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      }
    });

    // Service chapter numbers: varied entrances (01 Top, 02 Left, 03 Scale-Drop)
    gsap.utils.toArray(".service-big-num").forEach(function (num, i) {
      const fromVars =
        i === 0
          ? { y: -dy, opacity: 0 }
          : i === 1
          ? { x: -dx, opacity: 0 }
          : { y: -dy * 0.7, scale: 0.82, opacity: 0 };
      gsap.fromTo(
        num,
        fromVars,
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: num, start: "top 88%", once: true },
        }
      );
    });

    // 3.6 CAMPAIGN BANNER 2: Dramatic Top-Down Badge + Zoom-Up CTA
    const cta2 = document.querySelector(".cta-banner--service");
    if (cta2) {
      const badge2 = cta2.querySelector(".cta-price-badge");
      const actions2 = cta2.querySelector(".cta-banner-actions");
      if (badge2) {
        gsap.fromTo(
          badge2,
          { y: -dy, scale: 0.92, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.78,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: cta2, start: "top 84%", once: true },
          }
        );
      }
      if (actions2) {
        gsap.fromTo(
          actions2,
          { y: dy, scale: 0.94, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.74,
            delay: 0.16,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: cta2, start: "top 84%", once: true },
          }
        );
      }
    }

    // 3.7 MENU / PRICE SECTION: Zoom Hero Card + Split Ledger Zipper (Left / Right Alternating)
    const menuSec = document.getElementById("menu");
    if (menuSec) {
      const heroCard = menuSec.querySelector(".menu-hero-card");
      const featCards = menuSec.querySelectorAll(".menu-plan-card");
      const rows = menuSec.querySelectorAll(".menu-row");
      const ctaBox = menuSec.querySelector(".menu-cta-box");

      if (heroCard) {
        gsap.fromTo(
          heroCard,
          { scale: 0.91, y: dy * 0.6, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: heroCard, start: "top 86%", once: true },
          }
        );
      }

      featCards.forEach(function (card, i) {
        gsap.fromTo(
          card,
          { x: i % 2 === 0 ? -dx * 1.1 : dx * 1.1, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.76,
            delay: i * 0.1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: card, start: "top 88%", once: true },
          }
        );
      });

      rows.forEach(function (row, i) {
        gsap.fromTo(
          row,
          { x: i % 2 === 0 ? -dx : dx, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.66,
            delay: (i % 2) * 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: row, start: "top 90%", once: true },
          }
        );
      });

      if (ctaBox) {
        gsap.fromTo(
          ctaBox,
          { y: dy * 1.1, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.76,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: ctaBox, start: "top 88%", once: true },
          }
        );
      }
    }

    // 3.8 REVIEWS SECTION: Tri-Directional Fan (Card 1 Left + Tilt, Card 2 Bottom + Scale, Card 3 Right + Tilt)
    const revSec = document.getElementById("reviews");
    if (revSec) {
      const revCards = revSec.querySelectorAll(".review-card");
      const revCta = revSec.querySelector(".reviews-cta");

      revCards.forEach(function (card, i) {
        const fromVars =
          i === 0
            ? { x: -dx * 1.1, rotation: isMobile ? 0 : -1.4, opacity: 0 }
            : i === 1
            ? { y: dy * 1.2, scale: 0.94, opacity: 0 }
            : { x: dx * 1.1, rotation: isMobile ? 0 : 1.4, opacity: 0 };

        gsap.fromTo(
          card,
          fromVars,
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.8,
            delay: i * 0.1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: revSec.querySelector(".reviews-grid"), start: "top 85%", once: true },
          }
        );
      });

      if (revCta) {
        gsap.fromTo(
          revCta,
          { y: dy * 0.85, scale: 0.95, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: revCta, start: "top 90%", once: true },
          }
        );
      }
    }

    // 3.9 GALLERY SECTION: Opposing Header/Controls + Horizon Strip Reveal
    const galSec = document.getElementById("gallery");
    if (galSec) {
      const galCtrls = galSec.querySelector(".gallery-controls");
      const galVp = galSec.querySelector(".gallery-viewport");

      if (galCtrls) {
        gsap.fromTo(
          galCtrls,
          { x: dx, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: galSec, start: "top 86%", once: true },
          }
        );
      }
      if (galVp) {
        gsap.fromTo(
          galVp,
          { y: dy, scale: 0.98, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.88,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: galVp, start: "top 88%", once: true },
          }
        );
      }
    }

    // 3.10 EDITORIAL MESSAGE SECTION: Scroll-Triggered Fade-Up & Slim Yellow Rail Draw
    const msgSec = document.getElementById("message");
    if (msgSec) {
      const msgRail = msgSec.querySelector(".message-rail");
      const msgDivider = msgSec.querySelector(".message-divider");
      const msgFades = msgSec.querySelectorAll(".message-fade");
      const msgGeo = msgSec.querySelector(".message-geo");
      const msgBgType = msgSec.querySelector(".message-bg-type");

      if (msgRail) {
        gsap.fromTo(
          msgRail,
          { scaleY: 0, transformOrigin: "top center", opacity: 0 },
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: msgSec, start: "top 82%", once: true },
          }
        );
      }

      if (msgFades.length) {
        gsap.fromTo(
          msgFades,
          { y: isMobile ? 20 : 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.14,
            delay: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: msgSec, start: "top 82%", once: true },
          }
        );
      }

      if (msgDivider) {
        gsap.fromTo(
          msgDivider,
          { scaleX: 0, transformOrigin: "left center", opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.65,
            delay: 0.22,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: { trigger: msgSec, start: "top 82%", once: true },
          }
        );
      }

      if (msgGeo) {
        gsap.fromTo(
          msgGeo,
          { x: isMobile ? 16 : 30, opacity: 0 },
          {
            x: 0,
            opacity: isMobile ? 0.72 : 1,
            duration: 1.05,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: { trigger: msgSec, start: "top 88%", once: true },
          }
        );
      }

      if (!isMobile && msgBgType) {
        gsap.fromTo(
          msgBgType,
          { xPercent: 4 },
          {
            xPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: msgSec,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
    }

    // 3.11 STAFF SECTION: Opposing Portrait/Bio + Alternating Achievements

    gsap.utils.toArray(".staff-editorial").forEach(function (card) {
      const photo = card.querySelector(".staff-photo");
      const idxBadge = card.querySelector(".staff-index");
      const info = card.querySelector(".staff-info");
      const careerItems = card.querySelectorAll(".staff-career li");
      const isRev = card.classList.contains("staff-editorial--reverse");

      if (photo) {
        gsap.fromTo(
          photo,
          { x: isRev ? dx * 1.1 : -dx * 1.1, scale: 0.95, opacity: 0 },
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: card, start: "top 84%", once: true },
          }
        );
      }
      if (idxBadge) {
        gsap.fromTo(
          idxBadge,
          { y: -dy * 0.7, scale: 0.86, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.58,
            delay: 0.2,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: card, start: "top 84%", once: true },
          }
        );
      }
      if (info) {
        gsap.fromTo(
          info,
          { x: isRev ? -dx : dx, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            delay: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: card, start: "top 84%", once: true },
          }
        );
      }
      careerItems.forEach(function (li, i) {
        gsap.fromTo(
          li,
          { x: i % 2 === 0 ? -24 : 24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.56,
            delay: 0.18 + i * 0.09,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: { trigger: card, start: "top 82%", once: true },
          }
        );
      });
    });

    // 3.11 CONTACT SECTION: Converging Split (Info Left + Alternating Rows, Exterior & Map Right + Chips Bottom)
    const contactSec = document.getElementById("contact");
    if (contactSec) {
      const infoBox = contactSec.querySelector(".contact-info");
      const extBox = contactSec.querySelector(".contact-exterior");
      const mapBox = contactSec.querySelector(".contact-map");
      const infoRows = contactSec.querySelectorAll(".info-row");
      const chips = contactSec.querySelectorAll(".sub-link-chip");

      if (extBox) {
        gsap.fromTo(
          extBox,
          { x: dx, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.78,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: contactSec, start: "top 84%", once: true },
          }
        );
      }

      if (infoBox) {
        gsap.fromTo(
          infoBox,
          { x: -dx * 1.1, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: contactSec, start: "top 84%", once: true },
          }
        );
      }
      if (mapBox) {
        gsap.fromTo(
          mapBox,
          { x: dx * 1.1, scale: 0.96, opacity: 0 },
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: contactSec, start: "top 84%", once: true },
          }
        );
      }
      infoRows.forEach(function (row, i) {
        gsap.fromTo(
          row,
          { x: i % 2 === 0 ? -20 : 20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
            delay: 0.14 + i * 0.08,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: { trigger: contactSec, start: "top 82%", once: true },
          }
        );
      });
      if (chips.length) {
        gsap.fromTo(
          chips,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.52,
            stagger: 0.07,
            delay: 0.22,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: { trigger: contactSec, start: "top 80%", once: true },
          }
        );
      }
    }

    // 3.12 Section Labels Drop from Top
    gsap.utils.toArray("section:not(.fv) .section-label").forEach(function (lbl) {
      gsap.fromTo(
        lbl,
        { y: -24, scale: 0.92, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: lbl, start: "top 88%", once: true },
        }
      );
    });

    // 3.13 LINE-BY-LINE ALTERNATING TEXT ANIMATION (1 Line Left, 1 Line Right) across ALL non-FV sections
    animateAlternatingLines(
      "section:not(.fv) h2, section:not(.fv) h3, section:not(.fv) p.body-text, section:not(.fv) p.cta-banner-lead, section:not(.fv) p.recommend-closing-text, section:not(.fv) p.menu-cta-lead",
      { distance: isMobile ? 22 : 38, duration: 0.72, stagger: 0.11, y: 8 }
    );
  }

  /* ==================== OFFLINE / NO-GSAP FALLBACK (MIRRORS VARIED DIRECTIONS) ==================== */
  function initFallbackAnimations() {
    document.documentElement.classList.add("js-anim-fallback");

    // Assign varied directions to cards & rows so fallback also has per-section variety
    const recDirs = ["anim-left", "anim-down", "anim-right", "anim-left", "anim-right"];
    document.querySelectorAll(".recommend-card").forEach(function (el, i) {
      el.classList.remove("anim-up");
      el.classList.add(recDirs[i % recDirs.length]);
    });
    document.querySelectorAll(".menu-plan-card, .menu-row").forEach(function (el, i) {
      el.classList.remove("anim-up");
      el.classList.add(i % 2 === 0 ? "anim-left" : "anim-right");
    });
    const revDirs = ["anim-left", "anim-up", "anim-right"];
    document.querySelectorAll(".review-card").forEach(function (el, i) {
      el.classList.remove("anim-up");
      el.classList.add(revDirs[i % revDirs.length]);
    });
    const cInfo = document.querySelector(".contact-info");
    const cMap = document.querySelector(".contact-map");
    if (cInfo) { cInfo.classList.remove("anim-up"); cInfo.classList.add("anim-left"); }
    if (cMap) { cMap.classList.remove("anim-up"); cMap.classList.add("anim-right"); }

    // Line-by-line stagger delays
    document.querySelectorAll("h1, h2, h3, p").forEach(function (container) {
      const lines = container.querySelectorAll(":scope > .anim-line");
      lines.forEach(function (line, index) {
        if (!line.style.getPropertyValue("--delay")) {
          line.style.setProperty("--delay", `${Math.min(index * 0.09, 0.36)}s`);
        }
      });
    });

    document.querySelectorAll(".message-fade").forEach(function (el, index) {
      el.style.setProperty("--delay", `${Math.min(index * 0.12, 0.36)}s`);
    });

    const animatedEls = document.querySelectorAll(".anim-line, .anim-reveal, .message-fade, [data-clip-reveal]");

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
      );

      animatedEls.forEach(function (el) {
        observer.observe(el);
      });

      requestAnimationFrame(function () {
        document.querySelectorAll(".fv .anim-line, .fv .anim-reveal").forEach(function (el) {
          el.classList.add("is-visible");
        });
      });
    } else {
      animatedEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  }

  if (!prefersReduced) {
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      initGSAPStorytelling();
    } else {
      initFallbackAnimations();
    }
  }

  /* ==================== 4. INTERACTIVE HORIZONTAL GALLERY & LIGHTBOX ==================== */
  const galleryViewport = document.getElementById("galleryViewport");
  const galleryTrack = document.getElementById("galleryTrack");
  const galleryPrev = document.getElementById("galleryPrev");
  const galleryNext = document.getElementById("galleryNext");

  const lightbox = document.getElementById("galleryLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  const galleryItemsData = [];
  if (galleryTrack) {
    const firstGroup = galleryTrack.querySelector(".gallery-group");
    if (firstGroup) {
      firstGroup.querySelectorAll(".gallery-trigger img").forEach(function (img) {
        galleryItemsData.push({
          src: img.getAttribute("src"),
          alt: img.getAttribute("alt") || "",
        });
      });
    }
  }

  let currentLightboxIdx = 0;
  let lastFocusedTrigger = null;

  function renderLightbox(index) {
    if (!galleryItemsData.length || !lightboxImg) return;
    currentLightboxIdx = (index + galleryItemsData.length) % galleryItemsData.length;
    const item = galleryItemsData[currentLightboxIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    if (lightboxCaption) {
      lightboxCaption.textContent = item.alt;
    }
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox || !galleryItemsData.length) return;
    isLightboxOpen = true;
    lastFocusedTrigger = triggerEl || null;
    renderLightbox(index);
    lockBodyScroll("is-lightbox-open");
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    if (lightboxClose) {
      lightboxClose.focus({ preventScroll: true });
    }
  }

  function closeLightbox() {
    if (!isLightboxOpen || !lightbox) return;
    isLightboxOpen = false;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    unlockBodyScroll("is-lightbox-open");
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus({ preventScroll: true });
    }
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", function () {
      renderLightbox(currentLightboxIdx - 1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", function () {
      renderLightbox(currentLightboxIdx + 1);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (isLightboxOpen) {
        closeLightbox();
        return;
      }
      if (isMenuOpen) {
        closeMenu({ restoreFocus: true });
        return;
      }
    }
    if (!isLightboxOpen) return;
    if (e.key === "ArrowLeft") {
      renderLightbox(currentLightboxIdx - 1);
    } else if (e.key === "ArrowRight") {
      renderLightbox(currentLightboxIdx + 1);
    }
  });

  if (galleryViewport && galleryTrack) {
    let offsetX = 0;
    let targetBoost = 0;
    let loopWidth = 0;
    let isHovered = false;
    let isDragging = false;
    let dragAxis = null;
    let startX = 0;
    let startY = 0;
    let startOffset = 0;
    let dragMoved = 0;
    let resumeTimer = null;
    let userPaused = false;
    let lastTime = performance.now();

    function measureLoopWidth() {
      const firstGroup = galleryTrack.querySelector(".gallery-group");
      if (firstGroup) {
        loopWidth = firstGroup.getBoundingClientRect().width;
      }
    }

    function wrapOffset() {
      if (loopWidth <= 0) return;
      while (offsetX <= -loopWidth) offsetX += loopWidth;
      while (offsetX > 0) offsetX -= loopWidth;
    }

    function pauseTemporarily(ms) {
      userPaused = true;
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(function () {
        userPaused = false;
      }, ms);
    }

    function stepSlide(deltaPx) {
      pauseTemporarily(1800);
      targetBoost += deltaPx;
    }

    if (galleryPrev) {
      galleryPrev.addEventListener("click", function () {
        const cardW = window.innerWidth <= 768 ? 282 : 424;
        stepSlide(cardW);
      });
    }

    if (galleryNext) {
      galleryNext.addEventListener("click", function () {
        const cardW = window.innerWidth <= 768 ? 282 : 424;
        stepSlide(-cardW);
      });
    }

    galleryViewport.addEventListener("mouseenter", function () {
      isHovered = true;
    });
    galleryViewport.addEventListener("mouseleave", function () {
      isHovered = false;
    });

    galleryViewport.addEventListener("mousedown", function (e) {
      if (e.button !== 0) return;
      isDragging = true;
      dragMoved = 0;
      startX = e.clientX;
      startOffset = offsetX;
      targetBoost = 0;
      galleryViewport.classList.add("is-dragging");
      clearTimeout(resumeTimer);
    });

    window.addEventListener("mousemove", function (e) {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      dragMoved = Math.max(dragMoved, Math.abs(dx));
      offsetX = startOffset + dx;
      wrapOffset();
      galleryTrack.style.transform = `translate3d(${offsetX}px, 0, 0)`;
    });

    window.addEventListener("mouseup", function () {
      if (!isDragging) return;
      isDragging = false;
      galleryViewport.classList.remove("is-dragging");
      pauseTemporarily(1400);
    });

    galleryViewport.addEventListener(
      "touchstart",
      function (e) {
        if (e.touches.length !== 1) return;
        isDragging = true;
        dragAxis = null;
        dragMoved = 0;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        startOffset = offsetX;
        targetBoost = 0;
        clearTimeout(resumeTimer);
      },
      { passive: true }
    );

    galleryViewport.addEventListener(
      "touchmove",
      function (e) {
        if (!isDragging || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;

        if (!dragAxis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
          dragAxis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
        }

        if (dragAxis === "x") {
          dragMoved = Math.max(dragMoved, Math.abs(dx));
          offsetX = startOffset + dx;
          wrapOffset();
          galleryTrack.style.transform = `translate3d(${offsetX}px, 0, 0)`;
        }
      },
      { passive: true }
    );

    galleryViewport.addEventListener(
      "touchend",
      function () {
        if (!isDragging) return;
        isDragging = false;
        dragAxis = null;
        pauseTemporarily(1600);
      },
      { passive: true }
    );

    galleryViewport.addEventListener(
      "touchcancel",
      function () {
        isDragging = false;
        dragAxis = null;
        pauseTemporarily(800);
      },
      { passive: true }
    );

    galleryTrack.querySelectorAll(".gallery-trigger").forEach(function (trigger) {
      trigger.addEventListener("click", function (e) {
        if (dragMoved > 8) {
          e.preventDefault();
          return;
        }
        const idx = parseInt(trigger.getAttribute("data-gallery-index") || "0", 10);
        openLightbox(idx, trigger);
      });
    });

    function animateGallery(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (loopWidth <= 0) {
        measureLoopWidth();
      }

      if (!isDragging && loopWidth > 0) {
        if (Math.abs(targetBoost) > 0.4) {
          const step = targetBoost * Math.min(1, dt * 8.5);
          offsetX += step;
          targetBoost -= step;
        } else {
          targetBoost = 0;
          if (!prefersReduced && !isHovered && !userPaused && !isLightboxOpen) {
            const speed = window.innerWidth <= 768 ? 38 : 48;
            offsetX -= speed * dt;
          }
        }

        wrapOffset();
        galleryTrack.style.transform = `translate3d(${offsetX}px, 0, 0)`;
      }

      requestAnimationFrame(animateGallery);
    }

    window.addEventListener("resize", measureLoopWidth, { passive: true });
    window.addEventListener("load", measureLoopWidth);
    measureLoopWidth();
    requestAnimationFrame(animateGallery);
  }

  /* ==================== 5. COPY PROTECTION (INSPECT REMAINS ENABLED) ==================== */
  document.addEventListener("copy", function (e) {
    e.preventDefault();
  });

  document.addEventListener("dragstart", function (e) {
    if (e.target && e.target.tagName === "IMG") {
      e.preventDefault();
    }
  });
})();
