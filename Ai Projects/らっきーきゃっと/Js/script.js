/* ── Slideshow with Ken Burns restart ── */
const slides = document.querySelectorAll('.slide');
const cdots = document.querySelectorAll('.cdot');
const curNum = document.getElementById('curNum');

if (slides.length > 0) {
    let cur = 0, timer;

    function goTo(n) {
        slides[cur].classList.remove('active');
        if (cdots[cur]) cdots[cur].classList.remove('active');
        cur = (n + slides.length) % slides.length;

        const bg = slides[cur].querySelector('.slide-bg');
        if (bg) {
            bg.style.animation = 'none';
            void bg.offsetWidth;           // reflow
            bg.style.animation = '';
        }

        slides[cur].classList.add('active');
        if (cdots[cur]) cdots[cur].classList.add('active');
        if (curNum) curNum.textContent = cur + 1;

        clearInterval(timer);
        timer = setInterval(() => goTo(cur + 1), 6000);
    }

    // Make goTo available globally for the HTML inline onclick handlers
    window.goTo = goTo;

    timer = setInterval(() => goTo(cur + 1), 6000);
}

/* ── SP Hamburger / Drawer ── */
const spHamburger = document.getElementById('spHamburger');
const spDrawer = document.getElementById('spDrawer');
const spDrawerClose = document.getElementById('spDrawerClose');
const spDrawerOverlay = document.getElementById('spDrawerOverlay');

if (spHamburger && spDrawer) {
    function openDrawer() {
        spDrawer.classList.add('open');
        spHamburger.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    function closeDrawer() {
        spDrawer.classList.remove('open');
        spHamburger.classList.remove('open');
        document.body.style.overflow = '';
    }
    spHamburger.addEventListener('click', openDrawer);
    spDrawerClose.addEventListener('click', closeDrawer);
    spDrawerOverlay.addEventListener('click', closeDrawer);
}

/* ── SP Bottom CTA: FV通過後に出現 ── */
const spBottomCta = document.getElementById('spBottomCta');
const fvEl = document.querySelector('.fv');
if (spBottomCta && fvEl) {
    const ctaObs = new IntersectionObserver(
        ([e]) => spBottomCta.classList.toggle('visible', !e.isIntersecting),
        { threshold: 0 }
    );
    ctaObs.observe(fvEl);
}

const header = document.getElementById('siteHeader');
if (header) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, { passive: true });
}

/* ══════════════════════════════
   NEW SECTIONS LOGIC (GALLERY, LIGHTBOX, ETC)
══════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

    // Placeholder image fallback
    document.querySelectorAll('img').forEach(img => {
        img.onerror = () => {
            const src = img.getAttribute('src');
            let size = '800x800';
            if (src.includes('16-9')) size = '1600x900';
            else if (src.includes('4-1')) size = '1200x300';
            else if (src.includes('4-5')) size = '800x1000';
            else if (src.includes('pcfv') || src.includes('spfv')) size = '1440x900';

            img.src = `https://placehold.co/${size}/dcfce7/15803d?text=${src.split('/').pop().replace('.jpg', '')}`;
            img.onerror = null;
        };
    });

    // Gallery Swiper
    if (document.querySelector('.gallery-swiper')) {
        const gallerySwiper = new Swiper('.gallery-swiper', {
            slidesPerView: 'auto',
            spaceBetween: 20,
            loop: true,
            centeredSlides: true,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                768: { spaceBetween: 30 }
            }
        });
    }

    // Custom Gallery Modal
    const modal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-img');
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalPrev = document.getElementById('modal-prev');
    const modalNext = document.getElementById('modal-next');
    const galleryLinks = document.querySelectorAll('.glightbox');

    if (modal && modalImg && galleryLinks.length > 0) {
        let currentIndex = 0;
        const imageUrls = Array.from(galleryLinks).map(link => link.getAttribute('href'));

        const updateModalImage = (index) => {
            currentIndex = (index + imageUrls.length) % imageUrls.length;
            modalImg.src = imageUrls[currentIndex];
        };

        galleryLinks.forEach((link, index) => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                updateModalImage(index);
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        if (modalPrev) modalPrev.addEventListener('click', () => updateModalImage(currentIndex - 1));
        if (modalNext) modalNext.addEventListener('click', () => updateModalImage(currentIndex + 1));

        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            // Clear src after transition to prevent flicker on next open
            setTimeout(() => {
                if (!modal.classList.contains('active')) {
                    modalImg.src = '';
                }
            }, 400);
        };

        modalClose.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', closeModal);

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (modal.classList.contains('active')) {
                if (e.key === 'Escape') closeModal();
                if (e.key === 'ArrowLeft') updateModalImage(currentIndex - 1);
                if (e.key === 'ArrowRight') updateModalImage(currentIndex + 1);
            }
        });
    }



    // Back to Top Button


    const topBtn = document.getElementById('back-to-top');
    if (topBtn) {
        const checkScroll = () => {
            const scrollPos = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop;
            if (scrollPos > 100) {
                topBtn.classList.add('is-visible');
            } else {
                topBtn.classList.remove('is-visible');
            }
        };

        window.addEventListener('scroll', checkScroll, { passive: true });
        // Initial check in case the user refreshes while already scrolled down
        checkScroll();

        topBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }



    /* ── Opening Sequence & Reset Logic ── */
    const opening = document.getElementById('opening-sequence');
    const returnBtn = document.getElementById('return-to-opening');

    if (opening) {
        // Initial fade out
        setTimeout(() => {
            opening.classList.add('fade-out');
        }, 2200);
    }


});
