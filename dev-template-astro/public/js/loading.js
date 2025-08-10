window.addEventListener("load", () => {
    var progressBar = document.getElementById("myBar");
    var progressContainer = document.querySelector(".progress-container");
    var width = 1;
    var interval = setInterval(function () {
        if (width >= 100) {
            clearInterval(interval);
            progressContainer.style.display = "block";

            setTimeout(() => {
                $("svg").addClass("active");
                setTimeout(() => {
                    document.querySelector(".blink-text").style.display = "flex";
                    document.querySelector(".loading-bottom").classList.add("fade-in");
                }, 2000);
            }, 500);
        } else {
            width++;
            progressBar.style.width = width + "%";
        }
    }, 10);
});

document.querySelector('.sound-select__on').addEventListener('click', () => {
    document.querySelector(".audio-wrap").classList.add("play");
    document.querySelector(".loading-bottom").classList.remove("fade-in");
    document.querySelector(".loading-bottom").classList.add("fade-out");
    $('.audio__button-img').attr('src', './images/sound-on.svg');

    setTimeout(() => {
        document.querySelector(".gt-logo__svg").classList.add("hidden");
        document.querySelector(".gt-logo__img01").classList.add("show");

        setTimeout(() => {
            audio.muted = false;
            audio.play();
            document.querySelector(".gt-logo__img01").classList.remove("show");
            document.querySelector(".gt-logo__img01").classList.add("hidden");
            document.querySelector(".gt-logo__img02").classList.add("show");
            setTimeout(() => {
                document.querySelector(".gt-logo-wrapper").classList.add("fade-out");
                setTimeout(() => {
                    document.querySelector(".gt-logo-wrapper").classList.add("hidden");
                }, 1000);
            }, 1200);
        }, 1200);
    }, 1200);
});

document.querySelector('.sound-select__off').addEventListener('click', () => {
    document.querySelector(".loading-bottom").classList.remove("fade-in");
    document.querySelector(".loading-bottom").classList.add("fade-out");
    $('.audio__button-img').attr('src', './images/sound-off.svg');

    setTimeout(() => {
        document.querySelector(".gt-logo__svg").classList.add("hidden");
        document.querySelector(".gt-logo__img01").classList.add("show");
        setTimeout(() => {
            document.querySelector(".gt-logo__img01").classList.remove("show");
            document.querySelector(".gt-logo__img01").classList.add("hidden");
            document.querySelector(".gt-logo__img02").classList.add("show");
            setTimeout(() => {
                document.querySelector(".gt-logo-wrapper").classList.add("fade-out");

                setTimeout(() => {
                    document.querySelector(".gt-logo-wrapper").classList.add("hidden");
                }, 1000);
            }, 1200);
        }, 1200);
    }, 1000);
});





//以下追加js matsushita
// #loading-n要素を取得
 var loadingN = document.getElementById('loading-n');

 // #loading-nがクリックされたときの処理を追加
 loadingN.addEventListener('click', function() {
   // #loading-yの要素を取得
   var loadingY = document.getElementById('loading-y');

   // #loading-yのクラスに.off-buttonが含まれていなければ追加する
   if (!loadingY.classList.contains('off-button')) {
     loadingY.classList.add('off-button');
   }
 });

 // #loading-y img要素を取得
 var loadingYImg = document.querySelector('#loading-y img');

 // #loading-y imgがクリックされたときの処理を追加
 loadingYImg.addEventListener('click', removeOffButton);

 // .off-buttonを削除する関数
 function removeOffButton() {
   // #loading-yの要素を取得
   var loadingY = document.getElementById('loading-y');

   // #loading-yのクラスから.off-buttonを削除
   loadingY.classList.remove('off-button');
 }
