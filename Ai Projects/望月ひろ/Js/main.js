document.addEventListener('DOMContentLoaded', () => {
    // 1. First View Swiper (Fade effect)
    const fvSwiper = new Swiper('.fv-swiper', {
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 2000,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: false,
        navigation: false,
    });

    // 2. Gallery Swiper (Carousel)
    const gallerySwiper = new Swiper('.gallery-swiper', {
        slidesPerView: 1.5,
        spaceBetween: 20,
        centeredSlides: true,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 60,
            }
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        }
    });

    // 3. Luminous Lightbox
    const galleryLinks = document.querySelectorAll('.gallery-link');
    if (galleryLinks.length > 0) {
        galleryLinks.forEach(link => {
            new Luminous(link);
        });
    }

    // 4. Hamburger Menu Logic
    const btn = document.getElementById('hamburger-btn');
    const menu = document.getElementById('hamburger-menu');
    const closeBtn = document.getElementById('hamburger-close');
    const menuLinks = document.querySelectorAll('.menu-link');

    const toggleMenu = () => {
        menu.classList.toggle('is-active');
        document.body.classList.toggle('overflow-hidden');
    };

    if (btn) btn.addEventListener('click', toggleMenu);
    if (closeBtn) closeBtn.addEventListener('click', toggleMenu);
    
    // Close menu when a link is clicked
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('is-active');
            document.body.classList.remove('overflow-hidden');
        });
    });

    // 5. Page Top Button
    const pageTop = document.getElementById('page-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            pageTop.style.display = 'flex';
        } else {
            pageTop.style.display = 'none';
        }
    });
    
    // Smooth scroll for anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('header').offsetHeight;
                window.scrollTo({
                    top: target.offsetTop - headerHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 6. Right-Click Disable (As requested)
    window.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

    // 7. Scroll Indicator Animation manually handled by CSS, 
    // but we can add some scroll reveal here if we want more "flair"
    const sections = document.querySelectorAll('section');
    const options = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-reveal'); // We'll add this CSS
                observer.unobserve(entry.target);
            }
        });
    }, options);

    sections.forEach(section => {
        section.style.opacity = "0";
        section.style.transform = "translateY(30px)";
        section.style.transition = "all 0.8s ease-out";
        observer.observe(section);
    });
});
