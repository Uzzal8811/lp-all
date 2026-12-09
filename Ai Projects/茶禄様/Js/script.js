document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Right click & Copy Prevention
    document.addEventListener("contextmenu", (e) => e.preventDefault());
    document.addEventListener("copy", (e) => e.preventDefault());
    document.addEventListener("dragstart", (e) => e.preventDefault());

    // 2. Hamburger Menu
    const menuBtn = document.getElementById("menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const closeBtn = document.getElementById("close-btn");
    const menuLinks = document.querySelectorAll("#mobile-menu a");

    function openMenu() {
        mobileMenu.classList.remove("hidden");
        setTimeout(() => {
            mobileMenu.classList.remove("opacity-0");
            mobileMenu.classList.add("opacity-100");
        }, 10);
    }
    function closeMenu() {
        mobileMenu.classList.remove("opacity-100");
        mobileMenu.classList.add("opacity-0");
        setTimeout(() => {
            mobileMenu.classList.add("hidden");
        }, 300);
    }

    if(menuBtn) menuBtn.addEventListener("click", openMenu);
    if(closeBtn) closeBtn.addEventListener("click", closeMenu);
    menuLinks.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // 3. Swiper: Voice (Testimonial)
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1.2,
        spaceBetween: 20,
        loop: false, 
        centeredSlides: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        breakpoints: {
            768: { 
                slidesPerView: 2, 
                spaceBetween: 30,
                centeredSlides: false 
            },
            1024: { 
                slidesPerView: 3, 
                spaceBetween: 40,
                centeredSlides: false
            }
        }
    });

    // 4. Luminous Lightbox (Professional Setup)
    if(!window.luminousInitialized) {
        const luminousItems = document.querySelectorAll('.luminous');
        if(luminousItems.length > 0) {
            new LuminousGallery(luminousItems, {
                arrowNavigation: true
            });
        }
        window.luminousInitialized = true;
    }

    // 5. Scroll Reveal Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(section => {
        revealObserver.observe(section);
    });

    // 6. Scroll to Top
    const ptBtn = document.getElementById("pagetop-btn");
    if(ptBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                ptBtn.classList.remove("opacity-0", "pointer-events-none");
                ptBtn.classList.add("opacity-100", "pointer-events-auto");
            } else {
                ptBtn.classList.remove("opacity-100", "pointer-events-auto");
                ptBtn.classList.add("opacity-0", "pointer-events-none");
            }
        });
        ptBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 7. Smooth Scroll for all anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== "#") {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});
