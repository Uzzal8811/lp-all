document.addEventListener('DOMContentLoaded', () => {

    // --- 0. Multi-language Support (Prioritized for reliability) ---
    const translations = {
        ja: {
            "nav-about": "About",
            "nav-service": "Service",
            "nav-menu": "メニューを見る",
            "nav-gallery": "Gallery",
            "nav-access": "Access",
            "nav-reserve": "Instagram",
            "hero-title": "居酒屋以上、割烹未満。<br>天ぷらと日本酒の<br><span class=\"title-highlight\">大人時間</span>",
            "hero-subtitle": "美栄橋駅より徒歩3分<br>唎酒師厳選の銘酒<br>津本式公認の熟成魚",
            "cta-tel": "050-5795-3530",
            "cta-hours": "【営業時間】17:00〜23:00 【定休日】水",
            "cta-reserve-btn": "ご予約",
            "cta-official": "Googleマップ",
            "intro-label": "INTRODUCTION",
            "intro-title": "<em>真の隠れ家体験を</em>",
            "intro-p-title": "こんな方におすすめ",
            "intro-li-1": "特別な時間を過ごしたい方",
            "intro-li-2": "落ち着いた大人の空間で<br class=\"sp-only\">お食事をしたい方",
            "intro-li-3": "上質な料理をアラカルトで<br class=\"sp-only\">気軽に楽しみたい方",
            "intro-li-4": "唎酒師の提案で新しいお酒に<br class=\"sp-only\">出会いたい方",
            "intro-li-5": "こだわりの熟成魚を<br class=\"sp-only\">味わってみたい方",
            "intro-text": "大切なお相手とのデートや記念日に、<br class=\"pc-only\">心地よいひとときをご提供いたします。",
            "about-label": "ABOUT US",
            "about-title": "藤の猿のこだわり",
            "about-sub": "那覇市久茂地に佇む、<br><span class=\"text-texasRed serif\">和風隠れ家</span>居酒屋",
            "about-text": "沖縄・那覇市久茂地に佇む「藤の猿」は、厳選した海鮮料理と銘酒を楽しめる和風隠れ家居酒屋です。<br>木の温もりを感じる落ち着いた空間で、デートや接待、特別な夜のお食事まで幅広くご利用いただいています。<br>大阪で高い評価をいただいた味わいを、新天地の沖縄でもそのままにお届けいたします。喧騒から離れた心地よい空間で、豊かな時間をご提供いたします。",
            "service-label": "SERVICE",
            "service-title": "至福のひとときを演出するサービス",
            "service-t1": "美栄橋駅徒歩3分の、大人の隠れ家空間",
            "service-p1": "喧騒を離れた路地裏に佇む落ち着いた和空間をご用意しています。カウンター越しに楽しめる天ぷらの臨場感と、ゆったり会話を楽しめる空気感が魅力です。",
            "service-t2": "ソムリエが提案する、お食事に合う一杯",
            "service-p2": "オーナーシェフは、専門資格である「酒匠」および「日本酒唎酒師」を保有しています。初めての方にも親しみやすく、お料理の味わいをさらに引き立てる最高の一杯をご提案いたします。",
            "service-t3": "津本式公認店が提供する、<br class=\"md:hidden\">こだわりの熟成魚",
            "service-p3": "「究極の血抜き・津本式」の二つ星公認店として、直接仕入れたポテンシャルの高い魚を使用しています。丁寧に熟成させ、素材の旨みを最大限に引き出したこだわりの海鮮をお召し上がりください。",
            "recommend-label": "RECOMMEND",
            "menu-recommend": "極上の逸品、お薦めメニュー",
            "menu-steak": "おすすめメニュー名",
            "menu-steak-p": "0,000円(税込)",
            "menu-steak-d": "メニューの詳細な説明がここに入ります。<br>ダミーテキストダミーテキストダミーテキスト。",
            "menu-chorizo": "おすすめメニュー名",
            "menu-chorizo-p": "0,000円(税込)",
            "menu-chorizo-d": "メニューの詳細な説明がここに入ります。<br>ダミーテキストダミーテキストダミーテキスト。",
            "menu-tacos": "おすすめメニュー名",
            "menu-tacos-p": "0,000円(税込)",
            "menu-tacos-d": "メニューの詳細な説明がここに入ります。<br>ダミーテキストダミーテキストダミーテキスト。",
            "menu-list-label": "MENU LIST",
            "menu-list-title": "自慢の料理ラインナップ",
            "menu-set-title": "セット・メニュー",
            "menu-single-title": "単品メニュー",
            "menu-item-1": "ダミーメニュー名",
            "menu-price-1": "0,000円",
            "menu-item-2": "ダミーメニュー名",
            "menu-price-2": "0,000円",
            "menu-item-3": "ダミーメニュー名",
            "menu-price-3": "0,000円",
            "menu-item-4": "ダミーメニュー名",
            "menu-price-4": "0,000円",
            "menu-single-1": "ダミーメニュー名: 0,000円",
            "menu-single-2": "ダミーメニュー名: 0,000円",
            "menu-single-3": "ダミーメニュー名: 0,000円",
            "menu-single-4": "ダミーメニュー名: 0,000円",
            "gallery-label": "GALLERY",
            "voice-label": "VOICE",
            "voice-title": "お客様からの温かいお声",
            "voice-1": "お客様の声のダミーテキストです。お客様の声のダミーテキストです。お客様の声のダミーテキストです。お客様の声のダミーテキストです。お客様の声のダミーテキストです。",
            "voice-2": "お客様の声のダミーテキストです。お客様の声のダミーテキストです。お客様の声のダミーテキストです。お客様の声のダミーテキストです。お客様の声のダミーテキストです。",
            "voice-3": "お客様の声のダミーテキストです。お客様の声のダミーテキストです。お客様の声のダミーテキストです。お客様の声のダミーテキストです。お客様の声のダミーテキストです。",
            "message-label": "MESSAGE",
            "message-title": "オーナーからのご挨拶",
            "message-sub": "大阪で培った実績を<br><span class=\"text-black serif\">那覇市久茂地で</span>",
            "message-text": "大阪の店舗では「食べログ3.61」という高い評価を頂戴し、多くのお客様にご愛顧いただきました。<br>この度、沖縄県那覇市久茂地にて新たにオープンする運びとなりました。<br>培ってきた確かな技術と「津本式」を取り入れた厳選食材、そして心尽くしのおもてなしで、皆様のご来店をお待ち申し上げております。",
            "access-label": "ACCESS",
            "access-title": "店舗へのアクセス",
            "shop-name-label": "店舗名",
            "shop-name": "日本酒と天ぷら 藤の猿",
            "shop-address-label": "住所",
            "shop-address": "沖縄県那覇市久茂地2-20-1",
            "shop-hours-label": "営業時間",
            "shop-hours": "【営業時間】17:00〜23:00 【定休日】水",
            "shop-phone-label": "電話番号",
            "shop-phone": "050-5795-3530",
            "integrated-cta-label": "RESERVATION",
            "integrated-cta-title": "ご予約はこちらから",
            "integrated-cta-text": "最高のお食事体験を、最高の空間で。<br>皆様のご来店をスタッフ一同、心よりお待ちしております。",
            "cta-reserve-btn-large": "Instagram",
            "footer-company": "日本酒と天ぷら 藤の猿"
        }
    };

    const updateLanguage = (lang) => {
        const t = translations[lang] || translations.ja;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = t[key];
                } else {
                    el.innerHTML = t[key];
                }
            }
        });
        document.documentElement.lang = lang;

        // Update URL without refresh
        const url = new URL(window.location);
        url.searchParams.set('lang', lang);
        window.history.pushState({}, '', url);

        // Highlight active language in switcher
        document.querySelectorAll('.lang-link').forEach(link => {
            if (link.getAttribute('data-lang') === lang) {
                link.classList.add('active-lang');
            } else {
                link.classList.remove('active-lang');
            }
        });
    };

    // Listen for language switcher clicks
    document.querySelectorAll('.lang-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = link.getAttribute('data-lang');
            updateLanguage(lang);
        });
    });

    // Check URL for language on load
    const urlParams = new URLSearchParams(window.location.search);
    const initialLang = urlParams.get('lang') || 'ja';
    updateLanguage(initialLang);

    // --- 1. Custom Hero Animation (Wrapped in try-catch for reliability) ---
    try {
        const HERO_TOTAL = 4;
        const PHASE_A = 4000; // Expansion duration
        const PHASE_B = 4000; // Background focus duration
        const heroImgSrcs = ['img/FV1.png', 'img/FV2.png', 'img/FV3.png', 'img/AA.jpg'];
        const heroCategories = ['TEMPURA & SAKE', 'SAKE SELECTION', 'AGED FISH', 'JAPANESE DINING'];

        const fsLayerContainer = document.getElementById('fs-layers');
        const cards = document.querySelectorAll('.fv-card');
        const dotsContainer = document.getElementById('slide-dots');
        const numEl = document.getElementById('fr-num');
        const catEl = document.getElementById('fr-cat');
        let currentHero = 0;

        if (fsLayerContainer) {
            // Create Background Layers
            heroImgSrcs.forEach((src, i) => {
                const layer = document.createElement('div');
                layer.className = 'fullscreen-layer';
                layer.innerHTML = `<div class="fs-bg"><img src="${src}"></div><div class="fs-overlay"></div>`;
                fsLayerContainer.appendChild(layer);

                if (dotsContainer) {
                    const dot = document.createElement('div');
                    dot.className = 'dot';
                    if (i === 0) dot.classList.add('active');
                    dotsContainer.appendChild(dot);
                }
            });

            const layers = document.querySelectorAll('.fullscreen-layer');
            const dots = dotsContainer ? document.querySelectorAll('.dot') : [];

            function updateHero(idx) {
                layers.forEach(l => l.classList.remove('visible'));
                layers[idx].classList.add('visible');

                if (dotsContainer && dots.length > 0) {
                    dots.forEach(d => d.classList.remove('active'));
                    if (dots[idx]) dots[idx].classList.add('active');
                }
            }

            function nextHero() {
                currentHero = (currentHero + 1) % HERO_TOTAL;
                updateHero(currentHero);
            }

            function bootSequence() {
                updateHero(0);
                setInterval(nextHero, 5000);
            }
            bootSequence();
        }
    } catch (e) { console.error("Hero animation error:", e); }

    // --- 2. Luminous Lightbox ---
    try {
        const galleryLinks = document.querySelectorAll('.gallery-link');
        if (galleryLinks.length > 0 && typeof LuminousGallery !== 'undefined') {
            new LuminousGallery(galleryLinks, {
                closeButtonText: '×',
                caption: (trigger) => {
                    const img = trigger.querySelector('img');
                    return img ? img.getAttribute('alt') : '';
                }
            }, {
                arrowNavigation: true,
                nextButtonText: '›',
                previousButtonText: '‹',
            });
        }
    } catch (e) { console.error("Luminous error:", e); }

    // --- 3. Header & Scroll Effects ---
    try {
        const header = document.querySelector('header');
        const scrollTopBtn = document.getElementById('scroll-top');
        const spFixedCta = document.getElementById('sp-fixed-cta');

        window.addEventListener('scroll', () => {
            if (header) {
                if (window.scrollY > 50) {
                    header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
                    header.style.padding = '5px 0';
                } else {
                    header.style.boxShadow = 'none';
                    header.style.padding = '15px 0';
                }
            }

            if (scrollTopBtn) {
                if (window.scrollY > 500) scrollTopBtn.classList.add('visible');
                else scrollTopBtn.classList.remove('visible');
            }

            if (spFixedCta) {
                if (window.scrollY > 300) spFixedCta.classList.add('visible');
                else spFixedCta.classList.remove('visible');
            }
        });

        if (scrollTopBtn) {
            scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
        }
    } catch (e) { console.error("Scroll effects error:", e); }

    // --- 4. Mobile Menu ---
    try {
        const menuOpen = document.getElementById('menu-open');
        const menuClose = document.getElementById('menu-close');
        const spMenu = document.getElementById('sp-menu');
        const spLinks = document.querySelectorAll('.sp-link');

        const toggleMenu = (open) => {
            if (spMenu) {
                if (open) {
                    spMenu.style.transform = 'translateX(0)';
                    document.body.style.overflow = 'hidden';
                } else {
                    spMenu.style.transform = 'translateX(100%)';
                    document.body.style.overflow = '';
                }
            }
        };

        if (menuOpen) menuOpen.addEventListener('click', () => toggleMenu(true));
        if (menuClose) menuClose.addEventListener('click', () => toggleMenu(false));
        spLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));
    } catch (e) { console.error("Mobile menu error:", e); }

    // --- 5. Scroll Reveal ---
    try {
        const fadeElements = document.querySelectorAll('[class*="reveal-"], .fade-in-section');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('is-visible');
            });
        }, { threshold: 0.1 });
        fadeElements.forEach(el => observer.observe(el));
    } catch (e) { console.error("Scroll reveal error:", e); }

    // --- 6. Security ---
    try {
        document.addEventListener('contextmenu', (e) => e.preventDefault());
        document.addEventListener('copy', (e) => e.preventDefault());
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 'i' || e.key === 's')) {
                e.preventDefault();
            }
        });
    } catch (e) { console.error("Security logic error:", e); }

    // --- 7. Swiper ---
    try {
        const voiceSwiperEl = document.querySelector('.voice-swiper');
        if (typeof Swiper !== 'undefined' && voiceSwiperEl && !voiceSwiperEl.closest('.hidden')) {
            new Swiper(voiceSwiperEl, {
                slidesPerView: 1.2,
                spaceBetween: 20,
                centeredSlides: true,
                loop: true,
                autoplay: { delay: 4000 },
                pagination: { el: '.swiper-pagination', clickable: true },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                breakpoints: {
                    768: { slidesPerView: 2.2 },
                    1024: { slidesPerView: 3, centeredSlides: false }
                }
            });
        }

        const gallerySwiperEl = document.querySelector('.gallery-swiper');
        if (typeof Swiper !== 'undefined' && gallerySwiperEl) {
            new Swiper(gallerySwiperEl, {
                slidesPerView: 1.2,
                spaceBetween: 16,
                centeredSlides: true,
                loop: true,
                autoplay: { delay: 3000 },
                pagination: { el: '.gallery-swiper .swiper-pagination', clickable: true },
                navigation: {
                    nextEl: '.gallery-swiper ~ div .swiper-button-next',
                    prevEl: '.gallery-swiper ~ div .swiper-button-prev',
                },
                breakpoints: {
                    768: { slidesPerView: 2.5, spaceBetween: 24, centeredSlides: true },
                    1024: { slidesPerView: 3.5, spaceBetween: 24, centeredSlides: true }
                }
            });
        }
    } catch (e) { console.error("Swiper error:", e); }

});
