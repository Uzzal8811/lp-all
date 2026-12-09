// ========================================
// Disable Right-Click
// ========================================
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// ========================================
// Mobile Menu Toggle
// ========================================
const hamburgerBtn = document.getElementById('hamburgerBtn');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

function openMobileMenu() {
    mobileMenu.classList.add('active');
    hamburgerBtn.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    hamburgerBtn.classList.remove('active');
    document.body.style.overflow = '';
}

hamburgerBtn.addEventListener('click', () => {
    if (mobileMenu.classList.contains('active')) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
});
closeMenuBtn.addEventListener('click', closeMobileMenu);

// Close menu when clicking on a link
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// ========================================
// FV Swiper
// ========================================
const fvSwiper = new Swiper('.fv__swiper', {
    effect: 'fade',
    fadeEffect: {
        crossFade: true
    },
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    loop: true,
    speed: 1500,
    allowTouchMove: true,
});

// ========================================
// Gallery Swiper
// ========================================
const gallerySwiper = new Swiper('.gallery__swiper', {
    slidesPerView: 1.2,
    centeredSlides: true,
    spaceBetween: 20,
    loop: true,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        640: {
            slidesPerView: 2,
            centeredSlides: false,
            spaceBetween: 20,
        },
        1024: {
            slidesPerView: 2.5,
            centeredSlides: false,
            spaceBetween: 30,
        },
    },
});

// ========================================
// Gallery Modal
// ========================================
const galleryImages = document.querySelectorAll('.gallery__image');
const galleryModal = document.getElementById('galleryModal');
const modalImage = document.getElementById('modalImage');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalPrevBtn = document.getElementById('modalPrevBtn');
const modalNextBtn = document.getElementById('modalNextBtn');

let currentImageIndex = 0;
const galleryImageSources = Array.from(galleryImages).map(img => ({
    src: img.src,
    alt: img.alt
}));

function openGalleryModal(index) {
    currentImageIndex = index;
    updateModalImage();
    galleryModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeGalleryModal() {
    galleryModal.classList.remove('active');
    document.body.style.overflow = '';
}

function updateModalImage() {
    const imageData = galleryImageSources[currentImageIndex];
    modalImage.src = imageData.src;
    modalImage.alt = imageData.alt;
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImageSources.length) % galleryImageSources.length;
    updateModalImage();
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImageSources.length;
    updateModalImage();
}

// Event Listeners
galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => openGalleryModal(index));
});

modalCloseBtn.addEventListener('click', closeGalleryModal);
modalPrevBtn.addEventListener('click', showPrevImage);
modalNextBtn.addEventListener('click', showNextImage);

// Close modal when clicking outside the image
galleryModal.addEventListener('click', (e) => {
    if (e.target === galleryModal) {
        closeGalleryModal();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!galleryModal.classList.contains('active')) return;

    if (e.key === 'Escape') {
        closeGalleryModal();
    } else if (e.key === 'ArrowLeft') {
        showPrevImage();
    } else if (e.key === 'ArrowRight') {
        showNextImage();
    }
});

// ========================================
// Voice Swiper
// ========================================
const voiceSwiper = new Swiper('.voice__swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    breakpoints: {
        640: {
            slidesPerView: 2,
            spaceBetween: 20,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
    },
});

// ========================================
// Back to Top Button
// ========================================
const backToTopBtn = document.getElementById('backToTop');

function toggleBackToTopButton() {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

window.addEventListener('scroll', toggleBackToTopButton);
backToTopBtn.addEventListener('click', scrollToTop);

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Skip if href is just "#"
        if (href === '#') {
            e.preventDefault();
            return;
        }

        const target = document.querySelector(href);

        if (target) {
            e.preventDefault();
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Header Scroll Effect
// ========================================
const header = document.querySelector('.header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 100) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }

    lastScrollTop = scrollTop;
});

// ========================================
// Intersection Observer for Reveal Animations
// ========================================
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Observe elements with reveal class
document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});



// ========================================
// Parallax Effect for Menu Recommend Section
// ========================================
const parallaxSection = document.querySelector('.menu-recommend__parallax');

if (parallaxSection && window.innerWidth >= 768) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxOffset = scrolled * 0.5;
        parallaxSection.style.backgroundPositionY = `${parallaxOffset}px`;
    });
}

// ========================================
// Console Message
// ========================================
console.log('%c恵比寿山の上バル', 'font-size: 24px; font-weight: bold; color: #3d2817;');
console.log('%cWebsite developed with modern web technologies', 'font-size: 12px; color: #666;');
