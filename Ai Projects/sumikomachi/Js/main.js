document.addEventListener('DOMContentLoaded', () => {

    // Disable Right Click and Copy
    document.addEventListener('contextmenu', event => event.preventDefault());
    document.addEventListener('copy', event => event.preventDefault());

    // Replace 。 with 。<br> in all p tags
    const pTags = document.querySelectorAll('p');
    pTags.forEach(p => {
        if(p.innerHTML.includes('。')) {
            p.innerHTML = p.innerHTML.replace(/。/g, '。<br>');
        }
    });

    // Check if voice content needs "See More" button
    const voiceWrappers = document.querySelectorAll('.voice-content-wrapper');
    voiceWrappers.forEach(wrapper => {
        const p = wrapper.querySelector('p');
        if (p && p.scrollHeight <= 140) {
            const btnContainer = wrapper.nextElementSibling;
            const btn = btnContainer ? btnContainer.querySelector('.voice-toggle-btn') : null;
            if (btn) {
                btn.style.display = 'none';
            }
            wrapper.classList.add('no-overlay');
        }
    });

    // 1. Swiper Init: FV
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        loop: true,
        speed: 2000,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        allowTouchMove: false, // PCではタッチ無効、SPではスワイプさせたいがfade effectとautoplayメインなのでこれでもOK。指示「スワイプで切り替えができるように」とあるのでtrueにする
    });
    // Override allowTouchMove explicitly for logic if needed, but default is true.
    fvSwiper.allowTouchMove = true;


    // 2. Swiper Init: Voice
    const voiceSwiper = new Swiper('.voice-swiper', {
        loop: true,
        speed: 800,
        spaceBetween: 20,
        slidesPerView: 1.2,
        centeredSlides: true,
        autoHeight: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 30,
                centeredSlides: false,
                autoHeight: false,
            }
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        }
    });

    // 3. Swiper Init: Gallery
    const gallerySwiper = new Swiper('.gallery-swiper', {
        loop: true,
        speed: 800,
        spaceBetween: 10,
        slidesPerView: 1.5,
        centeredSlides: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        breakpoints: {
            768: {
                slidesPerView: 3.5,
                spaceBetween: 20,
                centeredSlides: false,
            }
        }
    });


    // 4. Hamburger Menu
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const spNav = document.getElementById('sp-nav');
    const navLinks = document.querySelectorAll('.sp-nav-link');

    hamburgerBtn.addEventListener('click', () => {
        const isActive = hamburgerBtn.classList.toggle('active');
        if (isActive) {
            spNav.style.opacity = '1';
            spNav.style.pointerEvents = 'auto';
        } else {
            spNav.style.opacity = '0';
            spNav.style.pointerEvents = 'none';
        }
    });

    // Close nav when link clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerBtn.classList.remove('active');
            spNav.style.opacity = '0';
            spNav.style.pointerEvents = 'none';
        });
    });


    // 5. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px', // Activate a bit before bottom
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-valid');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));



    // 6. Scroll to Top Button
    const scrollToTopBtn = document.getElementById('scrollToTop');
    const pcFixedHeader = document.getElementById('pc-fixed-header'); // Add this

    window.addEventListener('scroll', () => {
        // Scroll to Top visibility
        if (window.scrollY > 500) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.pointerEvents = 'auto';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.pointerEvents = 'none';
        }

        // PC Fixed Header visibility (Show after passing FV ~ 800px or window height)
        if (window.scrollY > window.innerHeight) {
             if(pcFixedHeader) pcFixedHeader.style.transform = 'translateY(0)';
        } else {
             if(pcFixedHeader) pcFixedHeader.style.transform = 'translateY(-100%)';
        }

        // SP Logo Header visibility (Show after passing FV)
        const spLogoHeader = document.getElementById('sp-logo-header');
        if (spLogoHeader) {
            const fvSection = document.getElementById('fv');
            const fvBottom = fvSection ? fvSection.getBoundingClientRect().bottom : window.innerHeight;
            if (fvBottom <= 0) {
                spLogoHeader.style.transform = 'translateY(0)';
            } else {
                spLogoHeader.style.transform = 'translateY(-100%)';
            }
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});

// 7. Lightbox Modal Functions (Global scope for onclick)
function openModal(imageSrc) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    modalImg.src = imageSrc;
    modal.classList.remove('hidden');
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.classList.add('hidden');
}

// Close modal on background click
document.getElementById('imageModal').addEventListener('click', (e) => {
    if (e.target.id === 'imageModal') {
        closeModal();
    }
});

// Toggle review text visibility
function toggleVoice(btn) {
    const slide = btn.closest('.swiper-slide');
    if (!slide) return;
    
    const wrapper = slide.querySelector('.voice-content-wrapper');
    if (!wrapper) return;
    
    const willExpand = !wrapper.classList.contains('expanded');
    const slideIndex = slide.getAttribute('data-swiper-slide-index');
    
    const swiperContainer = document.querySelector('.voice-swiper');
    if (swiperContainer) {
        // If loop mode is active, synchronize both original and clone duplicate slides
        if (slideIndex !== null) {
            const matchingSlides = swiperContainer.querySelectorAll(`.swiper-slide[data-swiper-slide-index="${slideIndex}"]`);
            matchingSlides.forEach(s => {
                const w = s.querySelector('.voice-content-wrapper');
                const b = s.querySelector('.voice-toggle-btn');
                if (w) {
                    if (willExpand) {
                        w.classList.add('expanded');
                        if (b) b.textContent = '閉じる';
                    } else {
                        w.classList.remove('expanded');
                        if (b) b.textContent = 'もっと見る';
                    }
                }
            });
        } else {
            // Fallback for single slide toggle if not in loop mode
            wrapper.classList.toggle('expanded');
            btn.textContent = willExpand ? '閉じる' : 'もっと見る';
        }
        
        // Recalculate Swiper autoHeight immediately and after the CSS transition finishes
        if (swiperContainer.swiper) {
            const wrapperEl = swiperContainer.querySelector('.swiper-wrapper');
            if (wrapperEl) wrapperEl.style.height = '';
            swiperContainer.swiper.updateAutoHeight(100);
            swiperContainer.swiper.update();
            
            setTimeout(() => {
                if (wrapperEl) wrapperEl.style.height = '';
                swiperContainer.swiper.updateAutoHeight(300);
                swiperContainer.swiper.update();
            }, 450);
        }
    }
}
