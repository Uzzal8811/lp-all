document.addEventListener("DOMContentLoaded", () => {
    const translations = {
        "ja": {
            "hero_title": "コネスト警備保障株式会社",
            "nav_about": "当社について",
            "nav_service": "選ばれる理由",
            "nav_recruit": "採用情報",
            "nav_voice": "現場の声",
            "nav_access": "アクセス",
            "banner_badge": "積極採用キャンペーン中！",
            "banner_text": "【高収入・好待遇で採用中】",
            "banner_sub": "未経験からでも安心のサポート体制・各種手当充実",
            "banner_btn": "今すぐWEBで応募する",
            "cta_phone_label": "お電話での問い合わせ",
            "cta_phone_btn": "電話する",
            "cta_web": "WEB応募",
            "cta_web_long": "WEB応募",
            "cta_line": "LINE公式アカウント",
            "cta_line_apply": "LINEで応募",
            "section_intro": "ご紹介",
            "intro_h3": "こんなお悩みありませんか？",
            "intro_q1": "警備の仕事は初めてで<br class=\"lg:hidden\">自分にできるか不安に感じている",
            "intro_q2": "年齢や経験に関係なく、<br class=\"lg:hidden\">頑張りをきちんと評価してほしい",
            "intro_q3": "安定した収入を得ながら、<br class=\"lg:hidden\">長く続けられる仕事を探している",
            "intro_q4": "怒鳴られることや、<br class=\"lg:hidden\">人間関係でストレスを感じる職場は避けたい",
            "intro_q5": "毎日フルタイムではなく、<br class=\"lg:hidden\">自分のペースで無理なく働きたい",
            "intro_sub": "そんなあなたは、<br class=\"lg:hidden\">コネスト警備保障株式会社で、<br>新しい一歩を踏み出してみませんか。",
            "section_about": "当社について",
            "about_h3": "フラットで働きやすい環境が、<br><span class=\"relative inline-block\"><span class=\"relative z-10 text-primary\">コネストの最大の特徴</span><span class=\"absolute bottom-1 left-0 w-full h-3 bg-accent/20 -z-10\"></span></span>です。",
            "about_p": "東京都練馬区に拠点を置くコネスト警備保障株式会社は、江古田駅から徒歩6分の場所で、警備サービスを提供しています。<br>当社は、上下関係の厳しさやギスギスした雰囲気とは無縁で、フラットで働きやすい環境が特徴です。<br>入社後は丁寧な研修があり、現場も複数名体制で、立ち位置や声かけなどをしっかりフォローするため、いきなり一人で任されることはありません。<br>未経験の方も安心してスタートできる環境で、あなたの活躍をサポートいたします。",
            "section_service": "選ばれる理由",
            "service_01_title": "社長との距離が近いスタートアップ",
            "service_01_text": "2025年設立のスタートアップ警備会社です。<br>社長自身も現場に出るため、社員との距離が近く風通しの良い環境です。",
            "service_02_title": "頑張りを正当に評価する体制",
            "service_02_text": "年功序列ではなく、頑張り・勤務態度・資格を正当に評価します。<br>未経験からのキャリアアップも可能です。",
            "service_03_title": "働き方を柔軟に選べる",
            "service_03_text": "副業・転職活動中のつなぎとして働くのもOK。<br>「とりあえず働きたい」という方も歓迎します。<br>気に入ったら正社員も選べます。",
            "cta_repeat_h3": "未経験でも歓迎。<br class=\"lg:hidden\">まずは一歩踏み出そう。",
            "section_recruit": "募集要項",
            "recruit_h3": "業務拡大につき大量採用！<br><span class=\"text-accent underline decoration-4 underline-offset-8 inline-block text-[24px] leading-[2.5rem] lg:text-inherit lg:leading-inherit\">2025年設立の<br class=\"lg:hidden\">スタートアップ警備会社です。</span>",
            "recruit_p1": "● 今は特別なスキルがないけど、<br class=\"lg:hidden\">何かを身につけたい",
            "recruit_p2": "● 年功序列ではなく、<br class=\"lg:hidden\">頑張りを見てほしい",
            "recruit_p3": "● 将来につながる経験がしたい",
            "recruit_p4": "● 若いうちにポジションや<br class=\"lg:hidden\">役割を任されたい",
            "recruit_p5": "● 楽なだけの仕事より、<br class=\"lg:hidden\">成長できる環境を選びたい",
            "recruit_match": "1つでも当てはまれば、ここは合います。<br>一緒に会社を大きくしてくれる方々を大募集しています。",
            "support_h4": "未経験サポート",
            "support_p": "未経験の方も心配はいりません。<br>最初は必ず先輩スタッフ・隊長と一緒に現場へ入り、複数名体制でスタートします。<br>「立ち位置」「合図の出し方」「声かけのタイミング」まで、現場で一つずつ丁寧に教えます。<br>いきなり1人で現場を任せることは絶対にありません。<br>慣れてくれば、以下のようにステップアップをしていきます。",
            "step1": "1.現場をまとめる",
            "step2": "2.後輩に教える",
            "step3": "3.隊長として活躍",
            "area_p1": "現場はすべて直行直帰！",
            "area_p2": "練馬区・23区内<br class=\"lg:hidden\">・埼玉方面がメイン",
            "req_salary_label": "給与",
            "req_salary_val": "日給 11,000円〜14,000円<br>夜勤日給：12,000円〜<br>固定残業代：なし",
            "req_allowance_label": "一律手当",
            "req_allowance_val": "通勤・皆勤・家族手当：あり<br>その他一律手当：あり",
            "req_various_label": "各種手当",
            "req_various_attendance": "■ 精勤手当",
            "req_various_attendance_val": "20日勤務：日給＋500円 / 30日勤務：日給＋1,000円<br>※当月分にまとめて加算",
            "req_various_cert": "■ 資格手当",
            "req_various_cert_val": "交通誘導2級資格手当：月5,000円",
            "req_various_captain": "■ 隊長手当",
            "req_various_captain_val": "3人以上：600円 / 6人以上：隊長600円／サブリーダー300円",
            "req_benefits_label": "福利厚生",
            "req_benefits_val": "社会保険完備、日払い・週払いOK、制服貸与、バイク・自転車通勤OK",
            "req_bonus_normal_val": "■ 通常：60,000円<br><span class=\"text-xs opacity-70\">（30勤務まで1勤務ごと1,000円＋残額一括）</span>",
            "req_bonus_qualified_val": "■ 交通誘導2級所持者：80,000円<br><span class=\"text-xs opacity-70\">（80勤務まで1勤務ごと1,000円）</span>",
            "req_bonus_label": "入社祝い金",
            "section_gallery": "ギャラリー",
            "section_message": "代表メッセージ",
            "message_h3": "「無理なく、長く、自分らしく」<br>警備のイメージを変えていきたい。",
            "message_p": "警備が初めての方でも、安心して働いてもらえる会社を目指しています。<br>私自身が元警備員として現場に立ってきたからこそ、無理な配置や一方的な指示はしません。<br>分からないことはその場で聞ける環境です。<br>年齢や経験は問いません。<br>あなたのペースで、長く続けられる仕事を一緒にしていきましょう。",
            "ceo_title": "代表取締役社長",
            "section_access": "アクセス",
            "info_address_label": "Address",
            "info_address_val": "〒176-0005 東京都練馬区<br class=\"lg:hidden\">旭丘１丁目５７−１２",
            "info_phone_label": "Phone",
            "info_hours_label": "Business Hours",
            "info_hours_val": "9:00 〜 17:00 / 定休日：土日祝",
            "footer_nav_top": "トップ",
            "footer_rights": "&copy; 2026 コネスト警備保障株式会社 All rights reserved."
        },
        "en": {
            "hero_title": "Conest Security Co., Ltd.",
            "nav_about": "About Us",
            "nav_service": "Why Us",
            "nav_recruit": "Recruit",
            "nav_voice": "Voice",
            "nav_access": "Access",
            "banner_badge": "Active Hiring Campaign!",
            "banner_text": "[High Salary & Great Benefits]",
            "banner_sub": "Full support for beginners & extensive bonuses",
            "banner_btn": "Apply Online Now",
            "cta_phone_label": "Phone Inquiry",
            "cta_phone_btn": "Call Us",
            "cta_web": "Apply Online",
            "cta_web_long": "Web Reservation / Registration",
            "cta_line": "Official LINE Account",
            "cta_line_apply": "Apply via LINE",
            "section_intro": "Introduction",
            "intro_h3": "Do you have any of these concerns?",
            "intro_q1": "I am new to security work and<br class=\"lg:hidden\">worried if I can do it.",
            "intro_q2": "I want my hard work rewarded<br class=\"lg:hidden\">regardless of age or experience.",
            "intro_q3": "I am looking for a long-term job<br class=\"lg:hidden\">with stable income.",
            "intro_q4": "I want to avoid stressful workplaces<br class=\"lg:hidden\">with shouting or bad relationships.",
            "intro_q5": "I want to work at my own pace<br class=\"lg:hidden\">rather than full-time every day.",
            "intro_sub": "If so, why not take<br class=\"lg:hidden\">a new step with Conest Security?<br>We are here to support you.",
            "section_about": "About Us",
            "about_h3": "A flat and easy-to-work environment is<br><span class=\"relative inline-block\"><span class=\"relative z-10 text-primary\">Conest's Greatest Feature</span><span class=\"absolute bottom-1 left-0 w-full h-3 bg-accent/20 -z-10\"></span></span>.",
            "about_p": "Based in Nerima, Tokyo, Conest Security Co., Ltd. provides security services just 6 minutes from Ekoda Station.<br>Our company is free from strict hierarchies or tense atmospheres, featuring a flat and friendly environment.<br>After joining, we provide thorough training and on-site support by working in teams, so you are never left alone suddenly.<br>We support your success in an environment where even beginners can start with confidence.",
            "section_service": "Why Choose Us",
            "service_01_title": "Startup with Direct Access to CEO",
            "service_01_text": "We are a startup security company founded in 2025.<br>Our CEO also works on-site, ensuring a transparent and flat culture.",
            "service_02_title": "Fair Evaluation System",
            "service_02_text": "We evaluate based on performance, attitude, and certifications, not seniority.<br>Career growth is possible even for those without experience.",
            "service_03_title": "Flexible Work Styles",
            "service_03_text": "Working as a side job or during a job search is perfectly fine.<br>We welcome those who just want to 'start working for now.'<br>Full-time positions are available if you like the job.",
            "cta_repeat_h3": "Beginners welcome.<br class=\"lg:hidden\">Take your first step today.",
            "section_recruit": "Requirement",
            "recruit_h3": "Massive Hiring for Expansion!<br><span class=\"text-accent underline decoration-4 underline-offset-8 inline-block text-[24px] leading-[2.5rem] lg:text-inherit lg:leading-inherit\">A Startup Security Company<br class=\"lg:hidden\">Founded in 2025.</span>",
            "recruit_p1": "● I don't have special skills now, but<br class=\"lg:hidden\">I want to gain something new.",
            "recruit_p2": "● I want my hard work rewarded,<br class=\"lg:hidden\">not based on seniority.",
            "recruit_p3": "● I want experience that leads to a future.",
            "recruit_p4": "● I want to be given roles and<br class=\"lg:hidden\">positions while I'm young.",
            "recruit_p5": "● I want a growth environment<br class=\"lg:hidden\">over an easy but stagnant job.",
            "recruit_match": "If even one applies, you'll fit here.<br>We are looking for people to grow the company together.",
            "support_h4": "Beginner Support",
            "support_p": "Don't worry even if you have no experience.<br>You will always start on-site with senior staff or captains in a team.<br>We teach everything carefully, from positioning to hand signals.<br>We never leave you alone on-site suddenly.<br>As you gain experience, you can step up as follows.",
            "step1": "1. Lead the site",
            "step2": "2. Teach juniors",
            "step3": "3. Excel as a Captain",
            "area_p1": "Commute directly to the site!",
            "area_p2": "Mainly in Nerima, 23 Wards,<br class=\"lg:hidden\">and Saitama area.",
            "req_salary_label": "Salary",
            "req_salary_val": "Daily: 11,000 - 14,000 JPY<br>Night Shift: 12,000 JPY+<br>No fixed overtime pay",
            "req_allowance_label": "Allowances",
            "req_allowance_val": "Commuting/Perfect Attendance/Family: Yes<br>Other flat-rate allowances: Yes",
            "req_various_label": "Various Allowances",
            "req_various_attendance": "■ Perfect Attendance",
            "req_various_attendance_val": "20 days: +500 JPY/day / 30 days: +1,000 JPY/day<br>*Paid as a monthly total",
            "req_various_cert": "■ Certification Bonus",
            "req_various_cert_val": "Traffic Control Level 2: +5,000 JPY/month",
            "req_various_captain": "■ Team Leader Bonus",
            "req_various_captain_val": "3+ members: 600 JPY / 6+ members: Leader 600 JPY, Sub-Leader 300 JPY",
            "req_benefits_label": "Benefits",
            "req_benefits_val": "Full Social Insurance, Daily/Weekly pay OK, Uniform provided, Bike/Bicycle commute OK",
            "req_bonus_normal_val": "■ Normal: 60,000 JPY<br><span class=\"text-xs opacity-70\">(1,000 JPY per shift for first 30 shifts + Lump sum balance)</span>",
            "req_bonus_qualified_val": "■ Qualified (Level 2): 80,000 JPY<br><span class=\"text-xs opacity-70\">(1,000 JPY per shift for first 80 shifts)</span>",
            "req_bonus_label": "Welcome Bonus",
            "section_gallery": "Gallery",
            "section_message": "Message",
            "message_h3": "Changing the image of security:<br>\"Long-term, stress-free, and authentic.\"",
            "message_p": "We aim to be a company where even those new to security can work with peace of mind.<br>Because I have worked on-site myself as a former guard, I never issue one-sided orders.<br>Everything can be discussed on the spot.<br>Age and experience do not matter.<br>Let's find a job you can keep for a long time at your own pace.",
            "ceo_title": "President & CEO",
            "section_access": "Access",
            "info_address_label": "Address",
            "info_address_val": "1-57-12 Asahigaoka, Nerima, Tokyo 176-0005",
            "info_phone_label": "Phone",
            "info_hours_label": "Business Hours",
            "info_hours_val": "9:00 - 17:00 / Closed: Sat, Sun, Holidays",
            "footer_nav_top": "Home",
            "footer_rights": "&copy; 2026 Conest Security Co., Ltd. All rights reserved."
        }
    };

    function initLanguage() {
        const savedLang = localStorage.getItem('site_lang') || 'ja';
        setLanguage(savedLang);

        const langBtns = document.querySelectorAll('.lang-btn');
        langBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.currentTarget.getAttribute('data-lang');
                setLanguage(lang);
            });
        });
    }

    function setLanguage(lang) {
        if (!translations[lang]) return;

        localStorage.setItem('site_lang', lang);
        
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key]) {
                element.innerHTML = translations[lang][key];
            }
        });

        document.documentElement.lang = lang;

        document.querySelectorAll('.lang-btn').forEach(btn => {
            const btnLang = btn.getAttribute('data-lang');
            if (btnLang === lang) {
                btn.classList.add('bg-primary', 'text-white');
                btn.classList.remove('text-gray-400', 'text-white/50');
            } else {
                btn.classList.remove('bg-primary', 'text-white');
                btn.classList.add('text-gray-400');
                if (btn.closest('#mobile-menu')) {
                    btn.classList.add('text-white/50');
                    btn.classList.remove('text-gray-400');
                }
            }
        });
    }

    initLanguage();
});
