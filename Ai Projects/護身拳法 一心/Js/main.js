// Goshinkenpou Isshin LP Main Script

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize WOW.js for scroll animations
    if (typeof WOW !== 'undefined') {
        new WOW({
            boxClass: 'wow',      // default
            animateClass: 'animated', // default
            offset: 100,          // trigger animations 100px from viewport bottom
            mobile: true,         // trigger animations on mobile devices
            live: true            // act on asynchronously loaded content
        }).init();
    }

    // 2. Initialize Parallax.js
    const scene = document.getElementById('scene');
    if (scene && typeof Parallax !== 'undefined') {
        new Parallax(scene);
    }

    // 3. Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').slice(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for sticky header
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Header Background Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});
