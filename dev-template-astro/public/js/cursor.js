$(function(){
  
  //カーソル要素の指定
  var cursor=$("#cursor");
  
  //mousemoveイベントでカーソル要素を移動させる
  $(document).on("mousemove",function(e){
               //カーソルの座標位置を取得
    var x=e.clientX;
    var y=e.clientY;
    //カーソル要素のcssを書き換える用
    cursor.css({
      "opacity":"1",
      "top":y+"px",
      "left":x+"px"
    });
  });
});

$(function() {
    $('.hov-pointer').hover(
      function() {
        // ホバー時の処理
        $('.cursor__img').attr('src', './images/cursor-pointer.svg');
        $('.cursor__img').addClass('cursor__img--pointer');
        $('.cursor').addClass('cursor-pointer');
      },
      function() {
        // ホバー解除時の処理
        $('.cursor__img').attr('src', './images/cursor.svg');
        $('.cursor__img').removeClass('cursor__img--pointer');
        $('.cursor').removeClass('cursor-pointer');
      }
    );
  });

  $(function() {
    $('.hov-return').hover(
      function() {
        // ホバー時の処理
        $('.cursor__img').attr('src', './images/cursor-return.svg');
        $('.cursor__img').addClass('cursor__img--pointer');
        $('.cursor').addClass('cursor-return');
      },
      function() {
        // ホバー解除時の処理
        $('.cursor__img').attr('src', './images/cursor.svg');
        $('.cursor__img').removeClass('cursor__img--return');
        $('.cursor').removeClass('cursor-return');
      }
    );
  });

  $(function() {
    $('.hov-x').hover(
      function() {
        // ホバー時の処理
        $('.cursor__img').attr('src', './images/cursor-x.svg');
        $('.cursor__img').addClass('cursor__img--x');
        $('.cursor').addClass('cursor-x');
      },
      function() {
        // ホバー解除時の処理
        $('.cursor__img').attr('src', './images/cursor.svg');
        $('.cursor__img').removeClass('cursor__img--x');
        $('.cursor').removeClass('cursor-x');
      }
    );
  });


//以下追加js matsushita
