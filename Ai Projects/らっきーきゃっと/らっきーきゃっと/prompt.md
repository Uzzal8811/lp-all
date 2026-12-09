
Step 3: 
======================================================================================
# LP Production Request: Completion of a Modern, Creative, Sophisticated & Classy Design

**Persona:** You are a "highly skilled front-end engineer and UI/UX designer" with experience winning global design awards.
**Theme:** Based on the following requirements, please code a sophisticated landing page (LP) themed around **"Anti-Template feeling."**

---

### ⚠️ CURRENT PROGRESS & INSTRUCTIONS
- **Header & FV (First View):** These have already been implemented but add the menu items in the header. You just need to check the color combinaiton and fonts. If you think it needs to be changed, please change it.
- **Task:** Your task is to **start coding from the SV (Second View) onwards**, including all subsequent sections, global scripts (Back to Top, Anti-copy), and the footer.
- **Consistency:** Ensure the new sections perfectly match the design language, font (`Noto Sans JP`), and spacing rules established in the completed sections.

---

## 1. Project Overview
- **Store Name:**
 [らっきーきゃっと]

- **Industry/Service Content:** 
動物保護

- **Target Audience:** 
２０歳〜６０歳までの日本人　　

- **LP Goals:** 
instagram@mayumicocoa59 

## 2. Design & Worldview
- **Atmosphere Keywords:** 
ポップ　

- **Theme Colors:** 
薄い緑　


- **Font:** 
Use `Noto Sans JP` (Google Fonts).
    - `line-height`: 1.8 or higher (to provide breathing room)
    - `letter-spacing`: 0.05em (to create an elegant feel by widening slightly)
- **Font Size:** Body text 16px or higher (priority on readability)

- **Reference Sites:** 
https://www.lifeboat.jp/

- **Design Instructions:** Analyze the font selection, spacing, and UI parts (button shapes and shadows) of the listed "Reference Sites," and implement while faithfully following that design essence and quality.

## 3. Required Section Configuration
Please include the following sections:

- The margin between sections (**margin-bottom**) should be wider than usual (SP: 80px / PC: 120px or more) to eliminate a cramped feel.
- For each section heading, use a duplicate of `master_4-1.jpg` and place the section name in the center of the image.
- Section headings will be deleted later. The `master_4-1.jpg` heading image should not be placed at full width; use `max-width: 50%`.
- Every section must be responsive and designed Mobile-First.
- **Do not use rounded corners or shadows on images** used in each section.
- Ensure the horizontal width of each section is consistent.
- For text used in each section, if AI-generated, describe it so it is clearly understood as dummy text.
- Design the `<head>` so that favicon, OGP, catchphrase, and description can be implemented as placeholders for later replacement.

---

## 3. Required Section Configuration (START FROM HERE)


### ■ CTA
[Phone call / Inquiry button]
- **Layout:** Elements side-by-side, background is full-width.
- **Content:** Web予約の獲得（LINK）、LINE公式アカウント登録（LINK）、電話問い合わせ（050-0000-0000）

### ■ TV (Third View) - 2 Columns
[Introductory text - about 3 to 6 bullet points]
- **Layout:** 2 columns (Image Left, Text Right; stacked vertically on SP)
- **Image:** `img/master_1-1.jpg` (duplicated use)
- **Content:**
    - Catch: こんなお悩みありませんか？
    - Body: ・野良猫を見かけたけど、何をしてあげたらいいかわからない
・保護した猫との接し方に悩んでいる
・猫がなかなか懐いてくれない
・体調が心配だけど、どうしたらいいかわからない
・大切な猫がいなくなってしまった
・猫を迎えたいけど、不安がある

### ■ About - 2 Columns
[Introduction of store/service]
- **Layout:** 2 columns (Small heading + body on left, image on right; stacked vertically on SP)
- **Image:** `img/master_1-1.jpg` (duplicated use) *Subject to broken grid application.
- **Content:** 人と猫が幸せに暮らせる未来のために

保護猫らっきーきゃっとは、福山市を中心に2021年から活動している保護猫団体です。
不幸な野良猫たちを保護し、一匹一匹と丁寧に向き合いながら、人と猫が安心して暮らせる環境づくりを目指しています。

保護した猫たちに新しい家族とのご縁をつなぐだけでなく、猫との暮らしに関する情報提供やご相談にも対応しています。
現在は保護活動を一時中断しておりますが、頭数が減り次第、再開を予定しています。

### ■ Service
[Left/Right 2-column service points]
- **Layout:** Left/Right 2 columns, Odd rows (Left heading + body : Right image), Even rows (Left image : Right heading + body)
- **Image:** `img/master_1-1.jpg` (duplicated use)
- **Content:**
    
一匹一匹に寄り添う保護・譲渡活動

子猫から成猫まで、一匹ずつ丁寧に向き合いながら保護・飼育・譲渡を行っています。
人との暮らしに慣れるようサポートしながら、新しいご家族のもとへ送り届ける活動を続けています。


猫に関する幅広いご相談に対応

野良猫の飼育や懐かない猫のお世話、飼い猫や野良猫の捜索など、猫に関するさまざまなご相談に対応しています。
状況に応じて、できる限り寄り添いながらサポートしています。



飼育方法や体調面の情報提供もサポート

猫の飼い方や早く懐いてもらう方法、体調が悪くなった時の対処法など、日々の暮らしに役立つ情報もお伝えしています。
24時間メールでご連絡いただけるため、困った時にもご相談しやすい環境を整えています。




### ■ CTA
[Phone call / Inquiry button]
- **Layout:** Elements side-by-side, background is full-width.
- **Content:** Web予約の獲得（LINK）、LINE公式アカウント登録（LINK）、電話問い合わせ（050-0000-0000）

### ■ Menu/Recommend
[Fixed background recommended menu]
- **Layout:** 2 columns inside a parallax background (Image left, Heading + Price + Body right, price is right-aligned)
- **Background:** Use `img/master_16-9.jpg` (duplicated use) and apply a **parallax (fixed background)** effect (`background-attachment: fixed`, etc.).
- **Image:** Use `master_1-1` (duplicated use)
- **Content:** 
保護猫譲渡費用のご案内

メス：40,000円
オス：37,000円

※ハンデのある猫は30〜50％割引となります
※2頭同時に譲渡の場合は割引がございます


### ■ Menu/Price
[2 columns (Left image : Right text) recommended menu]
- **Layout:** Left/Right 2 columns (Image left, Heading + Price + Body right, text is center-aligned)
- **Image:** Use `img/master_4-5.jpg` (duplicated use)
- **Content:** 
 譲渡会の開催日程は、随時お問い合わせにてご案内しております。
お気軽にご連絡ください。

### ■ Gallery
[Slideshow]
- **Layout:** Horizontal carousel slideshow
- **Function:** Slideshow using Swiper.js, etc. Set `max-width` so images don't get too large on PC.
- **Image:** Place about 6 dummy images of `img/master_1-1.jpg`.
- **Behavior:** Implement functionality to expand in a lightbox (modal) when clicked (e.g., Luminous, Lightbox2, or custom modal).

 
### ■ Message
[2-column Representative Greeting]
- **Layout:** 2 columns (Left heading + body, Right image)
- **Image:** `img/master_1-1.jpg` (duplicated use)
- **Content:** Heading [xxxx] : 私たちは、野良猫を減らし、一匹でも多くの猫が安心して家猫として暮らせるよう活動しています。

スタッフもそれぞれ仕事をしながら活動しているため、すぐにご連絡できない場合や、ご対応・ご返信までにお時間をいただくことがございます。

それでも、猫たちのためにできる限り丁寧に向き合い、精いっぱい活動してまいります。
何卒ご理解のほどよろしくお願いいたします。

 

### ■ Contact/Access
- **Layout:** 2-column layout with Address/Phone/Hours/Holidays/SNS on the left and Map on the right.
【店舗名】保護猫らっきーきゃっと
【住所】〒720-0843 広島県福山市赤坂町赤坂
【電話番号】090-7916-5492
【営業時間】１１時〜１８時
【定休日】なし
- **SNS Buttons:** (Do not use images; use horizontal text buttons): 
https://www.neko-jirushi.com/user/288634/
 
### ■ Footer
[Copyright Curent Year, list of internal site links]

## 4. Materials & Content
- **Images:** [Demo images available (Use images in the `img` folder: `master_1-1.jpg`, `master_4-5.jpg`, `master_16-9.jpg`) according to ratio / Use `master_4-1.jpg` for each section heading)]

## 5. Technical & Delivery Requirements
- **Delivery Format:** [HTML/CSS/JS file set]
- **Planned WordPress Conversion:** [Yes (Write with a structure that is easy to convert to a WP theme)]
- **Responsive:** Fully compatible (Build Mobile-First, handle PC with fixed max-width, etc. Columns must be single on SP). Ensure text does not cut off mid-way.
- **SEO Measures:** Use titles and H1 tags conscious of [Region Name + Industry], and perform appropriate tagging (h1, h2, semantic elements).

## 6. Other Special Notes
- **FV Specifications:** Prepare 3 images for PC (`pcfv`) and 3 for SP (`spfv`) in the `img` folder. Implement a slider where these switch with a "soft (cross-fade)" effect. Enable switching by swiping.
- **Ensure the FV is displayed full screen** according to the screen height/width; no gaps at the top or bottom. Use a method where image size is always matched to width while height is variable.
- **Do not use text or buttons; use images only.**
- Use SP version (`spfv`) for SP. Ensure PC FV images are not cut off according to screen width.
- **Handling Content Images:** Prepare demo images for sections other than FV (`master_1-1.jpg`, `master_4-5.jpg`, `master_16-9.jpg`). Implement them as placeholders according to the ratio.
- Specify `object-fit: cover` in CSS so the layout does not break.
- **Libraries:** Use Tailwind CSS (CDN), Swiper.js (CDN).
- **Back to Top Scroll Button:** Place a button at the bottom right to return to the top.
- **Gallery:** Image gallery with left/right sliders; expand in a modal on click.
- **SNS Buttons:** Center on SP and use icon images. Use the official LINE logo for LINE. Do not violate logo usage guidelines.
- **Floating CTA:** Fix phone/web inquiry buttons to the bottom of the screen on SP.
- **Copy Prevention:** Disable right-clicking.
- **Hamburger Menu:** Place a hamburger menu on SP.
- **Image Duplication:** Output all images used without omission or duplicates. Ensure `src` in HTML does not use the same image repeatedly.

## 7. Absolute Rules for Design Implementation (Crucial for Sophistication)
To avoid "unrefined" design, apply the following CSS techniques randomly and appropriately to all sections:

1. **Philosophy of Whitespace:**
    - Section margins (`margin-bottom`) should be wider than usual (SP: 80px / PC: 120px+) to eliminate a cramped feel.
2. **Asymmetric Layout:**
    - In 2-column layouts (About, Message, etc.), do not make left and right perfectly equal (50%:50%); change the rhythm, such as **40% image : 60% text**.
    - **Do not use rounded corners or shadows on images.**
3. **FV (First View) Specs:**
    - Use `img/pcfv01.jpg` (PC 3 images) / `img/spfv01.jpg` (SP 3 images).
    - Use **Swiper.js** and switch with cross-fade (`effect: 'fade'`).
    - Display at full height of the screen and include a decorative element (Scroll Down, etc.) to encourage scrolling at the bottom.
4. **Functional Requirements:**
    - **Top Button:** Place bottom right.
    - **SNS Buttons:** Center on SP.
    - **Floating CTA:** Fixed to bottom on SP.
    - **Image Duplication:** Sequential renaming/placement.

### Prohibited Items
- Summarizing input content
- Adding creative info not in instructions
- Adding impressions or supplements to the end of the output
















