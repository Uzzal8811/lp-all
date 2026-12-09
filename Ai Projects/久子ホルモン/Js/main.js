document.addEventListener('DOMContentLoaded', function() {
    // Swiper FV
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        speed: 1500,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        loop: true,
    });

    // Swiper Voice
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        }
    });

    // ... [Other logics same as before] ...

    // Hamburger Logic
    const menuOpen = document.getElementById('menu-open');
    const menuClose = document.getElementById('menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuLinks = document.querySelectorAll('.menu-link');

    if(menuOpen) {
        menuOpen.onclick = () => {
            mobileMenu.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }
    if(menuClose) {
        menuClose.onclick = () => {
            mobileMenu.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
    menuLinks.forEach(link => {
        link.onclick = () => {
            mobileMenu.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Back to top Logic
    const btt = document.getElementById('back-to-top');
    window.onscroll = function() {
        if (document.body.scrollTop > 500 || document.documentElement.scrollTop > 500) {
            btt.style.display = "flex";
        } else {
            btt.style.display = "none";
        }
    };
    if(btt) {
        btt.onclick = () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
    }

    // Lightbox Modal Logic - Linked to CSS Marquee
    const getGalleryItems = () => Array.from(document.querySelectorAll('.marquee-item:not(.swiper-slide-duplicate) img')).map(img => img.src);
    let galleryItems = getGalleryItems();
    let currentModalIndex = 0;

    window.openModal = function(src) {
        const modalImg = document.getElementById('modalImg');
        const imageModal = document.getElementById('imageModal');
        const modalNavs = document.querySelectorAll('.modal-nav');
        if(modalImg && imageModal) {
            galleryItems = getGalleryItems(); // Refresh items
            currentModalIndex = galleryItems.indexOf(src);
            modalImg.src = src;
            imageModal.style.display = "block";
            document.body.style.overflow = 'hidden'; 

            // Only show prev/next buttons if image is in gallery
            if(currentModalIndex === -1) {
                modalNavs.forEach(nav => nav.style.display = "none");
            } else {
                modalNavs.forEach(nav => nav.style.display = "flex");
            }
        }
    }

    window.closeModal = function() {
        const imageModal = document.getElementById('imageModal');
        if(imageModal) {
            imageModal.style.display = "none";
            document.body.style.overflow = 'auto'; 
        }
    }

    window.changeModalImage = function(direction) {
        currentModalIndex = (currentModalIndex + direction + galleryItems.length) % galleryItems.length;
        const modalImg = document.getElementById('modalImg');
        if(modalImg) {
            modalImg.src = galleryItems[currentModalIndex];
        }
    }

    // Scroll Reveal Animation (Selective)
    const observerOptions = {
        threshold: 0.1
    };
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // Prevent Right Click
    document.addEventListener('contextmenu', (e) => e.preventDefault());
});
