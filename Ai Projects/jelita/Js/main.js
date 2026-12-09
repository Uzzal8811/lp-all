document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Swiper.js - First View (Crossfade)
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        speed: 1500,
        allowTouchMove: true,
    });

    // 3. Swiper.js - Voice
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1.1,
        spaceBetween: 20,
        centeredSlides: true,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.voice-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 30,
                centeredSlides: false,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 40,
                centeredSlides: false,
            }
        }
    });

    // 4. Header Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. Mobile Menu Toggle
    const menuOpen = document.getElementById('menu-open');
    const menuClose = document.getElementById('menu-close');
    const spNav = document.getElementById('sp-nav');
    const menuLinks = document.querySelectorAll('.menu-link');

    menuOpen.addEventListener('click', () => {
        spNav.classList.remove('translate-x-full');
    });

    menuClose.addEventListener('click', () => {
        spNav.classList.add('translate-x-full');
    });

    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            spNav.classList.add('translate-x-full');
        });
    });

    // 5. Back to Top Button
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('translate-y-0', 'opacity-100');
            backToTop.classList.remove('translate-y-20', 'opacity-0');
        } else {
            backToTop.classList.remove('translate-y-0', 'opacity-100');
            backToTop.classList.add('translate-y-20', 'opacity-0');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 6. Security - Disable Right-Click and Copy
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });

    document.addEventListener('copy', (e) => {
        e.preventDefault();
    });

    document.addEventListener('keydown', (e) => {
        // Disable F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
        if (
            e.keyCode === 123 || 
            (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74)) || 
            (e.ctrlKey && e.keyCode === 85)
        ) {
            e.preventDefault();
        }
    });

});

// 7. Modal Functionality for Gallery
let currentImageIndex = 0;
const galleryImages = [
    'img/g1.jpg',
    'img/g2.jpg',
    'img/g3.jpg',
    'img/g4.jpg',
    'img/g5.jpg',
    'img/g6.jpg'
];

function openModal(src) {
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    
    // Find index of the clicked image
    const cleanSrc = src.replace(/\\/g, '/');
    const index = galleryImages.findIndex(img => cleanSrc.includes(img));
    if (index !== -1) {
        currentImageIndex = index;
    } else {
        currentImageIndex = 0;
    }
    
    modalImg.src = galleryImages[currentImageIndex];
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden'; // Stop scrolling
}

function closeModal(event) {
    // Only close if no event is passed, or if we clicked the overlay itself, or clicked the close button
    if (!event || event.target === event.currentTarget || event.target.closest('.modal-close')) {
        const modal = document.getElementById('modal');
        modal.classList.remove('flex');
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Enable scrolling
    }
}

function nextImage(event) {
    if (event) event.stopPropagation();
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    document.getElementById('modal-img').src = galleryImages[currentImageIndex];
}

function prevImage(event) {
    if (event) event.stopPropagation();
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    document.getElementById('modal-img').src = galleryImages[currentImageIndex];
}

