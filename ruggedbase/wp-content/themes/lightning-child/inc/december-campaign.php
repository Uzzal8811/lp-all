<?php
/**
 * RUGGED BASE 12月限定メニュー・クリスマス限定メニュー・Instagram導線
 *
 * 期間限定キャンペーンの表示・非表示は以下の定数を false に変更するだけで
 * 簡単に切り替えられます（WordPress本体のデータや既存レイアウトに影響しません）。
 *
 * @package lightning-child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * -------------------------------------------------------------------------
 * キャンペーン表示切り替えフラグ
 * 終了後は該当の true を false に変更してください。
 * -------------------------------------------------------------------------
 */
if ( ! defined( 'RB_SHOW_DECEMBER_BURGER' ) ) {
	define( 'RB_SHOW_DECEMBER_BURGER', true ); // 12月限定：スモークベーコンバーガー
}
if ( ! defined( 'RB_SHOW_CHRISTMAS_MENU' ) ) {
	define( 'RB_SHOW_CHRISTMAS_MENU', true ); // クリスマス限定：CHRISTMAS PARTY PLATTER
}
if ( ! defined( 'RB_SHOW_HEADER_INSTAGRAM' ) ) {
	define( 'RB_SHOW_HEADER_INSTAGRAM', true ); // ヘッダーInstagramリンク
}
if ( ! defined( 'RB_SHOW_FOOTER_INSTAGRAM' ) ) {
	define( 'RB_SHOW_FOOTER_INSTAGRAM', true ); // フッター上Instagram案内バー
}
if ( ! defined( 'RB_INSTAGRAM_URL' ) ) {
	define( 'RB_INSTAGRAM_URL', 'https://www.instagram.com/rugged_base' );
}

/**
 * 12月修正用の専用CSSを読み込み
 */
function rb_enqueue_december_assets() {
	$css_rel  = '/assets/css/ruggedbase-december.css';
	$css_path = get_stylesheet_directory() . $css_rel;
	if ( file_exists( $css_path ) ) {
		wp_enqueue_style(
			'ruggedbase-december',
			get_stylesheet_directory_uri() . $css_rel,
			array( 'lightning-design-style' ),
			(string) filemtime( $css_path )
		);
	}
}
add_action( 'wp_enqueue_scripts', 'rb_enqueue_december_assets', 20 );

/**
 * 画像URLを自動解決するヘルパー
 *
 * 1. ショートコードの img 属性で明示指定されていればそれを使用
 * 2. 子テーマ assets/images/{filename} にファイルがあればそれを使用
 * 3. wp-content/uploads/2026/12/ または 2025/12/ にファイルがあればそれを使用
 *
 * @param string $custom_url ショートコード指定URL.
 * @param string $filename   デフォルトファイル名.
 * @return string
 */
function rb_resolve_campaign_image_url( $custom_url, $filename ) {
	$custom_url = trim( (string) $custom_url );
	if ( '' !== $custom_url ) {
		return esc_url( $custom_url );
	}

	$child_img_path = get_stylesheet_directory() . '/assets/images/' . $filename;
	if ( file_exists( $child_img_path ) ) {
		return esc_url( get_stylesheet_directory_uri() . '/assets/images/' . $filename );
	}

	$upload_dir = wp_upload_dir();
	if ( ! empty( $upload_dir['basedir'] ) && ! empty( $upload_dir['baseurl'] ) ) {
		$candidate_subdirs = array(
			'/2026/12/',
			'/2025/12/',
			'/' . gmdate( 'Y/m' ) . '/',
			'/',
		);
		foreach ( $candidate_subdirs as $subdir ) {
			if ( file_exists( $upload_dir['basedir'] . $subdir . $filename ) ) {
				return esc_url( $upload_dir['baseurl'] . $subdir . $filename );
			}
		}
	}

	return '';
}

/**
 * Instagram SVGアイコン（外部依存なし）
 *
 * @return string
 */
function rb_get_instagram_icon_svg() {
	return '<svg class="rb-ig-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>';
}

/**
 * ショートコード: [rb_smoke_bacon_burger img="画像URL"]
 * 12月限定「スモークベーコンバーガー」カードを表示します。
 *
 * @param array $atts ショートコード属性.
 * @return string
 */
function rb_shortcode_smoke_bacon_burger( $atts ) {
	if ( ! RB_SHOW_DECEMBER_BURGER ) {
		return '';
	}

	$atts = shortcode_atts(
		array(
			'img'         => '',
			'crop_bottom' => 'true',
		),
		$atts,
		'rb_smoke_bacon_burger'
	);

	$img_url     = rb_resolve_campaign_image_url( $atts['img'], 'line_643469789469081754.webp' );
	$crop_bottom = filter_var( $atts['crop_bottom'], FILTER_VALIDATE_BOOLEAN );
	$media_class = $crop_bottom ? 'rb-burger-media rb-burger-media--crop-bottom' : 'rb-burger-media';

	ob_start();
	?>
	<article class="rb-limited-burger-card" aria-label="12月限定 スモークベーコンバーガー">
		<div class="rb-limited-burger-card__inner">
			<div class="<?php echo esc_attr( $media_class ); ?>">
				<span class="rb-limited-badge">12月限定</span>
				<?php if ( '' !== $img_url ) : ?>
					<img
						src="<?php echo esc_url( $img_url ); ?>"
						alt="12月限定 スモークベーコンバーガー（SMOKE BACON BURGER）"
						loading="lazy"
						decoding="async"
					/>
				<?php else : ?>
					<div class="rb-media-placeholder" role="img" aria-label="スモークベーコンバーガー画像（アップロード待ち）">
						<span>画像ファイル（line_643469789469081754.webp）をメディアライブラリへアップロードしてください</span>
					</div>
				<?php endif; ?>
			</div>

			<div class="rb-limited-burger-card__body">
				<p class="rb-burger-en">SMOKE BACON BURGER</p>
				<h3 class="rb-burger-ja">スモークベーコンバーガー</h3>

				<dl class="rb-burger-prices">
					<div class="rb-burger-price-row">
						<dt>SINGLE</dt>
						<dd>1,500円</dd>
					</div>
					<div class="rb-burger-price-row">
						<dt>DOUBLE</dt>
						<dd>1,900円</dd>
					</div>
				</dl>

				<p class="rb-burger-desc">
					数種類のスパイスとハーブで漬け込み、5時間かけてじっくり火入れした自家製の厚切りスモークベーコンを使用。仕込みに5日間かけた12月限定バーガーです。
				</p>
			</div>
		</div>
	</article>
	<?php
	return (string) ob_get_clean();
}
add_shortcode( 'rb_smoke_bacon_burger', 'rb_shortcode_smoke_bacon_burger' );

/**
 * ショートコード: [rb_christmas_platter img="画像URL"]
 * クリスマス限定「CHRISTMAS PARTY PLATTER」告知セクションを表示します。
 *
 * @param array $atts ショートコード属性.
 * @return string
 */
function rb_shortcode_christmas_platter( $atts ) {
	if ( ! RB_SHOW_CHRISTMAS_MENU ) {
		return '';
	}

	$atts = shortcode_atts(
		array(
			'img' => '',
		),
		$atts,
		'rb_christmas_platter'
	);

	$img_url = rb_resolve_campaign_image_url( $atts['img'], 'line_643469789049651749.webp' );

	ob_start();
	?>
	<section class="rb-christmas-section" id="christmas-party-platter" aria-labelledby="rb-xmas-heading">
		<div class="rb-christmas-card">
			<div class="rb-christmas-header">
				<span class="rb-christmas-tag">完全事前予約制</span>
				<h2 class="rb-christmas-title" id="rb-xmas-heading">CHRISTMAS PARTY PLATTER</h2>
				<p class="rb-christmas-subtitle">クリスマス限定メニューのご予約受付中</p>
			</div>

			<div class="rb-christmas-grid">
				<div class="rb-christmas-visual">
					<?php if ( '' !== $img_url ) : ?>
						<img
							src="<?php echo esc_url( $img_url ); ?>"
							alt="CHRISTMAS PARTY PLATTER クリスマスオードブル・チリビーンズトルティーヤ"
							loading="lazy"
							decoding="async"
						/>
					<?php else : ?>
						<div class="rb-media-placeholder" role="img" aria-label="クリスマス限定メニュー画像（アップロード待ち）">
							<span>画像ファイル（line_643469789049651749.webp）をメディアライブラリへアップロードしてください</span>
						</div>
					<?php endif; ?>
				</div>

				<div class="rb-christmas-details">
					<div class="rb-christmas-date-box">
						<p class="rb-christmas-date-label">受取日</p>
						<p class="rb-christmas-date-value">12月23日・24日・25日</p>
						<p class="rb-christmas-date-note">※お渡し時間指定可</p>
					</div>

					<ul class="rb-christmas-menu-list">
						<li class="rb-christmas-menu-item">
							<span class="rb-christmas-item-name">クリスマスオードブル（2〜3人前）</span>
							<span class="rb-christmas-item-price">3,000円</span>
						</li>
						<li class="rb-christmas-menu-item">
							<span class="rb-christmas-item-name">チリビーンズトルティーヤ</span>
							<span class="rb-christmas-item-price">800円</span>
						</li>
					</ul>

					<div class="rb-christmas-perk">
						<span class="rb-christmas-perk-label">オードブルご注文特典</span>
						<p class="rb-christmas-perk-text">通常バーガーのテイクアウト全品 <strong>100円引き</strong></p>
					</div>

					<p class="rb-christmas-reserve-note">
						ご予約は店舗またはInstagram DMにて受付中
					</p>

					<div class="rb-christmas-cta">
						<a
							class="rb-ig-btn rb-ig-btn--primary"
							href="<?php echo esc_url( RB_INSTAGRAM_URL ); ?>"
							target="_blank"
							rel="noopener noreferrer"
						>
							<?php echo rb_get_instagram_icon_svg(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
							<span>Instagram DMでご予約</span>
						</a>
					</div>
				</div>
			</div>
		</div>
	</section>
	<?php
	return (string) ob_get_clean();
}
add_shortcode( 'rb_christmas_platter', 'rb_shortcode_christmas_platter' );

/**
 * ショートコード: [rb_instagram_button label="公式Instagramはこちら"]
 * 任意の位置に公式Instagramリンクボタンを配置できます。
 *
 * @param array $atts ショートコード属性.
 * @return string
 */
function rb_shortcode_instagram_button( $atts ) {
	$atts = shortcode_atts(
		array(
			'label' => '公式Instagramを見る',
		),
		$atts,
		'rb_instagram_button'
	);

	ob_start();
	?>
	<div class="rb-ig-btn-wrap">
		<a
			class="rb-ig-btn"
			href="<?php echo esc_url( RB_INSTAGRAM_URL ); ?>"
			target="_blank"
			rel="noopener noreferrer"
		>
			<?php echo rb_get_instagram_icon_svg(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
			<span><?php echo esc_html( $atts['label'] ); ?></span>
		</a>
	</div>
	<?php
	return (string) ob_get_clean();
}
add_shortcode( 'rb_instagram_button', 'rb_shortcode_instagram_button' );

/**
 * ヘッダーに公式Instagramリンクを追加（既存のナビゲーションやリンクを壊さずに追加）
 */
function rb_render_header_instagram_link() {
	if ( ! RB_SHOW_HEADER_INSTAGRAM ) {
		return;
	}
	?>
	<div class="rb-header-ig">
		<a
			class="rb-header-ig__link"
			href="<?php echo esc_url( RB_INSTAGRAM_URL ); ?>"
			target="_blank"
			rel="noopener noreferrer"
			aria-label="RUGGED BASE 公式Instagram"
		>
			<?php echo rb_get_instagram_icon_svg(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
			<span class="rb-header-ig__text">Instagram</span>
		</a>
	</div>
	<?php
}
add_action( 'lightning_site_header_append', 'rb_render_header_instagram_link' );

/**
 * フッター直前に公式Instagram導線バーを追加
 * （既存style.cssで .site-footer が display:none のため、lightning_site_footer_before に出力）
 */
function rb_render_footer_instagram_bar() {
	if ( ! RB_SHOW_FOOTER_INSTAGRAM ) {
		return;
	}
	?>
	<div class="rb-footer-ig-bar" aria-label="RUGGED BASE 公式Instagramのご案内">
		<div class="rb-footer-ig-bar__inner">
			<p class="rb-footer-ig-bar__lead">最新情報・限定メニュー・ご予約は公式Instagramで発信中！</p>
			<a
				class="rb-ig-btn rb-ig-btn--outline"
				href="<?php echo esc_url( RB_INSTAGRAM_URL ); ?>"
				target="_blank"
				rel="noopener noreferrer"
			>
				<?php echo rb_get_instagram_icon_svg(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				<span>@rugged_base をフォロー</span>
			</a>
		</div>
	</div>
	<?php
}
add_action( 'lightning_site_footer_before', 'rb_render_footer_instagram_bar' );
