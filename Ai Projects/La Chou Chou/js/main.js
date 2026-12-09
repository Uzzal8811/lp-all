// // Disable right-click, copy, selection, and devtools shortcut keys
// document.addEventListener('contextmenu', e => e.preventDefault());
// document.addEventListener('copy', e => e.preventDefault());
// document.addEventListener('cut', e => e.preventDefault());
// document.addEventListener('selectstart', e => e.preventDefault());
// document.addEventListener('keydown', e => {
//     // Block Ctrl+C, Ctrl+S, Ctrl+A, Ctrl+U, F12, Ctrl+Shift+I
//     if (
//         (e.ctrlKey && ['c', 's', 'a', 'u'].includes(e.key.toLowerCase())) ||
//         e.key === 'F12' ||
//         (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'i') ||
//         (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'j') ||
//         (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'c')
//     ) {
//         e.preventDefault();
//         return false;
//     }
// });

// Slider Gallery Logic
let currentIndex = 0;
const sliderWrapper = document.getElementById('slider-wrapper');
const thumbnails = document.querySelectorAll('.purple-mono .cursor-pointer');

function updateSlider(index) {
    currentIndex = index;
    const offset = -currentIndex * 100;
    sliderWrapper.style.transform = `translateX(${offset}%)`;

    thumbnails.forEach((t, i) => {
        if (i === currentIndex) t.classList.add('thumb-active');
        else t.classList.remove('thumb-active');
    });
}

window.changePreview = function (index, el) {
    updateSlider(index);
}

window.nextImage = function () {
    currentIndex = (currentIndex + 1) % thumbnails.length;
    updateSlider(currentIndex);
}

window.prevImage = function () {
    currentIndex = (currentIndex - 1 + thumbnails.length) % thumbnails.length;
    updateSlider(currentIndex);
}

// Auto slide gallery every 6 seconds
setInterval(window.nextImage, 6000);

// Recommend Menu Slider Logic
let recCurrentIndex = 0;
let recAutoSlideInterval;
const recSliderWrapper = document.getElementById('rec-slider-wrapper');

function updateRecSlider(animate = true) {
    if (!recSliderWrapper) return;
    if (animate) {
        recSliderWrapper.style.transition = 'transform 0.7s ease-in-out';
    } else {
        recSliderWrapper.style.transition = 'none';
    }
    recSliderWrapper.style.transform = `translateX(-${recCurrentIndex * 100}%)`;
}

function startRecAutoSlide() {
    if (!recSliderWrapper) return;
    const recSlidesCount = recSliderWrapper.children.length; 
    recAutoSlideInterval = setInterval(() => {
        nextRecSlideAction(recSlidesCount);
    }, 4000);
}

function stopRecAutoSlide() {
    clearInterval(recAutoSlideInterval);
}

function nextRecSlideAction(recSlidesCount) {
    if (recCurrentIndex === recSlidesCount - 1) return; // Prevent double trigger
    
    recCurrentIndex++;
    updateRecSlider(true);
    
    // If we reached the clone, jump back to the first instantly after animation
    if (recCurrentIndex === recSlidesCount - 1) {
        setTimeout(() => {
            recCurrentIndex = 0;
            updateRecSlider(false);
        }, 700);
    }
}

window.nextRecSlide = function() {
    if (!recSliderWrapper) return;
    const recSlidesCount = recSliderWrapper.children.length;
    nextRecSlideAction(recSlidesCount);
    stopRecAutoSlide();
    startRecAutoSlide();
}

if (recSliderWrapper) {
    startRecAutoSlide();
}

// Mobile Menu Logic
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden';
    });
}

const closeMenu = () => {
    if (mobileMenu) {
        mobileMenu.classList.add('translate-x-full');
        document.body.style.overflow = 'auto';
    }
};

if (closeBtn) closeBtn.addEventListener('click', closeMenu);
mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

// Scroll Logic
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
    const topBtn = document.getElementById('top-button');

    // Header toggle
    if (nav) {
        if (window.scrollY > 200) {
            nav.classList.remove('-translate-y-full');
        } else {
            nav.classList.add('-translate-y-full');
        }
    }

    // Top button
    if (topBtn) {
        if (window.scrollY > 400) {
            topBtn.style.display = 'flex';
        } else {
            topBtn.style.display = 'none';
        }
    }
});

const topBtnEl = document.getElementById('top-button');
if (topBtnEl) {
    topBtnEl.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Reveal Animation on Scroll
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

// Start FV animations immediately on load
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelectorAll('.fv .reveal').forEach(el => el.classList.add('active'));
    }, 100);
});

// Voice Slider Auto Scroll
const voiceSlider = document.getElementById('voice-slider');
if (voiceSlider) {
    setInterval(() => {
        if (voiceSlider.children.length === 0) return;
        const itemWidth = voiceSlider.firstElementChild.offsetWidth;
        const gap = 24; // gap-6 is 24px
        const halfScroll = (itemWidth + gap) * 6; // length of first set
        
        // If we've reached or passed the cloned set
        if (voiceSlider.scrollLeft >= halfScroll - 10) {
            // Instantly jump back to the exact same visual position in the first set
            voiceSlider.scrollTo({ left: voiceSlider.scrollLeft - halfScroll, behavior: 'auto' });
            // Wait a tiny bit for the jump to render, then smoothly scroll to next
            setTimeout(() => {
                voiceSlider.scrollBy({ left: itemWidth + gap, behavior: 'smooth' });
            }, 50);
        } else {
            voiceSlider.scrollBy({ left: itemWidth + gap, behavior: 'smooth' });
        }
    }, 4000); // Changes every 4 seconds
}

// Hero FV Slider Logic
const heroSlides = document.querySelectorAll('.hero-slide');
const fvDotEls = document.querySelectorAll('.fv-dot');
let currentHero = 0;
let heroAutoInterval;

function updateFvDots(index) {
    fvDotEls.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function goToHeroSlide(index) {
    heroSlides[currentHero].classList.remove('active', 'is-animating');
    currentHero = index;
    heroSlides[currentHero].classList.add('active', 'is-animating');
    updateFvDots(currentHero);
}

window.goFvSlide = function(index) {
    clearInterval(heroAutoInterval);
    goToHeroSlide(index);
    startHeroAutoSlide();
};

function startHeroAutoSlide() {
    heroAutoInterval = setInterval(() => {
        const next = (currentHero + 1) % heroSlides.length;
        goToHeroSlide(next);
    }, 6000);
}

if (heroSlides.length > 0) {
    heroSlides[currentHero].classList.add('active', 'is-animating');
    updateFvDots(0);
    startHeroAutoSlide();
}


// SV Slider Logic
let svCurrentIndex = 0;
const svSliderWrapper = document.getElementById('sv-slider-wrapper');
const svDots = document.querySelectorAll('.sv-dot');

function updateSvSlider() {
    if (!svSliderWrapper || svDots.length === 0) return;
    svSliderWrapper.style.transform = `translateX(-${svCurrentIndex * 100}%)`;
    svDots.forEach((dot, index) => {
        if (index === svCurrentIndex) {
            dot.classList.add('bg-white', '!w-6');
            dot.classList.remove('bg-white/50', 'w-2.5');
        } else {
            dot.classList.remove('bg-white', '!w-6');
            dot.classList.add('bg-white/50', 'w-2.5');
        }
    });
}

window.nextSvSlide = function() {
    if (!svSliderWrapper || svDots.length === 0) return;
    svCurrentIndex = (svCurrentIndex + 1) % svDots.length;
    updateSvSlider();
}

window.prevSvSlide = function() {
    if (!svSliderWrapper || svDots.length === 0) return;
    svCurrentIndex = (svCurrentIndex - 1 + svDots.length) % svDots.length;
    updateSvSlider();
}

window.goSvSlide = function(index) {
    svCurrentIndex = index;
    updateSvSlider();
}

// Auto slide SV every 5 seconds
if (svSliderWrapper && svDots.length > 0) {
    setInterval(window.nextSvSlide, 5000);
    // Initialize first slide style
    updateSvSlider();
}
