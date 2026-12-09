document.addEventListener('DOMContentLoaded', function() {
    /* --- Swiper: FV (Fade) --- */
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        speed: 1500,
        on: {
            slideChange: function () {
                const pagNums = document.querySelectorAll('.pag-num');
                const realIndex = this.realIndex;
                pagNums.forEach((num, index) => {
                    if (index === realIndex) {
                        num.classList.add('active');
                    } else {
                        num.classList.remove('active');
                    }
                });
            }
        }
    });


    /* --- Swiper: Kids Space Gallery --- */
    const kidsSpaceSwiper = new Swiper('.kids-space-swiper', {
        loop: true,
        autoplay: {
            delay: 3500,
            disableOnInteraction: false,
        },
        speed: 800,
        pagination: {
            el: '.kids-space-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.kids-space-next',
            prevEl: '.kids-space-prev',
        },
        effect: 'slide',
    });

    /* --- Swiper: Facility Auto Slideshow --- */
    const facilitySwiper = new Swiper('.facility-swiper', {
        loop: true,
        autoplay: {
            delay: 2800,
            disableOnInteraction: false,
        },
        speed: 700,
        pagination: {
            el: '.facility-pagination',
            clickable: true,
        },
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
    });




    /* --- Hamburger Menu --- */
    const menuBtn = document.getElementById('menu-toggle');
    const closeBtn = document.getElementById('menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuLinks = mobileMenu.querySelectorAll('a');

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
    });

    closeBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
    });

    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    /* --- Header Scroll Effect --- */
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* --- Scroll to Top --- */
    const topBtn = document.getElementById('top-btn');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            topBtn.classList.remove('opacity-0', 'pointer-events-none');
            topBtn.classList.add('opacity-100');
        } else {
            topBtn.classList.add('opacity-0', 'pointer-events-none');
            topBtn.classList.remove('opacity-100');
        }
    });

    topBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* --- Intersection Observer for Animations --- */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    /* --- Prevent Right-Click --- */
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        // alert('Right-click is disabled to protect content.'); 
    });

    /* --- Luminous (Lightbox) --- removed: gallery replaced by Kids Space swiper --- */
});
