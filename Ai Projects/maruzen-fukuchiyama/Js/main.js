document.addEventListener('DOMContentLoaded', () => {
    // Hamburger Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const spNav = document.getElementById('spNav');
    const spNavLinks = document.querySelectorAll('.sp-nav-link');

    if (hamburger && spNav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            spNav.classList.toggle('active');
            
            // Toggle body scroll
            if (spNav.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close on link click
        spNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                spNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Site Protection: Disable Right-click and Copy
    document.addEventListener('contextmenu', e => e.preventDefault());
    document.addEventListener('copy', (e) => {
        e.preventDefault();
        return false;
    });

    // Back to Top Button
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });

    // Reveal on Scroll using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        threshold: 0.15, // Reveal when 15% of the element is visible
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Recommended Menu Lightbox Logic
    const carouselItems = document.querySelectorAll('.carousel-item');
    if (carouselItems.length > 0) {
        const lightbox = document.getElementById('menuLightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxClose = document.querySelector('.lightbox-close');

        carouselItems.forEach(item => {
            item.addEventListener('click', () => {
                lightboxImg.src = item.src;
                lightbox.style.display = 'flex';
                document.body.style.overflow = 'hidden'; // Prevent scroll
            });
        });

        const closeLightbox = () => {
            lightbox.style.display = 'none';
            document.body.style.overflow = '';
        };

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }
        if (lightbox) {
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) closeLightbox();
            });
        }
    }

});
