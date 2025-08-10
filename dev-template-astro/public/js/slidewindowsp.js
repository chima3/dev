// JavaScript
let currentTypingTimeout2; // タイピングエフェクトのタイマー
let typingStarted = false; // タイピングが開始されたかどうかのフラグ
const swiper = new Swiper(".swipersp", {
    spaceBetween: 10,
    // Swiperの設定
    on: {
        slideChangeTransitionStart: function () {
            // スライドが切り替わった時の処理
            const activeSlide = swiper.slides[swiper.activeIndex];
            const windowsp = activeSlide.querySelector(".windowsp");
            if (windowsp) {
                resetTypingEffect2();
                setupTypingEffect2(windowsp);
            }
        },
    },
});

// #talk-spがクリックされた時の処理
document.getElementById("talk-sp").addEventListener("click", function () {
    setTimeout(function () {
        const activeSlide = swiper.slides[swiper.activeIndex];
        const windowsp = activeSlide.querySelector(".windowsp");
        if (windowsp) {
            resetTypingEffect2();
            setupTypingEffect2(windowsp);
        }
    }, 300);
});

function resetTypingEffect2() {
    // タイピングエフェクトをリセット
    if (currentTypingTimeout2) {
        clearTimeout(currentTypingTimeout2);
        const typewriters = document.querySelectorAll('div[id^="typewritersp"]');
        typewriters.forEach(typewriter => {
            typewriter.innerHTML = ''; // テキストをクリア
        });
    }
}

function setupTypingEffect2(windowsp) {
    const text = windowsp.getAttribute('data-textsp'); // 各スライドにデータ属性でテキストを指定
    let i = 0;
    const typewriter = windowsp.querySelector('div[id^="typewritersp"]');
    const inner = windowsp.querySelector('div[id^="window-innersp"]');

    resetTypingEffect2(); // 新しいスライドのエフェクトを始める前にリセット

    currentTypingTimeout2 = setTimeout(function () {
        function type() {
            if (i < text.length) {
                typewriter.innerHTML += text.charAt(i);
                i++;
                inner.scrollTop = inner.scrollHeight; // 常に最下部を表示
                currentTypingTimeout2 = setTimeout(type, 80);
            }
        }

        type();
    }, 500);
}

function enableScrolling(inner) {
    inner.style.overflowY = "scroll"; // スクロール可能にする
}
