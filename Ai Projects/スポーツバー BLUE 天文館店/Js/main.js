document.addEventListener('DOMContentLoaded', () => {
    // Hamburger Menu
    const menuOpen = document.getElementById('menu-open');
    const menuClose = document.getElementById('menu-close');
    const spMenu = document.getElementById('sp-menu');
    const spMenuLinks = spMenu.querySelectorAll('a');

    if (menuOpen && spMenu) {
        menuOpen.addEventListener('click', () => {
            spMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    const closeMenu = () => {
        if (spMenu) {
            spMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    if (menuClose) menuClose.addEventListener('click', closeMenu);
    spMenuLinks.forEach(link => link.addEventListener('click', closeMenu));


    // Marquee Gallery Logic
    const marqueeInner = document.getElementById('marquee-inner');
    if (marqueeInner) {
        // Duplicate items for seamless scroll
        const items = marqueeInner.innerHTML;
        marqueeInner.innerHTML = items + items + items; // Triple for safety in large screens
    }

    // Lightbox (Luminous) with Gallery Support (Next/Prev)
    if (typeof LuminousGallery !== 'undefined') {
        const galleryElements = document.querySelectorAll('.luminous');
        if (galleryElements.length > 0) {
            new LuminousGallery(galleryElements, {
                arrowNavigation: true,
            }, {
                caption: (trigger) => trigger.querySelector('img').getAttribute('alt'),
                closeOnScroll: false,
            });
        }
    }

    // Fade-in Animation (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .zoom-in').forEach(el => {
        observer.observe(el);
    });

    // Floating UI (To Top & CTA) Visibility
    const toTopBtn = document.getElementById('to-top');
    const ctaFloating = document.querySelector('.cta-floating');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        const triggerPoint = 500; // Trigger after 500px scroll

        // To Top Button
        if (toTopBtn) {
            if (scrollY > 600) {
                toTopBtn.style.opacity = '1';
                toTopBtn.style.transform = 'translateY(0)';
            } else {
                toTopBtn.style.opacity = '0';
                toTopBtn.style.transform = 'translateY(1rem)';
            }
        }

        // Floating CTA (SP only logic handled by CSS, but class toggled here)
        if (ctaFloating) {
            if (scrollY > triggerPoint) {
                ctaFloating.classList.add('is-active');
            } else {
                ctaFloating.classList.remove('is-active');
            }
        }
    });

    if (toTopBtn) {
        toTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Smooth Scroll with Header Offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Copy Prevention (Extra measure)
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 'i')) {
            e.preventDefault();
        }
    });
});
