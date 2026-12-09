document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       FV Swiper (Crossfade)
       ========================================================================== */
    const fvSwiper = new Swiper('.fv-swiper', {
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        loop: true,
        speed: 2000, // ゆっくり切り替え
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        allowTouchMove: false, // スワイプ禁止（自動再生のみにする場合。要件により変更可）
    });

    // 要件「スワイプで切り替えができるように」に対応するため allowTouchMoveはtrue（デフォルト）が良いが、
    // effect: fadeの場合はスワイプ感が弱いので、スライド切り替え機能を有効化
    fvSwiper.allowTouchMove = true;





    /* ==========================================================================
       Hamburger Menu
       ========================================================================== */
    const menuBtn = document.getElementById('menu-btn');
    const spMenu = document.getElementById('sp-menu');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const menuLinks = document.querySelectorAll('.menu-link');

    function toggleMenu() {
        menuBtn.classList.toggle('active');
        spMenu.classList.toggle('active');

        if (spMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden'; // 背景スクロール固定
        } else {
            document.body.style.overflow = '';
        }
    }

    menuBtn.addEventListener('click', toggleMenu);
    closeMenuBtn.addEventListener('click', toggleMenu);

    // リンククリックでメニューを閉じる
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (spMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });


    /* ==========================================================================
       Image Modal
       ========================================================================== */
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');

    // グローバル関数として定義（HTMLのonclick属性から呼ぶため）
    window.openModal = function (src) {
        modalImg.src = src;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeModal = function () {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    // モーダル背景クリックで閉じる
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });


    /* ==========================================================================
       Scroll Events (Header & Top Button & Fade In)
       ========================================================================== */
    const header = document.getElementById('header');
    const scrollTopBtn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;

        // Header Background & Scroll Top Button
        if (scrollY > windowHeight * 0.5) {
            header.classList.add('shadow-md');
            scrollTopBtn.classList.add('visible');
        } else {
            header.classList.remove('shadow-md');
            scrollTopBtn.classList.remove('visible');
        }
    });

    // Smooth Scroll to Top
    scrollTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* ==========================================================================
       Right Click Disable
       ========================================================================== */
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

});
