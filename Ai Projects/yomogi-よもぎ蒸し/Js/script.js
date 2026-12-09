document.addEventListener('DOMContentLoaded', () => {
    /* 1. Header Scroll Logic */
    const header = document.getElementById('main-header');
    const scrollTopBtn = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('bg-white/95', 'shadow-sm', 'h-16');
            header.classList.remove('h-20');
            scrollTopBtn.classList.add('visible');
        } else {
            header.classList.remove('bg-white/95', 'shadow-sm', 'h-16');
            header.classList.add('h-20');
            scrollTopBtn.classList.remove('visible');
        }
    });

    /* --- New FV Animation Logic (onzs-shibuya style) --- */
    const fvElements = {
        section: document.getElementById('fv'),
        catch: document.getElementById('fv-catch'),
        sub: document.getElementById('fv-sub'),
        logo: document.getElementById('fv-logo'),
        readMore: document.getElementById('fv-read-more'),
        readMoreLine: document.querySelector('.fv-read-more-line'),
        gridItems: document.querySelectorAll('.fv-grid-item'),
        decoItems: document.querySelectorAll('.fv-deco')
    };

    const splitTextToChars = (el) => {
        if (!el) return;
        try {
            // Check for catch lines or logo lines
            const lines = el.querySelectorAll('.fv-catch-line, .fv-logo-line, .fv-sub-line');
            if (lines.length > 0) {
                let globalIndex = 0;
                lines.forEach(line => {
                    const text = line.textContent.trim();
                    line.innerHTML = '';
                    [...text].forEach(char => {
                        const span = document.createElement('span');
                        span.textContent = char;
                        span.className = 'char';
                        span.style.setProperty('--char-index', globalIndex++);
                        line.appendChild(span);
                    });
                });
            } else {
                const text = el.textContent.trim();
                el.innerHTML = '';
                [...text].forEach((char, index) => {
                    const span = document.createElement('span');
                    span.textContent = char === ' ' ? '\u00A0' : char;
                    span.className = 'char';
                    span.style.setProperty('--char-index', index);
                    el.appendChild(span);
                });
            }
        } catch (e) { console.warn("SplitText error:", e); }
    };

    splitTextToChars(fvElements.catch);
    splitTextToChars(fvElements.sub);
    splitTextToChars(fvElements.logo);

    const startFVAnimation = () => {
        if (fvElements.catch) fvElements.catch.classList.add('is-active');
        
        setTimeout(() => {
            fvElements.decoItems.forEach((deco, index) => {
                setTimeout(() => { deco.classList.add('show'); }, index * 100);
            });
        }, 300);

        setTimeout(() => {
            if (fvElements.sub) fvElements.sub.classList.add('is-active');
        }, 800);

        setTimeout(() => {
            if (fvElements.logo) fvElements.logo.classList.add('is-active');
        }, 1400);

        setTimeout(() => {
            if (fvElements.readMore) {
                fvElements.readMore.classList.add('is-visible');
                if (fvElements.readMoreLine) fvElements.readMoreLine.classList.add('animate');
            }
        }, 2200);

        setTimeout(() => {
            fvElements.gridItems.forEach((item, index) => {
                setTimeout(() => { item.classList.add('show'); }, index * 100);
            });
        }, 2600);
    };

    let started = false;
    const trigger = () => {
        if (!started) { started = true; startFVAnimation(); }
    };

    const fvImages = fvElements.section ? fvElements.section.querySelectorAll('img') : [];
    if (fvImages.length === 0) {
        trigger();
    } else {
        let loaded = 0;
        fvImages.forEach(img => {
            if (img.complete) { loaded++; } 
            else {
                img.onload = () => { loaded++; if (loaded === fvImages.length) trigger(); };
                img.onerror = () => { loaded++; if (loaded === fvImages.length) trigger(); };
            }
        });
        if (loaded === fvImages.length) trigger();
        setTimeout(trigger, 2500);
    }
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const triggers = document.querySelectorAll('.close-trigger');

    const toggleMenu = (open) => {
        if (open) {
            mobileMenu.classList.add('open', 'opacity-100');
            mobileMenu.classList.remove('pointer-events-none');
            document.body.style.overflow = 'hidden';
        } else {
            mobileMenu.classList.remove('open', 'opacity-100');
            mobileMenu.classList.add('pointer-events-none');
            document.body.style.overflow = '';
        }
    };

    menuBtn.addEventListener('click', () => toggleMenu(true));
    closeBtn.addEventListener('click', () => toggleMenu(false));
    triggers.forEach(t => t.addEventListener('click', () => toggleMenu(false)));


    /* 4. Gallery Swiper (Flowing Slider) */
    new Swiper('.gallery-swiper', {
        slidesPerView: 1.5,
        spaceBetween: 20,
        centeredSlides: true,
        loop: true,
        speed: 8000,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        freeMode: {
            enabled: true,
            momentum: false,
        },
        pagination: {
            el: '.gallery-swiper .swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            640: { slidesPerView: 2.5 },
            1024: { slidesPerView: 3.5 },
            1280: { slidesPerView: 4.5 },
        }
    });


    /* 7. Signature Title Scroll Animation (IntersectionObserver) */
    const signatureTitles = document.querySelectorAll('.signature-title');
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // 画面の10%ほど下から入った時に発火
        threshold: 0
    };

    const signatureObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // 一度発火したら解除
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    signatureTitles.forEach(title => {
        signatureObserver.observe(title);
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* 10. Lightbox background click to close */
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            // 背景（モーダル自体）をクリックした時だけ閉じる
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
});

/* 8. Lightbox Logic (Global access) */
function openLightbox(src) {
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    if (!lb || !lbImg) return;
    lbImg.src = src;
    lb.classList.add('opacity-100');
    lb.classList.remove('pointer-events-none');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.classList.remove('opacity-100');
    lb.classList.add('pointer-events-none');
    document.body.style.overflow = '';
}






/* ===== SP Swiper Initialization ===== */
document.addEventListener('DOMContentLoaded', function() {
    if (window.innerWidth >= 768) return;

    /* Card Swipers (3-card sections) */
    document.querySelectorAll('.sp-card-swiper').forEach(function(el) {
        new Swiper(el, {
            slidesPerView: 1,
            spaceBetween: 20,
            pagination: {
                el: el.querySelector('.swiper-pagination'),
                clickable: true,
            }
        });
    });

    /* Menu Item Swipers (per category) */
    document.querySelectorAll('.sp-menu-swiper').forEach(function(el) {
        new Swiper(el, {
            slidesPerView: 1,
            spaceBetween: 20,
            centeredSlides: true,
            pagination: {
                el: el.querySelector('.swiper-pagination'),
                clickable: true,
            }
        });
    });
});
