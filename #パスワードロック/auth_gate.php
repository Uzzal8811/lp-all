<?php
/**
 * 制作中LP用 汎用サーバーセッション認証ゲートキーパー
 * 
 * ■ 別のLPへの使い回し方:
 *   1. 「.htaccess」と「auth_gate.php」の2ファイルを、対象LPのフォルダ（index.htmlと同じ階層）にコピーします。
 *   2. 案件ごとに変更するのは下記の【パスワード設定】の1行だけです。
 * 
 * ■ サイト公開時の解除方法:
 *   サーバー上の「.htaccess」を削除するだけで、通常の静的LPサイトとして即座に一般公開されます。
 */

// ==============================================================================
// 【設定】案件ごとに変更するのは「この1行（パスワード）」だけです
// ==============================================================================
define('CORRECT_PASSWORD', '9X7mHSuz');
// ==============================================================================


// ディレクトリの絶対パスからユニークなセッションキーを自動生成
// （同一サーバー/ドメイン内に複数の制作中LPを配置しても互いに認証が干渉しません）
define('AUTH_SESSION_KEY', 'lp_auth_' . md5(__DIR__));

// HTTPS接続判定（Xserverやリバースプロキシ環境に対応）
$is_https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
    || (isset($_SERVER['SERVER_PORT']) && (int)$_SERVER['SERVER_PORT'] === 443)
    || (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && strtolower($_SERVER['HTTP_X_FORWARDED_PROTO']) === 'https');

// セッションCookieのセキュリティ設定
if (PHP_VERSION_ID >= 70300) {
    session_set_cookie_params([
        'lifetime' => 0, // ブラウザを閉じるまで有効
        'path'     => '/',
        'secure'   => $is_https,
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
} else {
    session_set_cookie_params(0, '/; samesite=Lax', '', $is_https, true);
}

// サーバーセッション開始
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$error_message = '';

// パスワード認証処理（POST送信時）
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input_password = isset($_POST['password']) ? trim((string)$_POST['password']) : '';

    if ($input_password === CORRECT_PASSWORD) {
        // セッション固定化攻撃対策：セッションIDを再生成
        session_regenerate_id(true);

        // サーバー側のセッションストアに認証完了フラグを記録
        $_SESSION[AUTH_SESSION_KEY] = true;

        // リクエスト元URLへリダイレクト（POST-Redirect-GET）
        $redirect_to = isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : './';
        if (strpos($redirect_to, 'auth_gate.php') !== false) {
            $redirect_to = './';
        }

        header('Location: ' . $redirect_to, true, 303);
        exit;
    } else {
        $error_message = 'パスワードが正しくありません。もう一度入力してください。';
    }
}

// サーバー側セッションの有効性を厳密に検証
$is_authenticated = isset($_SESSION[AUTH_SESSION_KEY]) && $_SESSION[AUTH_SESSION_KEY] === true;

// 未認証の場合はパスワード入力画面を表示（キャッシュ無効化ヘッダー付与）
if (!$is_authenticated) {
    header('Cache-Control: private, no-store, no-cache, must-revalidate, max-age=0');
    header('Pragma: no-cache');
    header('Expires: 0');
    render_auth_form($error_message);
    exit;
}

// ==============================================================================
// 認証済み：要求された静的ファイルをサーバーから安全に出力配信
// ==============================================================================
serve_static_file();

/**
 * 静的ファイルの安全な出力処理（ホワイトリスト方式・厳密なパス検証）
 */
function serve_static_file() {
    $base_dir = __DIR__;
    $real_base = realpath($base_dir);
    if ($real_base === false) {
        header('HTTP/1.1 500 Internal Server Error');
        exit;
    }

    // ディレクトリ区切り文字を含めた基準パスを作成（フォルダ名の部分一致トラバーサルを防止）
    $real_base_with_sep = rtrim($real_base, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR;

    // リクエストURIのパスを取得してURLデコード
    $request_uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    $decoded_path = urldecode($request_uri);

    // サブディレクトリ設置時のベースパス補正
    $script_dir = dirname($_SERVER['SCRIPT_NAME']);
    if ($script_dir === '\\' || $script_dir === '/') {
        $script_dir = '';
    }

    $rel_path = $decoded_path;
    if ($script_dir !== '' && strpos($rel_path, $script_dir) === 0) {
        $rel_path = substr($rel_path, strlen($script_dir));
    }
    $rel_path = ltrim($rel_path, '/');

    // 空またはディレクトリの場合は index.html を補完
    if ($rel_path === '' || is_dir($base_dir . '/' . $rel_path)) {
        $rel_path = rtrim($rel_path, '/') . '/index.html';
        $rel_path = ltrim($rel_path, '/');
    }

    // 1. 隠しファイル・隠しディレクトリ（.で始まるパスコンポーネント）の完全拒否
    $path_parts = explode('/', str_replace('\\', '/', $rel_path));
    foreach ($path_parts as $part) {
        if ($part !== '' && $part[0] === '.') {
            header('HTTP/1.1 403 Forbidden');
            exit;
        }
    }

    // 2. realpath による物理パス解決とファイル存在確認
    $target_file = realpath($base_dir . '/' . $rel_path);
    if ($target_file === false || !file_exists($target_file) || !is_file($target_file)) {
        header('HTTP/1.1 404 Not Found');
        echo '<!DOCTYPE html><html lang="ja"><head><meta charset="UTF-8"><title>404 Not Found</title></head><body><h1>404 Not Found</h1></body></html>';
        exit;
    }

    // 3. ディレクトリ区切りを含めた厳密なパス検証（対象LPフォルダ外へのアクセスを完全遮断）
    if (strpos($target_file, $real_base_with_sep) !== 0) {
        header('HTTP/1.1 403 Forbidden');
        exit;
    }

    // 4. LPに必要な拡張子のみを許可するホワイトリスト方式
    //    設定ファイル(.env, .ini, .conf)、バックアップ(.bak, .old, .zip, .sql)、
    //    プログラム本体(.php, .sh)などは一切配信しません
    $allowed_extensions = [
        // Webページ
        'html'  => 'text/html; charset=UTF-8',
        'htm'   => 'text/html; charset=UTF-8',
        // スタイルシート・スクリプト
        'css'   => 'text/css; charset=UTF-8',
        'js'    => 'application/javascript; charset=UTF-8',
        // 画像
        'jpg'   => 'image/jpeg',
        'jpeg'  => 'image/jpeg',
        'png'   => 'image/png',
        'gif'   => 'image/gif',
        'svg'   => 'image/svg+xml',
        'webp'  => 'image/webp',
        'ico'   => 'image/x-icon',
        // Webフォント
        'woff'  => 'font/woff',
        'woff2' => 'font/woff2',
        'ttf'   => 'font/ttf',
        'otf'   => 'font/otf',
        // メディア・文書
        'mp4'   => 'video/mp4',
        'webm'  => 'video/webm',
        'pdf'   => 'application/pdf',
    ];

    $ext = strtolower(pathinfo($target_file, PATHINFO_EXTENSION));

    // ホワイトリストに存在しない拡張子はアクセス拒否
    if (!array_key_exists($ext, $allowed_extensions)) {
        header('HTTP/1.1 403 Forbidden');
        exit;
    }

    // Content-Type を設定
    header('Content-Type: ' . $allowed_extensions[$ext]);

    // キャッシュ・条件付きGET対応（ブラウザ再読み込みの高速化・304レスポンス）
    $mtime = filemtime($target_file);
    $size  = filesize($target_file);
    $etag  = sprintf('"%x-%x"', $mtime, $size);

    header('Last-Modified: ' . gmdate('D, d M Y H:i:s', $mtime) . ' GMT');
    header('ETag: ' . $etag);

    $if_none_match = isset($_SERVER['HTTP_IF_NONE_MATCH']) ? trim($_SERVER['HTTP_IF_NONE_MATCH']) : '';
    $if_modified_since = isset($_SERVER['HTTP_IF_MODIFIED_SINCE']) ? strtotime($_SERVER['HTTP_IF_MODIFIED_SINCE']) : false;

    if (($if_none_match !== '' && $if_none_match === $etag) ||
        ($if_none_match === '' && $if_modified_since !== false && $if_modified_since >= $mtime)) {
        header('HTTP/1.1 304 Not Modified');
        exit;
    }

    header('Content-Length: ' . $size);
    readfile($target_file);
    exit;
}

/**
 * 認証入力画面HTMLのレンダリング
 */
function render_auth_form($error_message) {
?>
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex,nofollow,noarchive">
    <title>確認用ページ</title>
    <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23486581%22 stroke-width=%222%22><rect x=%223%22 y=%2211%22 width=%2218%22 height=%2211%22 rx=%222%22 ry=%222%22/><path d=%22M7 11V7a5 5 0 0 1 10 0v4%22/></svg>">
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans JP", Meiryo, sans-serif;
            background: linear-gradient(135deg, #f8f9fa 0%, #edf0f2 100%);
            color: #333333;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px 16px;
        }
        .gate-card {
            background: #ffffff;
            width: 100%;
            max-width: 440px;
            border-radius: 16px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.07);
            padding: 40px 30px;
            text-align: center;
            border: 1px solid #e3e7eb;
        }
        .gate-badge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background: #eef2f6;
            color: #486581;
            font-size: 11px;
            font-weight: 700;
            padding: 5px 14px;
            border-radius: 20px;
            margin-bottom: 18px;
            letter-spacing: 0.06em;
            border: 1px solid #d9e2ec;
        }
        .gate-title {
            font-size: 22px;
            font-weight: 700;
            color: #1f2933;
            margin-bottom: 10px;
            line-height: 1.4;
            letter-spacing: 0.02em;
        }
        .gate-desc {
            font-size: 13.5px;
            color: #627d98;
            margin-bottom: 28px;
            line-height: 1.6;
        }
        .error-alert {
            background-color: #fff5f5;
            color: #e12d39;
            border: 1px solid #fecaca;
            padding: 12px 14px;
            border-radius: 8px;
            font-size: 13px;
            margin-bottom: 20px;
            text-align: left;
            display: flex;
            align-items: center;
            gap: 10px;
            line-height: 1.4;
        }
        .error-alert svg {
            flex-shrink: 0;
        }
        .form-group {
            margin-bottom: 22px;
            text-align: left;
        }
        .form-label {
            display: block;
            font-size: 13px;
            font-weight: 600;
            color: #334e68;
            margin-bottom: 8px;
        }
        .input-wrapper {
            position: relative;
            display: flex;
            align-items: center;
        }
        .form-input {
            width: 100%;
            height: 48px;
            padding: 0 46px 0 16px;
            font-size: 16px;
            border: 1.5px solid #cbd2d9;
            border-radius: 8px;
            background-color: #f8fafc;
            color: #102a43;
            transition: all 0.2s ease;
            outline: none;
        }
        .form-input:focus {
            background-color: #ffffff;
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
        }
        .toggle-btn {
            position: absolute;
            right: 10px;
            background: none;
            border: none;
            cursor: pointer;
            padding: 6px;
            color: #829ab1;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 4px;
        }
        .toggle-btn:hover {
            color: #102a43;
        }
        .submit-btn {
            width: 100%;
            height: 48px;
            background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
            color: #ffffff;
            font-size: 15px;
            font-weight: 600;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
            transition: all 0.2s ease;
            letter-spacing: 0.04em;
        }
        .submit-btn:hover {
            background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
            box-shadow: 0 6px 16px rgba(37, 99, 235, 0.35);
            transform: translateY(-1px);
        }
        .submit-btn:active {
            transform: translateY(1px);
            box-shadow: 0 2px 6px rgba(37, 99, 235, 0.2);
        }
        .gate-footer {
            margin-top: 24px;
            font-size: 12px;
            color: #829ab1;
            line-height: 1.6;
        }
    </style>
</head>
<body>
    <div class="gate-card">
        <span class="gate-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            PREVIEW ACCESS
        </span>
        <h1 class="gate-title">確認用ページ</h1>
        <p class="gate-desc">現在制作中のプレビュー画面です。<br>閲覧するにはパスワードを入力してください。</p>

        <?php if (!empty($error_message)): ?>
            <div class="error-alert" role="alert">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <span><?php echo htmlspecialchars($error_message, ENT_QUOTES, 'UTF-8'); ?></span>
            </div>
        <?php endif; ?>

        <form method="POST" action="">
            <div class="form-group">
                <label for="password" class="form-label">パスワード</label>
                <div class="input-wrapper">
                    <input type="password" name="password" id="password" class="form-input" required autofocus placeholder="パスワードを入力" autocomplete="current-password">
                    <button type="button" class="toggle-btn" id="togglePassword" aria-label="パスワードの表示切替" title="パスワードを表示/非表示">
                        <svg id="eyeIcon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                    </button>
                </div>
            </div>
            <button type="submit" class="submit-btn">認証してサイトを表示</button>
        </form>

        <p class="gate-footer">
            ※ユーザー名の入力は不要です。<br>
            ※関係者専用の確認画面です。外部への共有はお控えください。
        </p>
    </div>

    <script>
        const togglePassword = document.getElementById('togglePassword');
        const passwordInput = document.getElementById('password');
        const eyeIcon = document.getElementById('eyeIcon');

        if (togglePassword && passwordInput) {
            togglePassword.addEventListener('click', function () {
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                if (type === 'text') {
                    eyeIcon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
                } else {
                    eyeIcon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
                }
            });
        }
    </script>
</body>
</html>
<?php
}
