document.addEventListener('DOMContentLoaded', () => {

    // 1. Scroll Reveal Animations (Intersection Observer)
    const animElements = document.querySelectorAll('.fade-in, .reveal-up, .reveal-left, .reveal-right, .reveal-zoom');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    animElements.forEach(el => observer.observe(el));

    // 2. Hamburger Menu Logic (Fix for SP)
    const toggle = document.getElementById('menu-toggle');
    const close = document.getElementById('menu-close');
    const menu = document.getElementById('mobile-menu');
    const links = document.querySelectorAll('.mobile-link');

    const openMenu = () => {
        menu.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        menu.classList.add('translate-x-full');
        document.body.style.overflow = 'auto';
    };

    if (toggle) toggle.addEventListener('click', openMenu);
    if (close) close.addEventListener('click', closeMenu);
    links.forEach(link => link.addEventListener('click', closeMenu));

    // 3. Scroll Effects (Header & Scroll to Top)
    const header = document.querySelector('header');
    const scrollToTopBtn = document.getElementById('scrollToTop');

    window.addEventListener('scroll', () => {
        // Header transition
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }

        // Scroll to Top visibility
        if (window.pageYOffset > 500) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 4. FAQ Accordion
    const faqToggles = document.querySelectorAll('.faq-toggle');
    faqToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const content = toggle.nextElementSibling;
            const arrow = toggle.querySelector('span:last-child');
            
            faqToggles.forEach(other => {
                if(other !== toggle) {
                    other.nextElementSibling.style.height = '0px';
                    other.querySelector('span').parentElement.querySelector('span:last-child').style.transform = 'rotate(0deg)';
                }
            });

            if (content.style.height === '0px' || !content.style.height) {
                content.style.height = content.scrollHeight + 'px';
                arrow.style.transform = 'rotate(180deg)';
            } else {
                content.style.height = '0px';
                arrow.style.transform = 'rotate(0deg)';
            }
        });
    });

    // 5. Gallery Lightbox (Centered with Next/Prev)
    const modal = document.getElementById('gallery-modal');
    const modalImg = modal.querySelector('.modal-content');
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
    const modalClose = document.getElementById('modal-close');
    const modalPrev = document.getElementById('modal-prev');
    const modalNext = document.getElementById('modal-next');
    let currentIndex = 0;

    const updateModal = (index) => {
        currentIndex = index;
        modalImg.src = galleryItems[currentIndex].src;
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            updateModal(index);
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    modalPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        let newIndex = currentIndex - 1;
        if (newIndex < 0) newIndex = galleryItems.length - 1;
        updateModal(newIndex);
    });

    modalNext.addEventListener('click', (e) => {
        e.stopPropagation();
        let newIndex = currentIndex + 1;
        if (newIndex >= galleryItems.length) newIndex = 0;
        updateModal(newIndex);
    });

    modal.addEventListener('click', (e) => {
        if(e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Handle keyboard navigation for modal
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'ArrowLeft') modalPrev.click();
        if (e.key === 'ArrowRight') modalNext.click();
        if (e.key === 'Escape') modalClose.click();
    });

    // 6. Right-click & Keyboard Protection
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    }, false);

    document.addEventListener('keydown', (e) => {
        // Prevent Ctrl+C, Ctrl+A, Ctrl+U, Ctrl+S
        if (e.ctrlKey && (e.key === 'c' || e.key === 'a' || e.key === 'u' || e.key === 's')) {
            e.preventDefault();
        }
    });

});
