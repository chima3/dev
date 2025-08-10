// JavaScript
let currentTypingTimeout10; // タイピングエフェクトのタイマー
const swiper10 = new Swiper(".swiper10", {
    spaceBetween: 10,
    // Swiperの設定
    on: {
        slideChangeTransitionStart: function () {
            // スライドが切り替わった時の処理
            const activeSlide = swiper10.slides[swiper10.activeIndex];
            const window10 = activeSlide.querySelector(".window10");
            if (window10) {
                resetTypingEffect10();
                setupTypingEffect10(window10);
            }
        },
    },
});
// #member10 をクリックしたらタイピングエフェクトを開始
document.getElementById('member10').addEventListener('click', function () {
    const window10 = swiper10.slides[swiper10.activeIndex].querySelector(".window10");
    if (window10) {
        resetTypingEffect10();
        setupTypingEffect10(window10);
    }
});
function resetTypingEffect10() {
    // タイピングエフェクトをリセット
    if (currentTypingTimeout10) {
        clearTimeout(currentTypingTimeout10);
        const typewriters = document.querySelectorAll('div[id^="typewriter"]');
        typewriters.forEach(typewriter => {
            typewriter.innerHTML = ''; // テキストをクリア
        });
    }
}
function setupTypingEffect10(window10) {
    const text = window10.getAttribute('data-text'); // 各スライドにデータ属性でテキストを指定
    let i = 0;
    const typewriter = window10.querySelector('div[id^="typewriter"]');
    const inner = window10.querySelector('div[id^="window-inner"]');
    resetTypingEffect10(); // 新しいスライドのエフェクトを始める前にリセット
    currentTypingTimeout10 = setTimeout(function () {
        function type() {
            if (i < text.length) {
                typewriter.innerHTML += text.charAt(i);
                i++;
                inner.scrollTop = inner.scrollHeight; // 常に最下部を表示
                currentTypingTimeout10 = setTimeout(type, 80);
            }
        }
        type();
    }, 500);
}