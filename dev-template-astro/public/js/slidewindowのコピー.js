// JavaScript
let currentTypingTimeout; // タイピングエフェクトのタイマー
const swiper = new Swiper(".swiper", {
    spaceBetween: 10,
    // Swiperの設定
    on: {
        slideChangeTransitionStart: function () {
            // スライドが切り替わった時の処理
            const activeSlide = swiper.slides[swiper.activeIndex];
            const window1 = activeSlide.querySelector(".window1");
            if (window1) {
                resetTypingEffect();
                setupTypingEffect(window1);
            }
        },
    },
});

// #member1 をクリックしたらタイピングエフェクトを開始
document.getElementById('member1').addEventListener('click', function () {
    const window1 = swiper.slides[swiper.activeIndex].querySelector(".window1");
    if (window1) {
        resetTypingEffect();
        setupTypingEffect(window1);
    }
});

function resetTypingEffect() {
    // タイピングエフェクトをリセット
    if (currentTypingTimeout) {
        clearTimeout(currentTypingTimeout);
        const typewriters = document.querySelectorAll('div[id^="typewriter"]');
        typewriters.forEach(typewriter => {
            typewriter.innerHTML = ''; // テキストをクリア
        });
    }
}

function setupTypingEffect(window1) {
    const text = window1.getAttribute('data-text'); // 各スライドにデータ属性でテキストを指定
    let i = 0;
    const typewriter = window1.querySelector('div[id^="typewriter"]');
    const inner = window1.querySelector('div[id^="window-inner"]');

    resetTypingEffect(); // 新しいスライドのエフェクトを始める前にリセット

    currentTypingTimeout = setTimeout(function () {
        function type() {
            if (i < text.length) {
                typewriter.innerHTML += text.charAt(i);
                i++;
                inner.scrollTop = inner.scrollHeight; // 常に最下部を表示
                currentTypingTimeout = setTimeout(type, 80);
            }
        }

        type();
    }, 500);
}

function enableScrolling(inner) {
    inner.style.overflowY = "scroll"; // スクロール可能にする
}
