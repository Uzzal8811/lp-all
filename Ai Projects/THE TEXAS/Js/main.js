document.addEventListener('DOMContentLoaded', () => {

    // --- 0. Multi-language Support (Prioritized for reliability) ---
    const translations = {
        ja: {
            "nav-about": "About",
            "nav-service": "Service",
            "nav-menu": "Menu",
            "nav-gallery": "Gallery",
            "nav-access": "Access",
            "nav-reserve": "ご予約",
            "hero-title": "豪快な500g<br>ステーキと<br><em>本場メキシコ料理を<br>心ゆくまで</em>",
            "hero-subtitle": "500gの圧倒的満足感<br>深夜25時まで営業中<br>入谷駅から徒歩7分",
            "cta-tel": "050-5448-7951",
            "cta-hours": "【営業時間】11:30～翌1:00<br class=\"sp-only\">（料理L.O. 翌0:30 ドリンクL.O. 翌0:30）",
            "cta-reserve-btn": "Hotpepperで予約",
            "cta-official": "公式サイト",
            "intro-label": "INTRODUCTION",
            "intro-title": "<em>真のダイナー体験を</em>",
            "intro-p-title": "こんな方におすすめ",
            "intro-li-1": "500gの極厚ステーキを<br class=\"sp-only\">豪快に楽しみたい方",
            "intro-li-2": "本場メキシコ料理を<br class=\"sp-only\">楽しみたい方",
            "intro-li-3": "深夜まで本格的な<br class=\"sp-only\">料理を求める方",
            "intro-li-4": "アメリカ西部の雰囲気の中で<br class=\"sp-only\">食事を楽しみたい方",
            "intro-li-5": "ご家族や友人と笑顔あふれる<br class=\"sp-only\">食卓を囲みたい方",
            "intro-text": "肉の旨みと異国のスパイスが織りなす、<br class=\"pc-only\">とっておきの時間をぜひ当店でお過ごしください。",
            "about-label": "ABOUT US",
            "about-title": "ザ・テキサスのこだわり",
            "about-sub": "入谷駅から徒歩7分、<br><span class=\"text-texasRed italic serif\">アメリカ西部の風</span>を<br class=\"sp-only\">感じるダイナー",
            "about-text": "扉を開けた瞬間、ウッディで温かみのあるアメリカンな空間が広がります。まるで現地のダイナーに迷い込んだかのような臨場感の中で、500gの極厚ステーキや本場さながらのメキシコ料理をお楽しみいただけます。<br>深夜25時まで営業しており、日常の「ちょっと特別な肉の日」を彩る、地域に愛されるお店です。",
            "service-label": "SERVICE",
            "service-title": "至福のひとときを演出するサービス",
            "service-t1": "肉好きを唸らせる<br><span class=\"text-texasRed\">500gの極厚ステーキ</span>",
            "service-p1": "看板メニューの「テキサス・ステーキセット」は、肉本来の旨みを閉じ込めたジューシーで分厚い一皿です。<br>香ばしい香りが広がる鉄板の音とともに、豪快にかぶりつく満足感はまさに格別。<br>お好みの調味料で味付けできるウエスタンスタイルで、自分だけの“肉体験”を堪能できます。",
            "service-t2": "スパイスが食欲をそそる<br><span class=\"text-texasGreen\">多彩なメキシコ料理</span>",
            "service-p2": "手軽に食べられる「タコス」や、挽き肉と金時豆をじっくり煮込んだ「チリコンカン」など、アメリカ南部・メキシコ風のメニューも充実。<br>パリッとした食感の「チョリソ」や、辛党の方におすすめの「メキシカンスープ」など、ステーキだけではない多彩な味わいが揃っています。",
            "service-t3": "開放的でお洒落な<br><span class=\"opacity-40 italic serif\">全80席</span>の寛ぎ空間",
            "service-p3": "鮮やかなグリーンと印象的な赤いテーブルが映える店内には、広々としたテーブル席からお一人様用のカウンター席まで全80席を完備。<br>温かなペンダントライトに照らされた空間は、ご同僚との一杯や女子会、特別な日のディナーなど、あらゆるシーンを魅力的に演出します。",
            "recommend-label": "RECOMMEND",
            "menu-recommend": "極上の逸品、お薦めメニュー",
            "menu-steak": "テキサス・ステーキセット",
            "menu-steak-p": "5,930円(税込)",
            "menu-steak-d": "500gのボリュームで大満足！<br>豪快に焼き上げる肉の旨味が凝縮された一皿です。",
            "menu-chorizo": "チョリソ",
            "menu-chorizo-p": "900円(税込)",
            "menu-chorizo-d": "パリッと心地よい食感。<br>ビールとの相性も抜群な本格ソーセージです。",
            "menu-tacos": "タコス",
            "menu-tacos-p": "1,100円(税込)",
            "menu-tacos-d": "トルティーヤにお肉や野菜がたっぷり。<br>スパイシーで豊かな味わいです。",
            "menu-list-label": "MENU LIST",
            "menu-list-title": "自慢の料理ラインナップ",
            "menu-set-title": "セット・メニュー",
            "menu-single-title": "単品メニュー",
            "menu-item-1": "ビッグ・ハンバーグ 500g",
            "menu-price-1": "1,870円",
            "menu-item-2": "ビースト・ステーキ 300g",
            "menu-price-2": "3,950円",
            "menu-item-3": "インディオ 225g",
            "menu-price-3": "1,870円",
            "menu-item-4": "テキサス・ステーキ 400g",
            "menu-price-4": "4,650円",
            "menu-single-1": "デンバーハンバーグ: 1,000円",
            "menu-single-2": "チリコンカン: 680円",
            "menu-single-3": "メキシカンサラダ: 330円",
            "menu-single-4": "メキシカンスープ: 800円",
            "gallery-label": "GALLERY",
            "voice-label": "VOICE",
            "voice-title": "お客様からの温かいお声",
            "voice-1": "2回訪問しました。近所ということもありすぐ行けて、本格的なステーキやハンバーグが食べられるのはありがたいです！<br>オープンしたてであまり混んでおらず、すぐ食べられるのも最高。食後のセットコーヒーは好みが分かれるかもしれませんが、メインのお肉がとても美味しいので大満足です。これからも通わせてもらいます！",
            "voice-2": "下町っ子のみならず日本を代表する都内有数のステーキハウス「ビリーザキッド」の名前を戴くことはできなかった名店です。<br>関係者様各位失礼かと存じますが私見を述べさせて頂ければ、「うまい！安い！早い！多い！」と四拍子揃った唯一無二の店だと思います。",
            "voice-3": "何回も行っています！どれも本当に美味しいです。今日の写真は焼肉定食。<br>タレは店主秘伝のもので、お肉の旨味がそのまま肉汁になったような、とても深い味わいです💖 お肉が新鮮でご飯との相性も抜群😋 500gの定食もありボリューム満点！お肉の質が最高です！！！",
            "message-label": "MESSAGE",
            "message-title": "オーナーからのご挨拶",
            "message-sub": "肉の旨味とスパイスの魅力を<br><span class=\"text-texasRed italic serif\">存分にお伝えします</span>",
            "message-text": "分厚く大きなステーキを心ゆくまで堪能していただきたい。そんな想いで500gの大ボリュームメニューをご用意しております。<br>スパイスの効いた本場メキシコの味とともに、温かみのある店内で大切な方とのかけがえのない時間をお過ごしください。",
            "access-label": "ACCESS",
            "access-title": "店舗へのアクセス",
            "shop-name-label": "店舗名",
            "shop-name": "ザ・テキサス",
            "shop-address-label": "住所",
            "shop-address": "〒110-0004 <br>東京都台東区下谷３丁目１０−１１ ＮＹビル",
            "shop-hours-label": "営業時間",
            "shop-hours": "【営業時間】11:30～翌1:00<br class=\"sp-only\">（料理L.O. 翌0:30 ドリンクL.O. 翌0:30）",
            "integrated-cta-label": "RESERVATION",
            "integrated-cta-title": "ご予約はこちらから",
            "integrated-cta-text": "最高のステーキ体験を、最高の空間で。<br>皆様のご来店をスタッフ一同、心よりお待ちしております。",
            "cta-reserve-btn-large": "Hotpepperで即時予約",
            "footer-company": "THE TEXAS 入谷店"
        },
        en: {
            "nav-about": "About",
            "nav-service": "Service",
            "nav-menu": "Menu",
            "nav-gallery": "Gallery",
            "nav-access": "Access",
            "nav-reserve": "Reserve",
            "hero-title": "Authentic 500g Steak &<br><em>Real Mexican Cuisine</em>",
            "hero-subtitle": "Epic 500g Satisfaction<br>Open until 1:00 AM<br>7 min from Iriya Station",
            "cta-tel": "050-5448-7951",
            "cta-hours": "Open 11:30 - 1:00 AM<br class=\"sp-only\"> (L.O. 0:30)",
            "cta-reserve-btn": "Book on Hotpepper",
            "cta-official": "Official Site",
            "intro-label": "INTRODUCTION",
            "intro-title": "<em>True Diner Experience</em>",
            "intro-p-title": "Recommended<br><span class=\"text-texasRed\">For You</span>",
            "intro-li-1": "Those who want to enjoy a<br class=\"sp-only\"> massive 500g steak",
            "intro-li-2": "Those who love authentic<br class=\"sp-only\"> Mexican food",
            "intro-li-3": "Those seeking real food<br class=\"sp-only\"> late at night",
            "intro-li-4": "Those who want a Western<br class=\"sp-only\"> US atmosphere",
            "intro-li-5": "Families and friends who<br class=\"sp-only\"> want a fun meal",
            "intro-text": "The fusion of juicy meat and exotic spices.<br class=\"pc-only\">Enjoy a special time with us.",
            "about-label": "ABOUT US",
            "about-title": "Our Philosophy",
            "about-sub": "7 min from Iriya Station. <br>Feel the <span class=\"text-texasRed italic serif\">spirit of the American West</span>.",
            "about-text": "Step inside to a warm, woody American space. Experience authentic 500g steaks and Mexican dishes that make you feel like you're in a real US diner.<br>Open until 1:00 AM, we are a local favorite for that 'special steak day'.",
            "service-label": "SERVICE",
            "service-title": "Experience the Best Dining",
            "service-t1": "Legendary <br><span class=\"text-texasRed\">500g Thick Steak</span>",
            "service-p1": "Our signature Texas Steak Set is a juicy, thick plate that locks in the meat's natural flavor. A truly exceptional dining experience.",
            "service-t2": "Spicy & Appetizing <br><span class=\"text-texasGreen\">Mexican Dishes</span>",
            "service-p2": "Enjoy a wide range of Tex-Mex favorites like Tacos and Chili Con Carne, slow-cooked to perfection with authentic spices.",
            "service-t3": "Open & Stylish <br><span class=\"opacity-40 italic serif\">80-Seat</span> Space",
            "service-p3": "From spacious tables to counter seats, we have 80 seats available. Perfect for any occasion.",
            "menu-recommend": "Our Recommendations",
            "menu-steak": "Texas Steak Set",
            "menu-steak-p": "¥5,930 (incl. tax)",
            "menu-steak-d": "Maximum satisfaction with 500g!<br>A masterpiece of concentrated meat flavor.",
            "menu-chorizo": "Chorizo",
            "menu-chorizo-p": "¥900 (incl. tax)",
            "menu-chorizo-d": "Crispy texture.<br>Perfect pairing with a cold beer.",
            "menu-tacos": "Tacos",
            "menu-tacos-p": "¥1,100 (incl. tax)",
            "menu-tacos-d": "Filled with meat and vegetables.<br>Spicy and rich in flavor.",
            "menu-list-title": "Full Menu",
            "menu-set-title": "Set Menus",
            "menu-single-title": "A La Carte",
            "menu-item-1": "Big Hamburg 500g",
            "menu-price-1": "¥1,870",
            "menu-item-2": "Beast Steak 300g",
            "menu-price-2": "¥3,950",
            "menu-item-3": "Indio 225g",
            "menu-price-3": "¥1,870",
            "menu-item-4": "Texas Steak 400g",
            "menu-price-4": "¥4,650",
            "menu-single-1": "Denver Hamburg: ¥1,000",
            "menu-single-2": "Chili Con Carne: ¥680",
            "menu-single-3": "Mexican Salad: ¥330",
            "menu-single-4": "Mexican Soup: ¥800",
            "voice-title": "Customer Reviews",
            "voice-1": "I've visited twice! It's great to be able to enjoy authentic steak and hamburg steaks so close by.<br>It's newly opened and not too crowded yet, which is perfect. The main meat dishes are absolutely delicious. I'll definitely be coming back!",
            "voice-2": "This is a hidden gem that matches the quality of Tokyo's top steak houses.<br>In my opinion, it's a unique shop that hits the mark for 'delicious, cheap, fast, and generous portions!'",
            "voice-3": "I've been here many times! Everything is truly delicious.<br>The meat is fresh and goes perfectly with rice. They even have 500g sets for maximum satisfaction. The quality of the meat is top-notch!!!",
            "message-title": "Owner's Greeting",
            "message-sub": "Sharing the charm of meat and spices",
            "message-text": "We want you to enjoy thick, massive steaks to your heart's content. That's why we serve our 500g monster steaks.<br>Together with authentic Mexican flavors, please enjoy a precious time with your loved ones.",
            "access-title": "Access & Info",
            "shop-name": "THE TEXAS",
            "shop-address": "NY Bldg, 3-10-11 Shitaya, Taito-ku, Tokyo",
            "shop-hours": "11:30 - 1:00 AM<br class=\"sp-only\"> (Food L.O. 0:30 / Drink L.O. 0:30)",
            "integrated-cta-title": "Make a Reservation",
            "integrated-cta-text": "Experience the best steak in the perfect atmosphere.<br>Our team looks forward to welcoming you.",
            "footer-company": "THE TEXAS Iriya"
        },
        zh: {
            "nav-about": "关于我们",
            "nav-service": "服务",
            "nav-menu": "菜单",
            "nav-gallery": "画廊",
            "nav-access": "交通",
            "nav-reserve": "预约",
            "hero-title": "豪迈500克牛排与<br><em>正宗墨西哥料理</em>",
            "hero-subtitle": "500克的极致满足<br>营业至凌晨1点<br>入谷站步行7分钟",
            "cta-tel": "050-5448-7951",
            "cta-hours": "营业时间 11:30 - 1:00 AM<br class=\"sp-only\"> (L.O. 0:30)",
            "cta-reserve-btn": "Hotpepper 预约",
            "cta-official": "官方网站",
            "intro-label": "简介",
            "intro-title": "<em>真正的餐厅体验</em>",
            "intro-p-title": "为您<br><span class=\"text-texasRed\">特别推荐</span>",
            "intro-li-1": "想豪迈品尝500克<br class=\"sp-only\">厚切牛排的人",
            "intro-li-2": "想享受正宗墨西哥<br class=\"sp-only\">料理的人",
            "intro-li-3": "深夜也想品尝正宗<br class=\"sp-only\">美食的人",
            "intro-li-4": "想感受美国西部<br class=\"sp-only\">氛围的人",
            "intro-li-5": "想和家人朋友一起<br class=\"sp-only\">欢笑用餐的人",
            "intro-text": "肉质的鲜美与异国香料的交织。<br class=\"pc-only\">请在我们的店里度过特别的时光。",
            "about-label": "关于我们",
            "about-title": "我们的坚持",
            "about-sub": "入谷站步行7分钟，<br>感受<span class=\"text-texasRed italic serif\">美国西部的风情</span>",
            "about-text": "推开店门，温馨的木质美式空间便展现在眼前。在这里，您可以品尝到500克厚切牛排和正宗墨西哥料理，仿佛置身于美国当地的餐厅。<br>营业至凌晨1点，是您度过“特别牛排日”的最佳选择。",
            "service-label": "服务内容",
            "service-title": "为您提供至尊体验",
            "service-t1": "让肉食爱好者尖叫的 <br><span class=\"text-texasRed\">500克厚切牛排</span>",
            "service-p1": "招牌菜单“德克萨斯牛排套餐”锁住了肉质本身的鲜美。大口吃肉的满足感绝无仅有。",
            "service-t2": "香辣诱人的 <br><span class=\"text-texasGreen\">多样墨西哥料理</span>",
            "service-p2": "这里不仅有方便食用的“塔可饼”，还有精心炖制的“辣肉酱”等丰富的美式墨西哥菜肴。",
            "service-t3": "宽敞时尚的 <br><span class=\"opacity-40 italic serif\">80个席位</span>",
            "service-p3": "从宽敞的桌席到单人柜台席，共有80个席位。适合各种社交场合。",
            "menu-recommend": "精品推荐菜单",
            "menu-steak": "德克萨斯牛排套餐",
            "menu-steak-p": "5,930日元(含税)",
            "menu-steak-d": "500克的超大分量！<br>浓缩了牛肉本身鲜美的杰作。",
            "menu-chorizo": "墨西哥辣香肠",
            "menu-chorizo-p": "900日元(含税)",
            "menu-chorizo-d": "口感脆爽。<br>是啤酒的最佳拍档。",
            "menu-tacos": "塔可饼",
            "menu-tacos-p": "1,100日元(含税)",
            "menu-tacos-d": "充满肉类和蔬菜。<br>香辣可口，味道浓郁。",
            "menu-list-title": "完整菜单",
            "menu-set-title": "套餐菜单",
            "menu-single-title": "单点菜品",
            "menu-item-1": "巨无霸汉堡排 500g",
            "menu-price-1": "1,870日元",
            "menu-item-2": "野兽牛排 300g",
            "menu-price-2": "3,950日元",
            "menu-item-3": "印第安牛排 225g",
            "menu-price-3": "1,870日元",
            "menu-item-4": "德克萨斯牛排 400g",
            "menu-price-4": "4,650日元",
            "menu-single-1": "丹佛汉堡排: 1,000日元",
            "menu-single-2": "辣肉酱: 680日元",
            "menu-single-3": "墨西哥沙拉: 330日元",
            "menu-single-4": "墨西哥汤: 800日元",
            "gallery-label": "画廊",
            "voice-title": "客户评价",
            "voice-1": "我已经来过两次了！离家很近，能吃到正宗的牛排和汉堡肉排真是太好了！<br>刚开业不久，还不算太拥挤，上菜很快。主菜的肉质非常鲜美，让我非常满意。以后会经常光顾的！",
            "voice-2": "这是一家可以与东京顶级牛排馆媲美的名店。<br>在我看来，这是一家真正做到了‘好吃、便宜、快速、分量足’四者兼备的独一無二的店。",
            "voice-3": "我已经来过很多次了！每一道菜都非常好吃。<br>肉质新鲜，和米饭是绝配。还有500克的套餐，分量十足！肉的质量真的是顶级的！！！",
            "message-title": "店长致辞",
            "message-sub": "传达肉类与香料的魅力",
            "message-text": "我们希望您能尽情享受厚重的大牛排。这就是我们推出500克超大分量菜单的初衷。<br>请在温馨的店内，与重要的人一起享受正宗的墨西哥风味和美好时光。",
            "access-title": "交通信息",
            "shop-name": "ザ・テキサス (THE TEXAS)",
            "shop-address": "东京都台东区下谷3-10-11 NY大厦",
            "shop-hours": "11:30 - 1:00 AM<br class=\"sp-only\"> (食物 L.O. 0:30 / 饮料 L.O. 0:30)",
            "integrated-cta-title": "欢迎预约",
            "integrated-cta-text": "在最佳的氛围中，享受最棒的牛排体验。<br>全体员工衷心期待您的光临。",
            "footer-company": "THE TEXAS 入谷店"
        },
        ko: {
            "nav-about": "소개",
            "nav-service": "서비스",
            "nav-menu": "메뉴",
            "nav-gallery": "갤러리",
            "nav-access": "오시는 길",
            "nav-reserve": "예약",
            "hero-title": "호쾌한 500g 스테이크와<br><em>정통 멕시코 요리를 마음껏</em>",
            "hero-subtitle": "500g의 압도적인 만족감<br>심야 25시까지 영업 중<br>이리야역에서 도보 7분",
            "cta-tel": "050-5448-7951",
            "cta-hours": "영업시간 11:30 - 1:00 AM<br class=\"sp-only\"> (L.O. 0:30)",
            "cta-reserve-btn": "Hotpepper 예약",
            "cta-official": "공식 사이트",
            "intro-label": "소개",
            "intro-title": "<em>진정한 다이너 체험</em>",
            "intro-p-title": "이런 분들께<br><span class=\"text-texasRed\">추천합니다</span>",
            "intro-li-1": "500g의 거대한 스테이크를<br class=\"sp-only\"> 즐기고 싶은 분",
            "intro-li-2": "정통 멕시코 요리를<br class=\"sp-only\"> 좋아하시는 분",
            "intro-li-3": "심야에도 제대로 된<br class=\"sp-only\"> 요리를 찾는 분",
            "intro-li-4": "미국 서부의 분위기를<br class=\"sp-only\"> 느끼고 싶은 분",
            "intro-li-5": "가족, 친구와 즐거운<br class=\"sp-only\"> 식사를 하고 싶은 분",
            "intro-text": "육즙 가득한 고기와 이국적인 스파이스의 조화.<br class=\"pc-only\">저희 매장에서 특별한 시간을 보내세요.",
            "about-label": "소개",
            "about-title": "더 텍사스의 고집",
            "about-sub": "이리야역 도보 7분, <br><span class=\"text-texasRed italic serif\">미국 서부의 정취</span>가 느껴지는 다이너",
            "about-text": "문을 여는 순간, 따뜻하고 포근한 아메리칸 공간이 펼쳐집니다. 500g 스테이크와 정통 멕시코 요리를 즐기며 마치 현지 다이너에 온 듯한 분위기를 느껴보세요.<br>새벽 1시까지 영업하여 언제든 특별한 식사를 즐기실 수 있습니다.",
            "service-label": "서비스",
            "service-title": "최고의 다이닝 체험",
            "service-t1": "고기 애호가를 사로잡는 <br><span class=\"text-texasRed\">500g 극후 스테이크</span>",
            "service-p1": "대표 메뉴인 '텍사스 스테이크 세트'는 고기 본연의 맛을 가둔 육즙 가득한 한 그릇입니다. 압도적인 만족감을 느껴보세요.",
            "service-t2": "식욕을 돋우는 <br><span class=\"text-texasGreen\">다양한 멕시코 요리</span>",
            "service-p2": "타코부터 칠리 콘 카르네까지, 정통 스파이스로 맛을 낸 다양한 멕시코 요리를 만나보세요.",
            "service-t3": "넓고 세련된 <br><span class=\"opacity-40 italic serif\">80석</span>의 여유로운 공간",
            "service-p3": "넓은 테이블석부터 카운터석까지 총 80석을 완비하였습니다. 어떤 모임에도 완벽한 장소입니다.",
            "recommend-label": "추천 메뉴",
            "menu-steak": "텍사스 스테이크 세트",
            "menu-steak-p": "5,930엔 (세금 포함)",
            "menu-steak-d": "500g의 압도적 볼륨!<br>고기의 감칠맛이 응축된 명작입니다.",
            "menu-chorizo": "초리조",
            "menu-chorizo-p": "900엔 (세금 포함)",
            "menu-chorizo-d": "톡 터지는 식감.<br>맥주와 찰떡궁합인 정통 소시지입니다.",
            "menu-tacos": "타코",
            "menu-tacos-p": "1,100엔 (세금 포함)",
            "menu-tacos-d": "고기와 야채가 가득.<br>매콤하고 풍부한 맛의 타코입니다.",
            "menu-list-title": "전체 메뉴",
            "menu-set-title": "세트 메뉴",
            "menu-single-title": "단품 요리",
            "menu-item-1": "빅 함바그 500g",
            "menu-price-1": "1,870엔",
            "menu-item-2": "비스트 스테이크 300g",
            "menu-price-2": "3,950엔",
            "menu-item-3": "인디오 스테이크 225g",
            "menu-price-3": "1,870엔",
            "menu-item-4": "텍사스 스테이크 400g",
            "menu-price-4": "4,650엔",
            "menu-single-1": "덴버 함바그: 1,000엔",
            "menu-single-2": "칠리 콘 카르네: 680엔",
            "menu-single-3": "멕시칸 샐러드: 330엔",
            "menu-single-4": "멕시칸 스프: 800엔",
            "gallery-label": "갤러리",
            "voice-title": "고객 후기",
            "voice-1": "벌써 두 번째 방문입니다! 집 근처에서 이렇게 본격적인 스테이크와 함바그를 먹을 수 있어 정말 좋네요.<br>새로 오픈해서 아직 많이 붐비지 않아 바로 먹을 수 있는 점도 최고입니다. 메인 고기 요리가 정말 맛있어서 대만족입니다. 앞으로도 자주 올게요!",
            "voice-2": "도쿄 유수의 스테이크 하우스에 뒤지지 않는 숨은 맛집입니다.<br>제 개인적인 의견으로는 '맛있고, 저렴하고, 빠르고, 양 많은' 네 박자를 모두 갖춘 유일무이한 가게라고 생각합니다.",
            "voice-3": "여러 번 방문했습니다! 모든 메뉴가 정말 맛있어요.<br>고기가 신선해서 밥과 궁합이 최고입니다. 500g 정식도 있어서 볼륨 만점! 고기의 질이 정말 훌륭합니다!!!",
            "message-title": "오너 인사말",
            "message-sub": "고기와 스파이스의 매력을 전합니다",
            "message-text": "두껍고 큰 스테이크를 마음껏 즐기시길 바라는 마음으로 500g 메뉴를 준비했습니다.<br>정통 멕시코의 맛과 함께 소중한 분들과 행복한 시간을 보내시길 바랍니다.",
            "access-title": "오시는 길",
            "shop-name": "더 텍사스 (THE TEXAS)",
            "shop-address": "도쿄도 다이토구 시타야 3-10-11 NY빌딩",
            "shop-hours": "11:30 - 01:00 AM<br class=\"sp-only\"> (음식 L.O. 0:30 / 드링크 L.O. 0:30)",
            "integrated-cta-title": "예약 안내",
            "integrated-cta-text": "최고의 스테이크 체험을 최고의 공간에서.<br>여러분의 방문을 전 직원이 진심으로 기다리고 있습니다.",
            "footer-company": "THE TEXAS 이리야점"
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
        const heroImgSrcs = ['img/1.jpg', 'img/2.jpg', 'img/3.jpg', 'img/4.jpg'];
        const heroCategories = ['STEAK & MEXICAN', 'AUTHENTIC TASTE', 'DINER EXPERIENCE', 'TEXAS SPIRIT'];
        
        const fsLayerContainer = document.getElementById('fs-layers');
        const cards = document.querySelectorAll('.fv-card');
        const dotsContainer = document.getElementById('slide-dots');
        const numEl = document.getElementById('fr-num');
        const catEl = document.getElementById('fr-cat');
        let currentHero = 0;

        if (fsLayerContainer && dotsContainer) {
            // Create Background Layers
            heroImgSrcs.forEach((src, i) => {
                const layer = document.createElement('div');
                layer.className = 'fullscreen-layer';
                layer.innerHTML = `<div class="fs-bg"><img src="${src}"></div><div class="fs-overlay"></div>`;
                fsLayerContainer.appendChild(layer);

                const dot = document.createElement('div');
                dot.className = 'dot';
                if(i === 0) dot.classList.add('active');
                dotsContainer.appendChild(dot);
            });

            const layers = document.querySelectorAll('.fullscreen-layer');
            const dots = document.querySelectorAll('.dot');

            function updateHero(idx) {
                layers.forEach(l => l.classList.remove('visible'));
                layers[idx].classList.add('visible');
                
                cards.forEach(c => {
                    c.classList.remove('expand');
                });
                
                dots.forEach(d => d.classList.remove('active'));
                dots[idx].classList.add('active');
                
                if (numEl) numEl.innerText = (idx + 1).toString().padStart(2, '0');
                if (catEl) catEl.innerText = heroCategories[idx];

                setTimeout(() => {
                    if (cards[idx]) cards[idx].classList.add('expand');
                }, 300);
            }

            function nextHero() {
                cards.forEach((c, i) => {
                    setTimeout(() => {
                        c.classList.remove('show', 'expand');
                    }, i * 150);
                });

                setTimeout(() => {
                    layers.forEach(l => l.classList.remove('visible'));
                }, 800);

                setTimeout(() => {
                    currentHero = (currentHero + 1) % HERO_TOTAL;
                    cards.forEach((c, i) => {
                        setTimeout(() => {
                            c.classList.add('show');
                        }, i * 150);
                    });
                    setTimeout(() => {
                        updateHero(currentHero);
                    }, 600);
                }, 1200);
            }

            function bootSequence() {
                cards.forEach((c, i) => {
                    setTimeout(() => {
                        c.classList.add('show');
                    }, i * 300 + 100);
                });
                setTimeout(() => {
                    updateHero(0);
                    setInterval(nextHero, PHASE_A + PHASE_B);
                }, cards.length * 300 + 1000);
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
        if (typeof Swiper !== 'undefined') {
            new Swiper('.voice-swiper', {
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
    } catch (e) { console.error("Swiper error:", e); }

});
