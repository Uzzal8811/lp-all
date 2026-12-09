/* ========================================
   株式会社デントリペア・オゴマ LP
   Interactive JavaScript
   ======================================== */

// ========================================
// 1. DOM Content Loaded
// ========================================

document.addEventListener('DOMContentLoaded', function () {

    // ========================================
    // 2. Swiper Initialization
    // ========================================

    // FV Swiper (First View)
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        speed: 1500,
        loop: true,
        allowTouchMove: true,
        simulateTouch: true,
        touchRatio: 1,
        touchAngle: 45,
        grabCursor: true,
    });

    // Gallery Swiper
    const gallerySwiper = new Swiper('.gallery-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 20,
            },
        },
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        speed: 800,
    });

    // ========================================
    // 3. Hamburger Menu
    // ========================================

    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');

    // Open mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close mobile menu
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', function () {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Close menu when clicking on a link
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ========================================
    // 4. Smooth Scroll
    // ========================================

    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Skip if it's just "#"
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
    // 5. Header Scroll Effect
    // ========================================

    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        // Add scrolled class when scrolled down
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ========================================
    // 6. Back to Top Button
    // ========================================

    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        window.addEventListener('scroll', function () {
            if (window.pageYOffset > 500) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ========================================
    // 7. Lightbox (Modal) for Gallery
    // ========================================

    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    const galleryImages = document.querySelectorAll('.gallery-image');

    // Open lightbox when clicking on gallery images
    galleryImages.forEach(image => {
        image.addEventListener('click', function () {
            const imageSrc = this.getAttribute('src');
            const imageAlt = this.getAttribute('alt');

            lightboxImage.setAttribute('src', imageSrc);
            lightboxImage.setAttribute('alt', imageAlt);
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close lightbox
    if (lightboxClose) {
        lightboxClose.addEventListener('click', function () {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Close lightbox when clicking on background
    if (lightbox) {
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Close lightbox with ESC key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ========================================
    // 8. Fixed CTA Visibility Control
    // ========================================

    const fixedCta = document.getElementById('fixedCta');

    if (fixedCta) {
        window.addEventListener('scroll', function () {
            const footer = document.querySelector('.footer');
            const footerTop = footer.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            // Hide fixed CTA when footer is visible
            if (footerTop < windowHeight) {
                fixedCta.style.opacity = '0';
                fixedCta.style.pointerEvents = 'none';
            } else {
                fixedCta.style.opacity = '1';
                fixedCta.style.pointerEvents = 'auto';
            }
        });
    }

    // ========================================
    // 9. Disable Right Click (Copy Protection)
    // ========================================

    document.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        return false;
    });

    // Disable text selection drag
    document.addEventListener('selectstart', function (e) {
        // Allow selection in input fields
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return true;
        }
        // Prevent selection elsewhere
        e.preventDefault();
        return false;
    });

    // Disable keyboard shortcuts for copying
    document.addEventListener('keydown', function (e) {
        // Ctrl+C, Ctrl+X, Ctrl+U, Ctrl+S, F12
        if (
            (e.ctrlKey && (e.key === 'c' || e.key === 'x' || e.key === 'u' || e.key === 's')) ||
            e.key === 'F12'
        ) {
            e.preventDefault();
            return false;
        }
    });

    // ========================================
    // 10. Intersection Observer for Animations
    // ========================================

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections for fade-in animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });

    // ========================================
    // 11. Loading Animation (Optional)
    // ========================================

    window.addEventListener('load', function () {
        document.body.classList.add('loaded');

        // Trigger FV animation
        const fvSection = document.querySelector('.fv-section');
        if (fvSection) {
            fvSection.style.opacity = '1';
        }
    });

    // ========================================
    // 12. Responsive Image Loading
    // ========================================

    function updateResponsiveImages() {
        const pictures = document.querySelectorAll('picture');
        pictures.forEach(picture => {
            const sources = picture.querySelectorAll('source');
            sources.forEach(source => {
                // Force browser to re-evaluate media queries
                source.setAttribute('media', source.getAttribute('media'));
            });
        });
    }

    // Update on resize
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            updateResponsiveImages();
        }, 250);
    });

    // ========================================
    // 13. Performance Optimization
    // ========================================

    // Lazy load images (if needed in future)
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[data-src]');

        const imageObserver = new IntersectionObserver(function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ========================================
    // 14. Accessibility Enhancements
    // ========================================

    // Add keyboard navigation for mobile menu
    if (hamburger) {
        hamburger.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    }

    // Add keyboard navigation for lightbox close
    if (lightboxClose) {
        lightboxClose.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    }

    // ========================================
    // 15. Console Message (Branding)
    // ========================================

    console.log('%c株式会社デントリペア・オゴマ', 'font-size: 24px; font-weight: bold; color: #0A2463;');
    console.log('%cWebsite developed with premium design standards', 'font-size: 14px; color: #3E92CC;');
    console.log('%c© 2026 All Rights Reserved', 'font-size: 12px; color: #6C757D;');

    // ========================================
    // 16. Debug Mode (Development Only)
    // ========================================

    // Uncomment for debugging
    /*
    window.addEventListener('scroll', function() {
        console.log('Scroll Position:', window.pageYOffset);
    });
    */

}); // End of DOMContentLoaded

// ========================================
// 17. Additional Utility Functions
// ========================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ========================================
// 18. Browser Detection (if needed)
// ========================================

const userAgent = navigator.userAgent.toLowerCase();
const isMobile = /iphone|ipad|ipod|android|blackberry|windows phone/.test(userAgent);
const isTablet = /ipad|android(?!.*mobile)/.test(userAgent);
const isDesktop = !isMobile && !isTablet;

// Add classes to body for device-specific styling
if (isMobile) {
    document.body.classList.add('is-mobile');
}
if (isTablet) {
    document.body.classList.add('is-tablet');
}
if (isDesktop) {
    document.body.classList.add('is-desktop');
}

// ========================================
// 19. Error Handling
// ========================================

window.addEventListener('error', function (e) {
    console.error('JavaScript Error:', e.message);
    // In production, you might want to send this to an error tracking service
});

// ========================================
// 20. Service Worker Registration (Future Enhancement)
// ========================================

/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js').then(
            function(registration) {
                console.log('ServiceWorker registration successful');
            },
            function(err) {
                console.log('ServiceWorker registration failed: ', err);
            }
        );
    });
}
*/
