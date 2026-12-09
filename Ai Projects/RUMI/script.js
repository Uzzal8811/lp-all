// Slider Gallery Logic
let currentIndex = 0;
const sliderWrapper = document.getElementById('slider-wrapper');
const thumbnails = document.querySelectorAll('.grid.grid-cols-3 .img-container');

// タッチ操作（スワイプ）のサポート
let startX = 0;
let endX = 0;

if (sliderWrapper) {
    sliderWrapper.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });

    sliderWrapper.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });
}

function handleSwipe() {
    const threshold = 50; // スワイプと判定するピクセル数
    if (startX - endX > threshold) {
        // 左スワイプ（次へ）
        window.nextImage();
    } else if (endX - startX > threshold) {
        // 右スワイプ（前へ）
        window.prevImage();
    }
}

function updateSlider(index) {
    currentIndex = index;
    const offset = -currentIndex * 100;
    if (sliderWrapper) {
        sliderWrapper.style.transform = `translateX(${offset}%)`;
    }

    thumbnails.forEach((t, i) => {
        if (i === currentIndex) t.classList.add('thumb-active');
        else t.classList.remove('thumb-active');
    });
}

window.changePreview = function (index, el) {
    updateSlider(index);
}

window.nextImage = function () {
    if (thumbnails.length > 0) {
        currentIndex = (currentIndex + 1) % thumbnails.length;
        updateSlider(currentIndex);
    }
}

window.prevImage = function () {
    if (thumbnails.length > 0) {
        currentIndex = (currentIndex - 1 + thumbnails.length) % thumbnails.length;
        updateSlider(currentIndex);
    }
}

// Auto slide gallery every 6 seconds
if (thumbnails.length > 0) {
    setInterval(window.nextImage, 6000);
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
const nav = document.getElementById('header-nav');
const spFixedCta = document.querySelector('.sp-fixed-cta');
const fvSection = document.querySelector('.fv');

const updateSpFixedCta = () => {
    if (!spFixedCta || !fvSection) return;

    const isSp = window.matchMedia('(max-width: 767px)').matches;
    const fvBottom = fvSection.getBoundingClientRect().bottom;

    spFixedCta.classList.toggle('is-hidden-on-fv', isSp && fvBottom > 80);
};

window.addEventListener('scroll', () => {
    const topBtn = document.getElementById('top-button');

    // Header toggle
    if (nav) {
        if (window.scrollY > 50) {
            nav.classList.add('bg-[#dcdcdc]/90', 'backdrop-blur-md', 'border-b', 'border-gray-400');
            nav.classList.remove('bg-transparent');
        } else {
            nav.classList.remove('bg-[#dcdcdc]/90', 'backdrop-blur-md', 'border-b', 'border-gray-400');
            nav.classList.add('bg-transparent');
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

    updateSpFixedCta();
});

window.addEventListener('resize', updateSpFixedCta);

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
        updateSpFixedCta();
    }, 100);
});

// Gallery & Lightbox Logic
document.addEventListener('DOMContentLoaded', () => {
    // 1. Featured image switcher
    const galleryFeatured = document.getElementById('gallery-featured');
    const galleryMainLink = document.getElementById('gallery-main-link');
    const galleryThumbs = document.querySelectorAll('.gallery-thumb');

    if (galleryFeatured && galleryThumbs.length > 0) {
        galleryThumbs.forEach(thumb => {
            thumb.addEventListener('click', () => {
                const newSrc = thumb.getAttribute('data-src');
                if (!newSrc) return;

                // Smooth fade transition
                galleryFeatured.style.opacity = '0';
                
                setTimeout(() => {
                    galleryFeatured.src = newSrc;
                    if (galleryMainLink) {
                        galleryMainLink.setAttribute('data-large', newSrc);
                    }
                    galleryFeatured.style.opacity = '1';
                }, 150);

                // Update active classes
                galleryThumbs.forEach(t => t.classList.remove('ring-2', 'ring-[#357c87]'));
                thumb.classList.add('ring-2', 'ring-[#357c87]');
            });
        });

        // Initialize active ring for default featured image
        galleryThumbs.forEach(thumb => {
            if (thumb.getAttribute('data-src') === galleryFeatured.getAttribute('src')) {
                thumb.classList.add('ring-2', 'ring-[#357c87]');
            }
        });
    }

    // 2. Lightbox popup modal
    const galleryModal = document.getElementById('gallery-modal');
    const modalImage = document.getElementById('modal-image');
    const modalClose = document.getElementById('modal-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (galleryItems.length > 0 && galleryModal && modalImage) {
        galleryItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const imgSrc = item.getAttribute('data-large') || item.querySelector('img').getAttribute('src');
                modalImage.src = imgSrc;
                galleryModal.classList.remove('opacity-0', 'pointer-events-none');
                document.body.style.overflow = 'hidden';
            });
        });

        const closeModal = () => {
            galleryModal.classList.add('opacity-0', 'pointer-events-none');
            document.body.style.overflow = 'auto';
            setTimeout(() => {
                modalImage.src = '';
            }, 300);
        };

        if (modalClose) modalClose.addEventListener('click', closeModal);
        
        galleryModal.addEventListener('click', (e) => {
            if (e.target === galleryModal || e.target.closest('#modal-close') === null && e.target !== modalImage) {
                closeModal();
            }
        });
    }
});

// Disable context menu and text selection/copying globally
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});
document.addEventListener('copy', (e) => {
    e.preventDefault();
});
document.addEventListener('selectstart', (e) => {
    e.preventDefault();
});
