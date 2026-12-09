window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Simple reveal animation on scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal, .reveal-group, .hero-highlights').forEach(el => {
    observer.observe(el);
});

// Osusume Carousel
const carouselImages = document.querySelectorAll('.carousel-img');
let currentImageIndex = 0;

function switchImage() {
    if (carouselImages.length === 0) return;
    carouselImages[currentImageIndex].classList.remove('active');
    currentImageIndex = (currentImageIndex + 1) % carouselImages.length;
    carouselImages[currentImageIndex].classList.add('active');
}

if (carouselImages.length > 0) {
    setInterval(switchImage, 4000); // Switch every 4 seconds
}

// Voice Read More Toggle
document.querySelectorAll('.read-more-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const content = btn.previousElementSibling;
        content.classList.toggle('expanded');
        btn.textContent = content.classList.contains('expanded') ? '閉じる' : '続きを読む';
    });
});

// Gallery Modal
const modal = document.getElementById('gallery-modal');
const modalImg = modal.querySelector('img');
document.querySelectorAll('.gallery-track img').forEach(img => {
    img.addEventListener('click', () => {
        modalImg.src = img.src;
        modal.style.display = 'flex';
    });
});
modal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Copy & Right Click Protection
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('copy', e => e.preventDefault());
document.addEventListener('keydown', e => {
    if (e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 'i' || e.key === 's')) e.preventDefault();
});

// Back to Top Button
const btnTop = document.getElementById('btn-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        btnTop.classList.add('show');
    } else {
        btnTop.classList.remove('show');
    }
});

// Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const spNav = document.getElementById('sp-nav');
const spNavLinks = document.querySelectorAll('.sp-nav a');

if (hamburger && spNav) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        spNav.classList.toggle('active');
        document.body.style.overflow = spNav.classList.contains('active') ? 'hidden' : '';
    });

    spNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            spNav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}
