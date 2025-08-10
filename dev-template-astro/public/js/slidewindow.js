// JavaScript
let currentTypingTimeout; // タイピングエフェクトのタイマー
let swiper1; // Swiperのインスタンスを格納する変数

// Swiperの初期化
swiper1 = new Swiper(".swiper1", {
    // Swiperの設定
    centeredSlides: true,
    on: {
        init: function () {
            // 初期化後にアクティブなスライドが変更されたときの処理を追加
            this.on('slideChange', function () {
                const activeSlide = swiper1.slides[swiper1.activeIndex];
                const window1 = activeSlide.querySelector(".window1");
                if (window1) {
                    resetTypingEffect();
                    setupTypingEffect(window1);
                }
            });
        },
    },
});
// #member1 をクリックしたらタイピングエフェクトを開始
document.getElementById('member1').addEventListener('click', function () {
    const window1 = swiper1.slides[swiper1.activeIndex].querySelector(".window1");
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


// JavaScript
let currentTypingTimeout2; // タイピングエフェクトのタイマー
const swiper2 = new Swiper(".swiper2", {
    spaceBetween: 10,
    // Swiperの設定
    on: {
        slideChangeTransitionStart: function () {
            // スライドが切り替わった時の処理
            const activeSlide = swiper2.slides[swiper2.activeIndex];
            const window2 = activeSlide.querySelector(".window2");
            if (window2) {
                resetTypingEffect2();
                setupTypingEffect2(window2);
            }
        },
    },
});
// #member2 をクリックしたらタイピングエフェクトを開始
document.getElementById('member2').addEventListener('click', function () {
    const window2 = swiper2.slides[swiper2.activeIndex].querySelector(".window2");
    if (window2) {
        resetTypingEffect2();
        setupTypingEffect2(window2);
    }
});
function resetTypingEffect2() {
    // タイピングエフェクトをリセット
    if (currentTypingTimeout2) {
        clearTimeout(currentTypingTimeout2);
        const typewriters = document.querySelectorAll('div[id^="typewriter"]');
        typewriters.forEach(typewriter => {
            typewriter.innerHTML = ''; // テキストをクリア
        });
    }
}
function setupTypingEffect2(window2) {
    const text = window2.getAttribute('data-text'); // 各スライドにデータ属性でテキストを指定
    let i = 0;
    const typewriter = window2.querySelector('div[id^="typewriter"]');
    const inner = window2.querySelector('div[id^="window-inner"]');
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



// JavaScript
let currentTypingTimeout3; // タイピングエフェクトのタイマー
const swiper3 = new Swiper(".swiper3", {
    spaceBetween: 10,
    // Swiperの設定
    on: {
        slideChangeTransitionStart: function () {
            // スライドが切り替わった時の処理
            const activeSlide = swiper3.slides[swiper3.activeIndex];
            const window3 = activeSlide.querySelector(".window3");
            if (window3) {
                resetTypingEffect();
                setupTypingEffect(window3);
            }
        },
    },
});
// #member3 をクリックしたらタイピングエフェクトを開始
document.getElementById('member3').addEventListener('click', function () {
    const window3 = swiper3.slides[swiper3.activeIndex].querySelector(".window3");
    if (window3) {
        resetTypingEffect3();
        setupTypingEffect3(window3);
    }
});
function resetTypingEffect3() {
    // タイピングエフェクトをリセット
    if (currentTypingTimeout3) {
        clearTimeout(currentTypingTimeout3);
        const typewriters = document.querySelectorAll('div[id^="typewriter"]');
        typewriters.forEach(typewriter => {
            typewriter.innerHTML = ''; // テキストをクリア
        });
    }
}
function setupTypingEffect3(window3) {
    const text = window3.getAttribute('data-text'); // 各スライドにデータ属性でテキストを指定
    let i = 0;
    const typewriter = window3.querySelector('div[id^="typewriter"]');
    const inner = window3.querySelector('div[id^="window-inner"]');
    resetTypingEffect3(); // 新しいスライドのエフェクトを始める前にリセット
    currentTypingTimeout3 = setTimeout(function () {
        function type() {
            if (i < text.length) {
                typewriter.innerHTML += text.charAt(i);
                i++;
                inner.scrollTop = inner.scrollHeight; // 常に最下部を表示
                currentTypingTimeout3 = setTimeout(type, 80);
            }
        }
        type();
    }, 500);
}


// JavaScript
let currentTypingTimeout4; // タイピングエフェクトのタイマー
const swiper4 = new Swiper(".swiper4", {
    spaceBetween: 10,
    // Swiperの設定
    on: {
        slideChangeTransitionStart: function () {
            // スライドが切り替わった時の処理
            const activeSlide = swiper4.slides[swiper4.activeIndex];
            const window4 = activeSlide.querySelector(".window4");
            if (window4) {
                resetTypingEffect4();
                setupTypingEffect4(window4);
            }
        },
    },
});
// #member4 をクリックしたらタイピングエフェクトを開始
document.getElementById('member4').addEventListener('click', function () {
    const window4 = swiper4.slides[swiper4.activeIndex].querySelector(".window4");
    if (window4) {
        resetTypingEffect4();
        setupTypingEffect4(window4);
    }
});
function resetTypingEffect4() {
    // タイピングエフェクトをリセット
    if (currentTypingTimeout4) {
        clearTimeout(currentTypingTimeout4);
        const typewriters = document.querySelectorAll('div[id^="typewriter"]');
        typewriters.forEach(typewriter => {
            typewriter.innerHTML = ''; // テキストをクリア
        });
    }
}
function setupTypingEffect4(window4) {
    const text = window4.getAttribute('data-text'); // 各スライドにデータ属性でテキストを指定
    let i = 0;
    const typewriter = window4.querySelector('div[id^="typewriter"]');
    const inner = window4.querySelector('div[id^="window-inner"]');
    resetTypingEffect4(); // 新しいスライドのエフェクトを始める前にリセット
    currentTypingTimeout4 = setTimeout(function () {
        function type() {
            if (i < text.length) {
                typewriter.innerHTML += text.charAt(i);
                i++;
                inner.scrollTop = inner.scrollHeight; // 常に最下部を表示
                currentTypingTimeout4 = setTimeout(type, 80);
            }
        }
        type();
    }, 500);
}



// JavaScript
let currentTypingTimeout5; // タイピングエフェクトのタイマー
const swiper5 = new Swiper(".swiper5", {
    spaceBetween: 10,
    // Swiperの設定
    on: {
        slideChangeTransitionStart: function () {
            // スライドが切り替わった時の処理
            const activeSlide = swiper5.slides[swiper5.activeIndex];
            const window5 = activeSlide.querySelector(".window5");
            if (window5) {
                resetTypingEffect5();
                setupTypingEffect5(window5);
            }
        },
    },
});
// #member5 をクリックしたらタイピングエフェクトを開始
document.getElementById('member5').addEventListener('click', function () {
    const window5 = swiper5.slides[swiper5.activeIndex].querySelector(".window5");
    if (window5) {
        resetTypingEffect5();
        setupTypingEffect5(window5);
    }
});
function resetTypingEffect5() {
    // タイピングエフェクトをリセット
    if (currentTypingTimeout5) {
        clearTimeout(currentTypingTimeout5);
        const typewriters = document.querySelectorAll('div[id^="typewriter"]');
        typewriters.forEach(typewriter => {
            typewriter.innerHTML = ''; // テキストをクリア
        });
    }
}
function setupTypingEffect5(window5) {
    const text = window5.getAttribute('data-text'); // 各スライドにデータ属性でテキストを指定
    let i = 0;
    const typewriter = window5.querySelector('div[id^="typewriter"]');
    const inner = window5.querySelector('div[id^="window-inner"]');
    resetTypingEffect5(); // 新しいスライドのエフェクトを始める前にリセット
    currentTypingTimeout5 = setTimeout(function () {
        function type() {
            if (i < text.length) {
                typewriter.innerHTML += text.charAt(i);
                i++;
                inner.scrollTop = inner.scrollHeight; // 常に最下部を表示
                currentTypingTimeout5 = setTimeout(type, 80);
            }
        }
        type();
    }, 500);
}


// JavaScript
let currentTypingTimeout6; // タイピングエフェクトのタイマー
const swiper6 = new Swiper(".swiper6", {
    spaceBetween: 10,
    // Swiperの設定
    on: {
        slideChangeTransitionStart: function () {
            // スライドが切り替わった時の処理
            const activeSlide = swiper6.slides[swiper6.activeIndex];
            const window6 = activeSlide.querySelector(".window6");
            if (window6) {
                resetTypingEffect6();
                setupTypingEffect6(window6);
            }
        },
    },
});
// #member6 をクリックしたらタイピングエフェクトを開始
document.getElementById('member6').addEventListener('click', function () {
    const window6 = swiper6.slides[swiper6.activeIndex].querySelector(".window6");
    if (window6) {
        resetTypingEffect6();
        setupTypingEffect6(window6);
    }
});
function resetTypingEffect6() {
    // タイピングエフェクトをリセット
    if (currentTypingTimeout6) {
        clearTimeout(currentTypingTimeout6);
        const typewriters = document.querySelectorAll('div[id^="typewriter"]');
        typewriters.forEach(typewriter => {
            typewriter.innerHTML = ''; // テキストをクリア
        });
    }
}
function setupTypingEffect6(window6) {
    const text = window6.getAttribute('data-text'); // 各スライドにデータ属性でテキストを指定
    let i = 0;
    const typewriter = window6.querySelector('div[id^="typewriter"]');
    const inner = window6.querySelector('div[id^="window-inner"]');
    resetTypingEffect6(); // 新しいスライドのエフェクトを始める前にリセット
    currentTypingTimeout6 = setTimeout(function () {
        function type() {
            if (i < text.length) {
                typewriter.innerHTML += text.charAt(i);
                i++;
                inner.scrollTop = inner.scrollHeight; // 常に最下部を表示
                currentTypingTimeout6 = setTimeout(type, 80);
            }
        }
        type();
    }, 500);
}


// JavaScript
let currentTypingTimeout7; // タイピングエフェクトのタイマー
const swiper7 = new Swiper(".swiper7", {
    spaceBetween: 10,
    // Swiperの設定
    on: {
        slideChangeTransitionStart: function () {
            // スライドが切り替わった時の処理
            const activeSlide = swiper7.slides[swiper7.activeIndex];
            const window7 = activeSlide.querySelector(".window7");
            if (window7) {
                resetTypingEffect7();
                setupTypingEffect7(window7);
            }
        },
    },
});
// #member7 をクリックしたらタイピングエフェクトを開始
document.getElementById('member7').addEventListener('click', function () {
    const window7 = swiper7.slides[swiper7.activeIndex].querySelector(".window7");
    if (window7) {
        resetTypingEffect7();
        setupTypingEffect7(window7);
    }
});
function resetTypingEffect7() {
    // タイピングエフェクトをリセット
    if (currentTypingTimeout7) {
        clearTimeout(currentTypingTimeout7);
        const typewriters = document.querySelectorAll('div[id^="typewriter"]');
        typewriters.forEach(typewriter => {
            typewriter.innerHTML = ''; // テキストをクリア
        });
    }
}
function setupTypingEffect7(window7) {
    const text = window7.getAttribute('data-text'); // 各スライドにデータ属性でテキストを指定
    let i = 0;
    const typewriter = window7.querySelector('div[id^="typewriter"]');
    const inner = window7.querySelector('div[id^="window-inner"]');
    resetTypingEffect7(); // 新しいスライドのエフェクトを始める前にリセット
    currentTypingTimeout7 = setTimeout(function () {
        function type() {
            if (i < text.length) {
                typewriter.innerHTML += text.charAt(i);
                i++;
                inner.scrollTop = inner.scrollHeight; // 常に最下部を表示
                currentTypingTimeout7 = setTimeout(type, 80);
            }
        }
        type();
    }, 500);
}


// JavaScript
let currentTypingTimeout8; // タイピングエフェクトのタイマー
const swiper8 = new Swiper(".swiper8", {
    spaceBetween: 10,
    // Swiperの設定
    on: {
        slideChangeTransitionStart: function () {
            // スライドが切り替わった時の処理
            const activeSlide = swiper8.slides[swiper8.activeIndex];
            const window8 = activeSlide.querySelector(".window8");
            if (window8) {
                resetTypingEffect8();
                setupTypingEffect8(window8);
            }
        },
    },
});
// #member8 をクリックしたらタイピングエフェクトを開始
document.getElementById('member8').addEventListener('click', function () {
    const window8 = swiper8.slides[swiper8.activeIndex].querySelector(".window8");
    if (window8) {
        resetTypingEffect8();
        setupTypingEffect8(window8);
    }
});
function resetTypingEffect8() {
    // タイピングエフェクトをリセット
    if (currentTypingTimeout8) {
        clearTimeout(currentTypingTimeout8);
        const typewriters = document.querySelectorAll('div[id^="typewriter"]');
        typewriters.forEach(typewriter => {
            typewriter.innerHTML = ''; // テキストをクリア
        });
    }
}
function setupTypingEffect8(window8) {
    const text = window8.getAttribute('data-text'); // 各スライドにデータ属性でテキストを指定
    let i = 0;
    const typewriter = window8.querySelector('div[id^="typewriter"]');
    const inner = window8.querySelector('div[id^="window-inner"]');
    resetTypingEffect8(); // 新しいスライドのエフェクトを始める前にリセット
    currentTypingTimeout8 = setTimeout(function () {
        function type() {
            if (i < text.length) {
                typewriter.innerHTML += text.charAt(i);
                i++;
                inner.scrollTop = inner.scrollHeight; // 常に最下部を表示
                currentTypingTimeout8 = setTimeout(type, 80);
            }
        }
        type();
    }, 500);
}


// JavaScript
let currentTypingTimeout9; // タイピングエフェクトのタイマー
const swiper9 = new Swiper(".swiper9", {
    spaceBetween: 10,
    // Swiperの設定
    on: {
        slideChangeTransitionStart: function () {
            // スライドが切り替わった時の処理
            const activeSlide = swiper9.slides[swiper9.activeIndex];
            const window9 = activeSlide.querySelector(".window9");
            if (window9) {
                resetTypingEffect9();
                setupTypingEffect9(window9);
            }
        },
    },
});
// #member9 をクリックしたらタイピングエフェクトを開始
document.getElementById('member9').addEventListener('click', function () {
    const window9 = swiper9.slides[swiper9.activeIndex].querySelector(".window9");
    if (window9) {
        resetTypingEffect9();
        setupTypingEffect9(window9);
    }
});
function resetTypingEffect9() {
    // タイピングエフェクトをリセット
    if (currentTypingTimeout9) {
        clearTimeout(currentTypingTimeout9);
        const typewriters = document.querySelectorAll('div[id^="typewriter"]');
        typewriters.forEach(typewriter => {
            typewriter.innerHTML = ''; // テキストをクリア
        });
    }
}
function setupTypingEffect9(window9) {
    const text = window9.getAttribute('data-text'); // 各スライドにデータ属性でテキストを指定
    let i = 0;
    const typewriter = window9.querySelector('div[id^="typewriter"]');
    const inner = window9.querySelector('div[id^="window-inner"]');
    resetTypingEffect9(); // 新しいスライドのエフェクトを始める前にリセット
    currentTypingTimeout9 = setTimeout(function () {
        function type() {
            if (i < text.length) {
                typewriter.innerHTML += text.charAt(i);
                i++;
                inner.scrollTop = inner.scrollHeight; // 常に最下部を表示
                currentTypingTimeout9 = setTimeout(type, 80);
            }
        }
        type();
    }, 500);
}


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
