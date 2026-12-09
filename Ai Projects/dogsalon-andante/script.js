/* ── Single Image FV — No slideshow needed ── */
const slideBg = document.querySelector('.slide-bg');
if (slideBg) {
  slideBg.style.animation = 'kenburns 12s ease-in-out infinite alternate';
}


/* ── SP Hamburger / Drawer ── */
const spHamburger    = document.getElementById('spHamburger');
const spDrawer       = document.getElementById('spDrawer');
const spDrawerClose  = document.getElementById('spDrawerClose');
const spDrawerOverlay= document.getElementById('spDrawerOverlay');

function openDrawer() {
  spDrawer.classList.add('open');
  spHamburger.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  spDrawer.classList.remove('open');
  spHamburger.classList.remove('open');
  document.body.style.overflow = '';
}
spHamburger.addEventListener('click', openDrawer);
spDrawerClose.addEventListener('click', closeDrawer);
spDrawerOverlay.addEventListener('click', closeDrawer);

/* ── SP Bottom CTA: FV通過後に出現 ── */
const spBottomCta = document.getElementById('spBottomCta');
const fvEl = document.querySelector('.fv');
const ctaObs = new IntersectionObserver(
  ([e]) => spBottomCta.classList.toggle('visible', !e.isIntersecting),
  { threshold: 0 }
);
ctaObs.observe(fvEl);


const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}, { passive: true });

/* ── Back to Top ── */
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Style Gallery Lightbox ── */
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('.lightbox-img');
const galleryImages = document.querySelectorAll('.gallery-item img');

galleryImages.forEach(img => {
  img.style.cursor = 'pointer';
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

lightbox.addEventListener('click', () => {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
});

/* ── Reveal on Scroll Intersection Observer (Fail-safe) ── */
const revealOptions = {
  threshold: 0, // Trigger as soon as 1px is in view
  rootMargin: "0px"
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Remove the setup class and add active
      entry.target.classList.remove('reveal-prepare');
      entry.target.classList.add('active');
      
      // Reveal any child reveal elements immediately
      const children = entry.target.querySelectorAll('.reveal:not(.active)');
      children.forEach(child => {
        child.classList.remove('reveal-prepare');
        child.classList.add('active');
      });
    }
  });
}, revealOptions);

function initReveal() {
  const elements = document.querySelectorAll('.reveal:not(.active)');
  
  // Observe each element
  elements.forEach(el => {
    // Hide ONLY now that we are about to observe it (Fail-safe)
    el.classList.add('reveal-prepare');
    
    revealObserver.observe(el);
    
    // Safety check: if already in view
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.remove('reveal-prepare');
      el.classList.add('active');
    }
  });
}

// In some browsers, IntersectionObserver needs a moment
setTimeout(initReveal, 100);

document.addEventListener('DOMContentLoaded', initReveal);
window.addEventListener('load', initReveal); // Double safety



