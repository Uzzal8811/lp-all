        document.addEventListener('DOMContentLoaded', () => {
            // Disable Right-Click and Text Selection
            document.addEventListener('contextmenu', e => e.preventDefault());
            document.addEventListener('selectstart', e => e.preventDefault());
            document.addEventListener('copy', e => e.preventDefault());

            // Header Scroll Effect
            const header = document.getElementById('header');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });

            // Removed mobile menu toggle logic as requested

            // Scroll Animation (Intersection Observer)
            const observerOptions = {
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('aos-animate');
                    }
                });
            }, observerOptions);

            const animElements = document.querySelectorAll('.anim-fade-up');
            animElements.forEach(el => {
                observer.observe(el);
            });

            // Removed read-more and accordion logic as requested.

            // Back to Top functionality
            const backToTop = document.getElementById('back-to-top');
            if (backToTop) {
                window.addEventListener('scroll', () => {
                    const scrollPos = window.pageYOffset || document.documentElement.scrollTop;
                    if (scrollPos > 300) {
                        backToTop.classList.add('show');
                    } else {
                        backToTop.classList.remove('show');
                    }
                });

                backToTop.addEventListener('click', (e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            }

            // Gallery Lightbox Logic
            const galleryItems = document.querySelectorAll('.gallery-item');
            const modal = document.getElementById('gallery-modal');
            const modalImg = document.getElementById('modal-img');
            const closeModal = document.getElementById('close-modal');

            if (modal && modalImg && closeModal) {
                galleryItems.forEach(item => {
                    item.addEventListener('click', () => {
                        const imgSrc = item.getAttribute('data-src');
                        modalImg.src = imgSrc;
                        modal.classList.remove('opacity-0', 'pointer-events-none');
                        modal.classList.add('opacity-100');
                        modalImg.classList.remove('scale-95');
                        modalImg.classList.add('scale-100');
                        document.body.style.overflow = 'hidden'; // Prevent scroll
                    });
                });

                const hideModal = () => {
                    modal.classList.add('opacity-0', 'pointer-events-none');
                    modal.classList.remove('opacity-100');
                    modalImg.classList.add('scale-95');
                    modalImg.classList.remove('scale-100');
                    document.body.style.overflow = ''; // Restore scroll
                };

                closeModal.addEventListener('click', hideModal);
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) hideModal();
                });
            }

            // FV Swiper Slider
            const fvSwiper = new Swiper('.fv-swiper', {
                effect: 'fade',
                fadeEffect: {
                    crossFade: true
                },
                loop: true,
                autoplay: {
                    delay: 4000,
                    disableOnInteraction: false,
                },
                speed: 1200,
                allowTouchMove: false,
            });
            
            // Menu Images Swiper (SP only)
            const menuImgSwiper = new Swiper('.menu-img-swiper', {
                loop: true,
                autoplay: {
                    delay: 3500,
                    disableOnInteraction: false,
                },
                slidesPerView: 1,
                spaceBetween: 10,
                speed: 800,
            });

            // Kodawari Images Swiper
            const kodawariSwiper = new Swiper('.kodawari-swiper', {
                loop: true,
                autoplay: {
                    delay: 4000,
                    disableOnInteraction: false,
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                speed: 800,
                effect: 'fade',
                fadeEffect: {
                    crossFade: true
                },
            });
        });
