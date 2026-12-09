document.addEventListener('DOMContentLoaded', () => {
    // --- Header Scroll Effect ---
    const header = document.getElementById('header');
    const hero = document.querySelector('.hero');
    
    // Back to Top Button Visibility
    const backToTop = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        const heroHeight = hero.offsetHeight;
        if (window.scrollY > heroHeight - 80) { // Appear slightly before hero ends
            header.classList.add('visible');
            backToTop.classList.add('visible');
        } else {
            header.classList.remove('visible');
            backToTop.classList.remove('visible');
        }
    });

    // --- Mobile Menu Toggle ---
    const toggles = document.querySelectorAll('.toggle-trigger');
    const navLinks = document.getElementById('nav-links');

    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Sync all toggles (open/close animation)
            toggles.forEach(t => {
                t.classList.toggle('open');
                const spans = t.querySelectorAll('span');
                if (t.classList.contains('open')) {
                    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                    spans[1].style.opacity = '0';
                    spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
                } else {
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            });
        });
    });

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.9;
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // --- Smooth Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                toggles.forEach(t => {
                    t.classList.remove('open');
                    const spans = t.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                });
            }

            if (targetId === '#') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            } else if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Voice "Read More" Toggle
    const moreButtons = document.querySelectorAll('.voice-more-btn');
    moreButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const text = btn.previousElementSibling;
            text.classList.toggle('expanded');
            if (text.classList.contains('expanded')) {
                btn.textContent = '閉じる';
            } else {
                btn.textContent = 'もっと見る';
            }
        });
    });
});
