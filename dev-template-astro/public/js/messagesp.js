document.getElementById('talk-sp').addEventListener('click', function () {
    // .section6のクラスをトグルする
    const section6 = document.querySelector('.section6');
    section6.classList.toggle('open');

    // 0.5秒後に .section6 .swipersp に .open2 を付与する
    setTimeout(function () {
        const section6Swiper = section6.querySelector('.swipersp');
        section6Swiper.classList.add('open2');
    }, 500);
});


document.getElementById("closebtn").addEventListener("click", function () {
    const section6 = document.querySelector(".section6");
    const section6Swiper = section6.querySelector('.swipersp');
    section6.classList.remove("open");
    section6Swiper.classList.remove('open2');
});