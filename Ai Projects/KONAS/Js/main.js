// WOW.js Initialization
new WOW().init();

// Hamburger Menu Logic
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMenu() {
    menuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex');
    // Prevent body scroll when menu is open
    if (mobileMenu.classList.contains('flex')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

menuBtn.addEventListener('click', toggleMenu);
mobileLinks.forEach(link => {
    link.addEventListener('click', toggleMenu);
});

// Gallery Modal Logic
const galleryItems = document.querySelectorAll('.gallery-item');
const galleryModal = document.getElementById('gallery-modal');
const modalImg = document.getElementById('modal-img');
const modalClose = document.getElementById('modal-close');

function openModal(imgSrc) {
    modalImg.src = imgSrc;
    galleryModal.classList.remove('hidden');
    galleryModal.classList.add('flex');

    // Trigger reflow
    void galleryModal.offsetWidth;

    galleryModal.classList.remove('opacity-0');
    modalImg.classList.remove('scale-95');
    modalImg.classList.add('scale-100');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    galleryModal.classList.add('opacity-0');
    modalImg.classList.remove('scale-100');
    modalImg.classList.add('scale-95');

    setTimeout(() => {
        galleryModal.classList.add('hidden');
        galleryModal.classList.remove('flex');
        modalImg.src = '';
        document.body.style.overflow = '';
    }, 300); // Wait for transition
}

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) openModal(img.src);
    });
});

modalClose.addEventListener('click', closeModal);

// Close on clicking outside image
galleryModal.addEventListener('click', (e) => {
    if (e.target === galleryModal) {
        closeModal();
    }
});

// Close on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !galleryModal.classList.contains('hidden')) {
        closeModal();
    }
});

// FV Image Slider Logic
const fvSlots = document.querySelectorAll('.fv-slot');

let currentlyShowing = [];
fvSlots.forEach(slot => {
    const currentImg = slot.querySelector('.fv-current');
    currentlyShowing.push(currentImg.getAttribute('src'));
});

function rotateFvImages() {
    if (fvSlots.length !== 3) return;

    // Shift the array to rotate images
    // slot 0 gets slot 1's image, slot 1 gets slot 2's, slot 2 gets slot 0's
    const newShowing = [
        currentlyShowing[1],
        currentlyShowing[2],
        currentlyShowing[0]
    ];

    fvSlots.forEach((slot, index) => {
        const currentImgEl = slot.querySelector('.fv-current');
        const nextImgEl = slot.querySelector('.fv-next');
        const nextImgSrc = newShowing[index];

        nextImgEl.src = nextImgSrc;

        nextImgEl.onload = () => {
            nextImgEl.classList.remove('opacity-0');
            nextImgEl.classList.add('opacity-100');

            setTimeout(() => {
                currentImgEl.src = nextImgSrc;
                nextImgEl.classList.remove('transition-all', 'duration-1000', 'opacity-100');
                nextImgEl.classList.add('opacity-0');
                void nextImgEl.offsetWidth;
                nextImgEl.classList.add('transition-all', 'duration-1000');
            }, 1050);
        };
    });

    currentlyShowing = newShowing;
}

// Rotate all images simultaneously every 4 seconds
setInterval(rotateFvImages, 4000);

// Work Section Image Hover Logic
function setupWorkHoverImages(categoryId, defaultImgSrc) {
    const currentImg = document.getElementById(`work-display-${categoryId}-current`);
    const nextImg = document.getElementById(`work-display-${categoryId}-next`);
    if (!currentImg || !nextImg) return;

    const items = document.querySelectorAll(`.work-item-${categoryId}`);
    let fadeTimeout;

    function triggerFade(newSrc, isIcon) {
        // If it's already showing the target, ignore
        if (currentImg.src.includes(newSrc.replace('./', ''))) return;

        nextImg.src = newSrc;

        // Both icon and default image will fill 100% of the box
        nextImg.classList.add('object-cover');
        nextImg.classList.remove('object-contain', 'p-4');

        nextImg.onload = () => {
            nextImg.classList.remove('opacity-0');
            nextImg.classList.add('opacity-100');

            clearTimeout(fadeTimeout);
            fadeTimeout = setTimeout(() => {
                currentImg.src = nextImg.src;
                currentImg.classList.add('object-cover');
                currentImg.classList.remove('object-contain', 'p-4');

                nextImg.classList.remove('opacity-100', 'transition-all', 'duration-500');
                nextImg.classList.add('opacity-0');
                void nextImg.offsetWidth; // Reflow
                nextImg.classList.add('transition-all', 'duration-500');
            }, 500); // Wait for transition
        };
    }

    items.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const imgSrc = item.getAttribute('data-img');
            if (imgSrc) triggerFade(imgSrc, true);
        });
        item.addEventListener('mouseleave', () => {
            triggerFade(defaultImgSrc, false);
        });
    });
}

setupWorkHoverImages(1, './img/gallery3.webp');
setupWorkHoverImages(2, './img/gallery4.webp');

// Back to Top Logic
const backToTopBtn = document.getElementById('back-to-top');
if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
            backToTopBtn.classList.add('opacity-100', 'pointer-events-auto');
        } else {
            backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
            backToTopBtn.classList.remove('opacity-100', 'pointer-events-auto');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 右クリック禁止
document.addEventListener('contextmenu', event => event.preventDefault());

// コピー禁止（キーボードショートカットなどによるコピーを防ぐ）
document.addEventListener('copy', event => event.preventDefault());
