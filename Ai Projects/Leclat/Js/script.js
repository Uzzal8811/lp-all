document.addEventListener('DOMContentLoaded', () => {

    // 1. Swiper FV Initialization
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        speed: 2000,
    });

    // 2. Hamburger Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const spMenu = document.getElementById('sp-menu');
    const closeBtn = document.getElementById('close-btn');
    const spLinks = document.querySelectorAll('.sp-link');

    const toggleMenu = () => {
        menuBtn.classList.toggle('open');
        spMenu.classList.toggle('open');
        document.body.classList.toggle('overflow-hidden');
    };

    menuBtn.addEventListener('click', toggleMenu);
    closeBtn.addEventListener('click', toggleMenu);
    spLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // 3. Header Scroll Effect & Back to Top Button
    const header = document.getElementById('header');
    const btt = document.getElementById('btt');

    const handleScroll = () => {
        if (window.scrollY > 100) {
            header.classList.add('bg-white', 'shadow-md', 'py-2');
            header.classList.remove('transparent', 'py-4');
            btt.classList.add('active');
        } else {
            header.classList.add('transparent', 'py-4');
            header.classList.remove('bg-white', 'shadow-md', 'py-2');
            btt.classList.remove('active');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check


    // 4. Fade In Animation (Intersection Observer)
    const fadeElems = document.querySelectorAll('.fade-in');
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElems.forEach(elem => {
        observer.observe(elem);
    });

    // 5. Gallery Modal Logic
    const galleryImages = [
        'img/gallery1.jpg', 'img/gallery2.jpg', 'img/gallery3.jpg', 'img/gallery4.jpg',
        'img/gallery5.jpg', 'img/gallery6.jpg', 'img/gallery7.jpg', 'img/gallery8.jpg',
        'img/10.jpg', 'img/11.jpg', 'img/12.jpg', 'img/20.jpg',
        'img/fv1.jpg', 'img/fv2.jpg', 'img/fv3.jpg', 'img/about.jpg'
    ];
    let currentImgIdx = 0;
    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-img');

    window.openGalleryModal = (idx) => {
        currentImgIdx = idx;
        modalImg.src = galleryImages[currentImgIdx];
        modal.classList.add('flex');
        document.body.classList.add('overflow-hidden');
    };

    window.closeGalleryModal = () => {
        modal.classList.remove('flex');
        document.body.classList.remove('overflow-hidden');
    };

    window.nextModalImg = () => {
        currentImgIdx = (currentImgIdx + 1) % galleryImages.length;
        modalImg.src = galleryImages[currentImgIdx];
    };

    window.prevModalImg = () => {
        currentImgIdx = (currentImgIdx - 1 + galleryImages.length) % galleryImages.length;
        modalImg.src = galleryImages[currentImgIdx];
    };

    // 6. Right Click Disable
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

    // 7. Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }

            const target = document.querySelector(targetId);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


});
