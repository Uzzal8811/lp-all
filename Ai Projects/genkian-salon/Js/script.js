document.addEventListener('DOMContentLoaded', () => {
    console.log("Genkian FV Animation Script Starting...");

    // --- FV Elements Selection ---
    const fvElements = {
        section: document.getElementById('fv'),
        catch: document.getElementById('fv-catch'),
        sub: document.getElementById('fv-sub'),
        logo: document.getElementById('fv-logo'),
        readMore: document.getElementById('fv-read-more'),
        readMoreLine: document.querySelector('.fv-read-more-line')
    };

    // --- Helper: Split text into spans for staggered animation ---
    const splitTextToChars = (el) => {
        if (!el) return;
        try {
            // Check if element has specific lines defined (fv-catch-line)
            const lines = el.querySelectorAll('.fv-catch-line');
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
            } else if (el.id === 'fv-logo') {
                // Special handling for logo: target its span children instead of the container directly
                const spans = el.querySelectorAll('span');
                let globalIndex = 0;
                spans.forEach(span => {
                    const text = span.textContent.trim();
                    span.innerHTML = '';
                    [...text].forEach(char => {
                        const charSpan = document.createElement('span');
                        charSpan.textContent = char === ' ' ? '\u00A0' : char;
                        charSpan.className = 'char';
                        charSpan.style.setProperty('--char-index', globalIndex++);
                        span.appendChild(charSpan);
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

    // Split target elements
    splitTextToChars(fvElements.catch);
    splitTextToChars(fvElements.sub);
    splitTextToChars(fvElements.logo);

    // --- Animation Sequence ---
    const startFVAnimation = () => {
        // 1. Reveal catch copy (0ms)
        if (fvElements.catch) fvElements.catch.classList.add('is-active');

        // 2. Sub-copy staggered appearance (800ms)
        setTimeout(() => {
            if (fvElements.sub) fvElements.sub.classList.add('is-active');
        }, 800);

        // 3. Logo staggered appearance (1400ms)
        setTimeout(() => {
            if (fvElements.logo) fvElements.logo.classList.add('is-active');
        }, 1400);

        // 4. Read More element (2200ms)
        setTimeout(() => {
            if (fvElements.readMore) {
                fvElements.readMore.classList.add('is-visible');
                if (fvElements.readMoreLine) {
                    fvElements.readMoreLine.classList.add('animate');
                }
            }
        }, 2200);
    };

    // --- Trigger Logic ---
    let started = false;
    const trigger = () => {
        if (!started) {
            started = true;
            startFVAnimation();
        }
    };

    // Start animation
    trigger();
    setTimeout(trigger, 3000); // safety fallback

    // --- Original UI Scripts ---
    try {
        // Header
        const header = document.getElementById('header');
        window.addEventListener('scroll', () => {
            header?.classList.toggle('scrolled', window.scrollY > 50);
        });

        // Hamburger
        const menuTrigger = document.getElementById('menu-trigger');
        const menuClose = document.getElementById('menu-close');
        const overlayMenu = document.getElementById('overlay-menu');
        if (menuTrigger && menuClose && overlayMenu) {
            const toggle = (open) => {
                overlayMenu.classList.toggle('translate-x-full', !open);
                document.body.style.overflow = open ? 'hidden' : '';
            };
            menuTrigger.addEventListener('click', () => toggle(true));
            menuClose.addEventListener('click', () => toggle(false));
            document.querySelectorAll('.menu-link').forEach(l => l.addEventListener('click', () => toggle(false)));
        }

        // Accordion
        document.querySelectorAll('.qa-trigger').forEach(trigger => {
            trigger.addEventListener('click', () => {
                const content = trigger.nextElementSibling;
                const isActive = trigger.classList.contains('active');
                document.querySelectorAll('.qa-trigger').forEach(t => {
                    t.classList.remove('active');
                    if (t.nextElementSibling) t.nextElementSibling.style.maxHeight = null;
                });
                if (!isActive && content) {
                    trigger.classList.add('active');
                    content.style.maxHeight = content.scrollHeight + 'px';
                }
            });
        });

        // Initialize Swiper for Gallery and Voice
        if (typeof Swiper !== 'undefined') {
            if (document.querySelector('.voice-swiper')) {
                new Swiper('.voice-swiper', { slidesPerView: 1, spaceBetween: 20, pagination: { el: '.swiper-pagination', clickable: true }, breakpoints: { 768: { slidesPerView: 2, spaceBetween: 30 }, 1024: { slidesPerView: 3, spaceBetween: 30 } } });
            }
        }

        // Split Service English Titles
        document.querySelectorAll('.service-eng-title').forEach(el => splitTextToChars(el));



        // Review Read More Toggle
        document.querySelectorAll('.read-more-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const wrapper = btn.previousElementSibling;
                const isExpanded = wrapper.style.maxHeight === 'none' || wrapper.style.maxHeight === '1000px';

                if (isExpanded) {
                    wrapper.style.maxHeight = '120px';
                    btn.textContent = 'もっと見る ...';
                } else {
                    wrapper.style.maxHeight = 'none'; // Use none for full height
                    btn.textContent = '閉じる';
                }
            });
        });

        // Back to top
        const btt = document.getElementById('back-to-top');
        window.addEventListener('scroll', () => btt?.classList.toggle('show', window.scrollY > 500));
        btt?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

        // Scroll Animation Observer
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // Trigger character animation if it's a section containing eng titles
                    entry.target.querySelectorAll('.service-eng-title').forEach(title => {
                        title.classList.add('is-active');
                    });
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.scroll-fade-up, .scroll-zoom-in, .scroll-stagger').forEach(el => {
            scrollObserver.observe(el);
        });

    } catch (err) { console.error("UI script error:", err); }
});
