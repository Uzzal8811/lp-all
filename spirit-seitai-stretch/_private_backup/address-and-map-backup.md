# 非公開バックアップ：サロン住所・Google Map・所在地関連コード

> **重要**：このフォルダ（`_private_backup/`）は**公開サーバー（本番環境）にはアップロードしないでください**。
> 万が一 Apache サーバーへアップロードされた場合に備え、同フォルダ内に `.htaccess`（全アクセス拒否）を配置しています。

---

## 1. ACCESSセクション（`index.html`）の元コード

### 住所行（`<table class="access-table">` 内、`店舗名` 行の直後に配置）

```html
                            <tr style="border-bottom: 1px solid var(--primary-light);">
                                <th style="text-align: left; padding: 15px 0;">住所</th>
                                <td>〒542-0083<br>大阪府大阪市中央区東心斎橋1丁目7-30<br>21心斎橋ビル 3F</td>
                            </tr>
```

### Google Map 埋め込みブロック（`<div class="about-content reveal">...</div>` の直後に配置）

```html
                    <div class="about-img reveal"
                        style="height: 350px; overflow: hidden; border-radius: 30px; box-shadow: none;">
                        <!-- <iframe
                            src="https://maps.google.com/maps?q=%E5%A4%A7%E9%98%AA%E5%BA%9C%E5%A4%A7%E9%98%AA%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E6%9D%B1%E5%BF%83%E6%96%8A%E6%A5%8B1%E4%B8%81%E7%9B%AE7-30%2021%E5%BF%83%E6%96%8A%E6%A5%8B%E3%83%93%E3%83%AB&t=&z=17&ie=UTF8&iwloc=&output=embed"
                            width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"
                            referrerpolicy="no-referrer-when-downgrade"></iframe> -->

                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d104994.98122392832!2d135.48603735!3d34.6775981!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xb40640578780469%3A0x3a07b9081c214c81!2z44K544OU44Oq44OD44OI5pW05L2T44K544OI44Os44OD44OB!5e0!3m2!1sja!2sjp!4v1785925164130!5m2!1sja!2sjp"
                            width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"
                            referrerpolicy="strict-origin-when-cross-origin"></iframe>
                    </div>
```

※ 復元時は `<div class="about-row access-single">` から `access-single` クラスを外し、`css/style.css` の SP 用 `#access { padding-bottom: 0 !important; }` および `.access-cta { margin: 30px auto 40px !important; }` に戻してください。

---

## 2. メタ情報（`index.html` の `<head>` 内）の元コード

```html
    <title>スピリット整体ストレッチ | 大阪・心斎橋のリラクゼーションサロン（直伝靈氣・アロマ）</title>
    <meta name="description" content="疲れてる身体に、脳みそに一呼吸のくつろぎを。大阪市・心斎橋の「スピリット整体ストレッチ」は、直伝靈氣とアロマで心身を緩める癒しのサロンです。">

    <!-- OGP Tags -->
    <meta property="og:title" content="スピリット整体ストレッチ | 大阪・心斎橋のリラクゼーションサロン">
```

---

## 3. ABOUTセクション（`index.html` の `#about` 内）の所在地記載部分の元コード

```html
                    <p><span class="bodycare-hidden">大阪心斎橋の美容室での間借り整体や出張訪問、</span>オンラインでの遠隔ヒーリングを通じ、皆様の心身のバランスを整えています。</p>
```
