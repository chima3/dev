// audio 音量初期値の設定
const mediasVol_def = function () {
    const audios = document.getElementsByTagName('audio');
    const len1 = audios.length;
  
    for (let n = 0; n < len1; n++) {
      audios[n].volume = 0.3;
    }
  }
  
  window.addEventListener('DOMContentLoaded', function () {
    mediasVol_def();
  }, false);

    //BGM
    $(document).ready(function () {
        var audioBtn = $('.audio__button'),
            audioWrap = $('.audio-wrap'),
            audio = document.getElementById('audio');

    // SE
    $('.se-yes').on('click', function () {
        if (audioWrap.hasClass('play')) {
            var clickYesSound = new Audio("./audio/click-yes-sound.mp3");
            clickYesSound.volume = 0.1;
            clickYesSound.play();
        }
    });

    $('.se-miss').on('click', function () {
        if (audioWrap.hasClass('play')) {
            var clickMissSound = new Audio("./audio/click-miss-sound.mp3");
            clickMissSound.volume = 0.1;
            clickMissSound.play();
        }
    });

    $('.se-talk').on('click', function () {
        if (audioWrap.hasClass('play')) {
            var clickMissSound = new Audio("./audio/sound-talk_full.mp3");
            clickMissSound.volume = 0.3;
            clickMissSound.play();
        }
     });

    $('.se-select').on('click', function () {
        if (audioWrap.hasClass('play')) {
            var clickMissSound = new Audio("./audio/click-select-sound.mp3");
            clickMissSound.volume = 0.1;
            clickMissSound.play();
        }
    });

    $('.se-error').on('click', function () {
        if (audioWrap.hasClass('play')) {
            var clickMissSound = new Audio("./audio/select-error.mp3");
            clickMissSound.volume = 0.1;
            clickMissSound.play();
        }
    });

    var audioFiles = [
        './audio/se01.mp3',
        './audio/se02.mp3',
        './audio/se03.mp3',
        './audio/se04.mp3',
        './audio/se05.mp3',
        // 必要な音声ファイルを追加
    ];
    
    var currentIndex = 0;
    var currentAudio;
    
    $('.se-melo').on({
        mouseenter: function () {
            if (audioWrap.hasClass('play')) {
                playNextAudio();
            }
        },
        click: function () {
            if (audioWrap.hasClass('play')) {
                playNextAudio();
            }
        }
    });
    
    function playNextAudio() {
        if (currentAudio) {
            // 前の音声が再生中なら停止
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }
    
        currentAudio = new Audio(audioFiles[currentIndex]);
        currentAudio.play();
        currentAudio.volume = 0.1;
    
        // 次の音声のためにインデックスを更新
        currentIndex = (currentIndex + 1) % audioFiles.length;
    }

    // オーディオボタンがクリックされたときの処理
    audioWrap.on('click', function () {
        if (audioWrap.hasClass('play')) {
            audio.pause();
            audioWrap.removeClass('play');
            $('.audio__button-img').attr('src', './images/sound-off.svg');
        } else {
            audio.play();
            audio.muted = false;
            audioWrap.addClass('play');
            $('.audio__button-img').attr('src', './images/sound-on.svg');
        }
    });
});

document.addEventListener('visibilitychange', function () {
    var audioWrap = $('.audio-wrap');
    
    if (document.visibilityState === 'hidden' && audioWrap.hasClass('play')) {
        // ページが非表示になり、かつaudioWrapがplayクラスを持っている場合の処理
        audio.pause();
    } else if (document.visibilityState !== 'hidden' && audioWrap.hasClass('play')) {
        // ページが再表示され、かつaudioWrapがplayクラスを持っている場合の処理
        audio.play();
    }
});