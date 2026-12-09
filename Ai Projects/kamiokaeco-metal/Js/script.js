// ========== RIGHT CLICK PREVENTION ==========
document.addEventListener('contextmenu', e => {
  const target = e.target;
  if (target.tagName === 'HTML' || target.tagName === 'BODY') return;
  e.preventDefault();
});

// ========== HAMBURGER MENU ==========
const hamburger = document.getElementById('hamburger-btn');
const fullscreenMenu = document.getElementById('fullscreen-menu');
const menuClose = document.getElementById('menu-close-btn');
const menuLinks = document.querySelectorAll('.menu-link');

function openMenu() {
  fullscreenMenu.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  fullscreenMenu.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
hamburger.addEventListener('click', openMenu);
menuClose.addEventListener('click', closeMenu);
menuLinks.forEach(link => link.addEventListener('click', closeMenu));

// ========== BACK TO TOP ==========
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 400);
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ========== SCROLL ANIMATION ==========
const fadeEls = document.querySelectorAll('.fade-in, .fade-in-left');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
fadeEls.forEach(el => observer.observe(el));

// ========== TEXT REVEAL ANIMATION (Staggered) ==========
function splitText(el) {
  const nodes = [...el.childNodes];
  el.innerHTML = '';
  let globalIdx = 0;

  function processNode(node, container) {
    if (node.nodeType === Node.TEXT_NODE) {
      [...node.textContent].forEach(char => {
        const charSpan = createCharSpan(char, globalIdx++);
        if (charSpan) container.appendChild(charSpan);
      });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.tagName === 'BR') {
        container.appendChild(document.createElement('br'));
      } else {
        const clone = node.cloneNode(false);
        [...node.childNodes].forEach(child => processNode(child, clone));
        container.appendChild(clone);
      }
    }
  }

  nodes.forEach(node => processNode(node, el));
}

function createCharSpan(char, delayIdx) {
  if (char === '\n' || char === '\r') return null;
  const span = document.createElement('span');
  span.textContent = char === ' ' ? '\u00A0' : char;
  span.style.transitionDelay = `${delayIdx * 0.04}s`;
  span.classList.add('char');
  return span;
}

const revealEls = document.querySelectorAll('.section-heading, .trouble-heading, #about-heading, .message-quote');
revealEls.forEach(el => splitText(el));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ========== FV SLIDESHOW (SLIDE-LEFT & FADE + OVERLAY SHAPES RELOAD ANIMATION) ==========
(function() {
  const slides = document.querySelectorAll('.fv-slide');
  if (slides.length === 0) return;

  const shape = document.querySelector('.fv-overlay-shape');
  const accent = document.querySelector('.fv-overlay-shape-accent');

  // Trigger initial slide animations on load
  if (shape) shape.classList.add('animate-slide');
  if (accent) accent.classList.add('animate-slide');

  let current = 0;

  function nextSlide() {
    const prev = current;
    current = (current + 1) % slides.length;

    // 1. Reset overlay shape animations to play them again
    if (shape && accent) {
      shape.classList.remove('animate-slide');
      accent.classList.remove('animate-slide');
      // Force reflow
      void shape.offsetWidth;
      void accent.offsetWidth;
      // Re-trigger animation
      shape.classList.add('animate-slide');
      accent.classList.add('animate-slide');
    }

    // 2. Transition slide classes
    slides.forEach((slide, i) => {
      slide.classList.remove('prev');
      if (i === prev) {
        slide.classList.add('prev');
        slide.classList.remove('active');
      } else if (i !== current) {
        slide.classList.remove('active');
      }
    });

    // Make new active slide
    slides[current].classList.add('active');
  }

  setInterval(nextSlide, 5000); // Change slide every 5 seconds
})();

