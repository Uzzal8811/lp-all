// Google Tag (gtag.js)
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-TDLXB6D7WG');

// Tailwind CSS Configuration
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: '#0f172a', /* Deep Slate Navy */
                accent: '#c5a059',  /* Elegant Gold */
                soft: '#f8fafc',    /* Refined Light Gray */
                cream: '#fdfcfb',   /* Subtle Warm White */
                'cyan-vibrant': '#00d2ff',
                'orange-vibrant': '#ff9800',
            },
            fontFamily: {
                sans: ['"Noto Sans JP"', 'sans-serif'],
                serif: ['"Noto Serif JP"', 'serif'],
            },
            letterSpacing: {
                widest: '0.05em',
                ultra: '0.25em',
            },
            lineHeight: {
                relaxed: '1.8',
                tight: '1.1',
            }
        }
    }
};
