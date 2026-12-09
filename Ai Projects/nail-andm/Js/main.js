document.addEventListener("DOMContentLoaded", function () {
    // 1. Disable Right Click & Copying
    document.addEventListener("contextmenu", function (e) {
        e.preventDefault();
    });
    document.addEventListener("copy", function (e) {
        e.preventDefault();
    });
    document.addEventListener("cut", function (e) {
        e.preventDefault();
    });

    // 2. Header Scroll Effect
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("bg-white/90", "shadow-sm", "backdrop-blur-md");
            header.classList.remove("bg-transparent");
        } else {
            header.classList.remove("bg-white/90", "shadow-sm", "backdrop-blur-md");
            header.classList.add("bg-transparent");
        }
    });

    // 3. Mobile Hamburger Menu (Type 17 SP Drawer)
    const spHamburger = document.getElementById("spHamburger");
    const spDrawer = document.getElementById("spDrawer");
    const spDrawerClose = document.getElementById("spDrawerClose");
    const spDrawerOverlay = document.getElementById("spDrawerOverlay");
    const menuLinks = document.querySelectorAll(".sp-drawer-nav a");

    function openDrawer() {
        if(spDrawer) spDrawer.classList.add("open");
        if(spHamburger) spHamburger.classList.add("open");
        document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
        if(spDrawer) spDrawer.classList.remove("open");
        if(spHamburger) spHamburger.classList.remove("open");
        document.body.style.overflow = "";
    }

    if (spHamburger) spHamburger.addEventListener("click", openDrawer);
    if (spDrawerClose) spDrawerClose.addEventListener("click", closeDrawer);
    if (spDrawerOverlay) spDrawerOverlay.addEventListener("click", closeDrawer);

    menuLinks.forEach(link => {
        link.addEventListener("click", closeDrawer);
    });

    // 4. Swiper Initialization
    // FV Swiper (Fade)
    if(document.querySelector(".fv-swiper")) {
        new Swiper(".fv-swiper", {
            effect: "fade",
            fadeEffect: { crossFade: true },
            loop: true,
            speed: 2000,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            allowTouchMove: true,
        });
    }

    // Recommend Swiper (Fade)
    if(document.querySelector(".recommend-swiper")) {
        new Swiper(".recommend-swiper", {
            effect: "fade",
            fadeEffect: { crossFade: true },
            loop: true,
            speed: 2000,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            allowTouchMove: true,
        });
    }

    // Voice Swiper
    if(document.querySelector(".voice-swiper")) {
        new Swiper(".voice-swiper", {
            loop: false,
            slidesPerView: 1.2,
            spaceBetween: 16,
            centeredSlides: false,
            autoplay: false,
            breakpoints: {
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 28, centeredSlides: false }
            },
            pagination: {
                el: ".voice-swiper .swiper-pagination",
                clickable: true,
            }
        });
    }

    // 5. Back to Top Button
    const backToTopBtn = document.getElementById("back-to-top");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.remove("opacity-0", "pointer-events-none");
            backToTopBtn.classList.add("opacity-100", "pointer-events-auto");
        } else {
            backToTopBtn.classList.add("opacity-0", "pointer-events-none");
            backToTopBtn.classList.remove("opacity-100", "pointer-events-auto");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 6. Lightbox logic with unique array navigation & touch protection
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxClose = document.getElementById("lightbox-close");
    const lightboxPrev = document.getElementById("lightbox-prev");
    const lightboxNext = document.getElementById("lightbox-next");
    
    // Cooldown flag to prevent ghost click reopening on mobile tap-through
    let isClosing = false;

    // Gather all UNIQUE gallery image srcs
    const galleryItems = document.querySelectorAll(".gallery-item");
    let gallerySrcs = [];
    galleryItems.forEach(item => {
        const img = item.querySelector("img");
        if(img && !gallerySrcs.includes(img.src)) {
            gallerySrcs.push(img.src);
        }
    });

    let currentIdx = 0;

    window.openModal = function (element, e) {
        if(e) {
            e.preventDefault();
            e.stopPropagation();
        }
        if (isClosing) return; // Ignore ghost tap-throughs
        
        const img = element.querySelector("img");
        if(img && lightbox && lightboxImg) {
            currentIdx = gallerySrcs.indexOf(img.src);
            if(currentIdx === -1) currentIdx = 0;
            lightboxImg.src = gallerySrcs[currentIdx];
            lightbox.classList.remove("hidden");
            document.body.style.overflow = "hidden";
        }
    };

    function closeModal(e) {
        if(e) {
            e.preventDefault();
            e.stopPropagation();
        }
        if (lightbox) {
            lightbox.classList.add("hidden");
            lightboxImg.src = "";
            document.body.style.overflow = "";
            
            // Activate cooldown to consume ghost mouse event (300ms delay)
            isClosing = true;
            setTimeout(() => {
                isClosing = false;
            }, 400);
        }
    }

    function showPrev(e) {
        if(e) {
            e.preventDefault();
            e.stopPropagation();
        }
        if(gallerySrcs.length > 0) {
            currentIdx = (currentIdx - 1 + gallerySrcs.length) % gallerySrcs.length;
            lightboxImg.src = gallerySrcs[currentIdx];
        }
    }

    function showNext(e) {
        if(e) {
            e.preventDefault();
            e.stopPropagation();
        }
        if(gallerySrcs.length > 0) {
            currentIdx = (currentIdx + 1) % gallerySrcs.length;
            lightboxImg.src = gallerySrcs[currentIdx];
        }
    }

    // Bind event handlers for both Click and Touch to ensure zero lag & zero tap-through
    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeModal);
        lightboxClose.addEventListener("touchend", closeModal);
    }
    if (lightboxPrev) {
        lightboxPrev.addEventListener("click", showPrev);
        lightboxPrev.addEventListener("touchend", showPrev);
    }
    if (lightboxNext) {
        lightboxNext.addEventListener("click", showNext);
        lightboxNext.addEventListener("touchend", showNext);
    }

    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                closeModal(e);
            }
        });
        lightbox.addEventListener("touchend", (e) => {
            if (e.target === lightbox) {
                closeModal(e);
            }
        });
    }

    // 7. Fade In Animation Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Optional: animate only once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach((el) => {
        observer.observe(el);
    });

    // 8. Type 17 FV Ken Burns Slider Initialization
    const type17Slides = document.querySelectorAll('.fv-type17 .slide');
    if (type17Slides.length > 0) {
        window.fvTimer = setInterval(() => window.goTo(window.curFv + 1), 6000);
    }
});

/* ── Type 17 FV Ken Burns Logic (Global for onclick) ── */
window.curFv = 0;
window.fvTimer = null;
window.goTo = function(n) {
  const slides = document.querySelectorAll('.fv-type17 .slide');
  const cdots  = document.querySelectorAll('.fv-type17 .cdot');
  const curNum = document.getElementById('curNum');
  if (!slides.length) return;

  slides[window.curFv].classList.remove('active');
  if(cdots[window.curFv]) cdots[window.curFv].classList.remove('active');
  
  window.curFv = (n + slides.length) % slides.length;

  const bg = slides[window.curFv].querySelector('.slide-bg');
  if(bg) {
      bg.style.animation = 'none';
      void bg.offsetWidth; // force reflow
      bg.style.animation = '';
  }

  slides[window.curFv].classList.add('active');
  if(cdots[window.curFv]) cdots[window.curFv].classList.add('active');
  if(curNum) curNum.textContent = window.curFv + 1;

  clearInterval(window.fvTimer);
  window.fvTimer = setInterval(() => window.goTo(window.curFv + 1), 6000);
};
