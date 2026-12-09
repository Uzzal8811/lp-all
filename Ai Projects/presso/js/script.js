document.addEventListener('DOMContentLoaded', () => {

    // --- Header Scroll Effect ---
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('bg-white/95', 'shadow-sm', 'h-16', 'md:h-20');
                header.classList.remove('h-20', 'md:h-24');
            } else {
                header.classList.add('h-20', 'md:h-24');
                header.classList.remove('bg-white/95', 'shadow-sm', 'h-16', 'md:h-20');
            }
        });
    }

    // --- SP Menu Toggle ---
    const menuTrigger = document.getElementById('menu-trigger');
    const spMenu = document.getElementById('sp-nav-panel');
    const spMenuLinks = document.querySelectorAll('.sp-menu-item');

    const toggleMenu = () => {
        if (!spMenu) return;
        spMenu.classList.toggle('is-open');
        document.body.classList.toggle('overflow-hidden');
    };

    if (menuTrigger) menuTrigger.addEventListener('click', toggleMenu);
    spMenuLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // --- Swiper: First View (FV) ---
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        loop: true,
        observer: true,
        observeParents: true,
        autoplay: { delay: 4000, disableOnInteraction: false },
        speed: 2000,
        allowTouchMove: true,
    });

    // --- Swiper: Gallery ---
    const gallerySwiper = new Swiper('.gallery-swiper', {
        slidesPerView: 1.5,
        spaceBetween: 20,
        centeredSlides: true,
        loop: true,
        loopedSlides: 4,
        observer: true,
        observeParents: true,
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: { slidesPerView: 3, spaceBetween: 30 },
            1024: { slidesPerView: 4, spaceBetween: 40 }
        }
    });

    // --- Swiper: Voice ---
    const voiceSwiper = new Swiper('.voice-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        observer: true,
        observeParents: true,
        pagination: { el: '.swiper-pagination', clickable: true },
        breakpoints: {
            768: { slidesPerView: 2, spaceBetween: 30 },
            1200: { slidesPerView: 3, spaceBetween: 40 }
        }
    });

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 1.2s cubic-bezier(0.2, 0.8, 0.2, 1)';
    });

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.95;
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('active');
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
    window.addEventListener('load', revealOnScroll);

    // --- Gallery Modal ---
    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-img');
    const modalClose = document.getElementById('modal-close');
    const modalPrev = document.getElementById('modal-prev');
    const modalNext = document.getElementById('modal-next');

    // Robust list of images matching the gallery source
    const galleryArr = [
        'https://presso.happytry.website/img/gallery1.jpg',
        'https://presso.happytry.website/img/gallery2.jpg',
        'https://presso.happytry.website/img/gallery3.jpg',
        'https://presso.happytry.website/img/gallery4.jpg',
        'https://presso.happytry.website/img/gallery5.jpg',
        'https://presso.happytry.website/img/gallery6.jpg',
        'https://presso.happytry.website/img/gallery7.jpg',
        'https://presso.happytry.website/img/gallery8.jpg'
    ];

    let currentIdx = 0;

    const syncModalImage = (idx) => {
        if (!modalImg) return;
        if (idx < 0) idx = galleryArr.length - 1;
        if (idx >= galleryArr.length) idx = 0;
        currentIdx = idx;

        modalImg.style.opacity = '0';
        modalImg.style.transform = 'scale(0.98)';

        setTimeout(() => {
            modalImg.src = galleryArr[currentIdx];
            modalImg.onload = () => {
                modalImg.style.opacity = '1';
                modalImg.style.transform = 'scale(1)';
            };
        }, 150);
    };

    window.openModal = (idOrSrc) => {
        if (!modal || !modalImg) return;

        let found = -1;
        if (typeof idOrSrc === 'string') {
            const filename = idOrSrc.split('/').pop();
            found = galleryArr.findIndex(item => item.endsWith(filename));
        } else if (typeof idOrSrc === 'number') {
            found = idOrSrc;
        }

        currentIdx = found !== -1 ? found : 0;
        modalImg.src = galleryArr[currentIdx];

        modal.classList.add('active');
        modal.style.opacity = '1';
        modal.style.pointerEvents = 'auto';
        modal.style.visibility = 'visible';
        document.body.classList.add('overflow-hidden');
    };

    const closeModal = () => {
        if (!modal) return;
        modal.classList.remove('active');
        modal.style.opacity = '0';
        modal.style.pointerEvents = 'none';
        modal.style.visibility = 'hidden';
        document.body.classList.remove('overflow-hidden');
    };

    if (modalClose) {
        modalClose.addEventListener('click', (e) => {
            e.stopPropagation();
            closeModal();
        });
    }

    if (modalPrev) {
        modalPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            syncModalImage(currentIdx - 1);
        });
    }

    if (modalNext) {
        modalNext.addEventListener('click', (e) => {
            e.stopPropagation();
            syncModalImage(currentIdx + 1);
        });
    }

    if (modalImg) {
        modalImg.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.closest('.pointer-events-none')) {
                closeModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!modal || !modal.classList.contains('active')) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') syncModalImage(currentIdx - 1);
        if (e.key === 'ArrowRight') syncModalImage(currentIdx + 1);
    });

    // --- Count Up Animation for IBJ Numbers ---
    const counters = document.querySelectorAll('.js-counter');
    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-count');
        const count = +counter.innerText.replace(/,/g, '');
        const speed = 200; // The lower the slower
        const increment = target / speed;

        if (count < target) {
            const nextCount = Math.ceil(count + increment);
            counter.innerText = (nextCount > target ? target : nextCount).toLocaleString();
            setTimeout(() => animateCounter(counter), 1);
        } else {
            counter.innerText = target.toLocaleString();
        }
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // --- Back to Top Button ---
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.classList.add('opacity-100', 'pointer-events-auto');
                backToTop.classList.remove('opacity-0', 'pointer-events-none');
            } else {
                backToTop.classList.add('opacity-0', 'pointer-events-none');
                backToTop.classList.remove('opacity-100', 'pointer-events-auto');
            }
        });
    }

    // --- Smooth Scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offset = 80; // Header height
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // --- Force Swiper Update on Load ---
    window.addEventListener('load', () => {
        setTimeout(() => {
            fvSwiper.update();
            gallerySwiper.update();
            voiceSwiper.update();
        }, 500);
    });

    // --- FAQ Accordion ---
    const faqToggles = document.querySelectorAll('.faq-toggle');
    faqToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const item = toggle.parentElement;
            const content = toggle.nextElementSibling;
            const isActive = item.classList.contains('active');

            // Close other open items (optional, but usually better UX)
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-toggle').classList.remove('active');
                    otherItem.querySelector('.faq-content').style.maxHeight = '0';
                    otherItem.querySelector('.faq-content').style.opacity = '0';
                }
            });

            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                toggle.classList.remove('active');
                content.style.maxHeight = '0';
                content.style.opacity = '0';
            } else {
                item.classList.add('active');
                toggle.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
                content.style.opacity = '1';
            }
        });
    });

});

