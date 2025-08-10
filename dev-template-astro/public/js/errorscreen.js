document.addEventListener('DOMContentLoaded', function() {

  // .strategy2 をクリックしたときの処理を全ての .strategy2 に追加
  document.querySelectorAll('.strategy1').forEach(function(strategy2Element) {
    strategy2Element.addEventListener('click', function() {
      // #errorscreen の .d-none を削除
      document.getElementById('errorscreen1').classList.remove('d-none');
    });
  });

    // .strategy2 をクリックしたときの処理を全ての .strategy2 に追加
    document.querySelectorAll('.strategy2').forEach(function(strategy2Element) {
      strategy2Element.addEventListener('click', function() {
        // #errorscreen の .d-none を削除
        document.getElementById('errorscreen2').classList.remove('d-none');
      });
    });

     document.querySelectorAll('.strategy3').forEach(function(strategy3Element) {
       strategy3Element.addEventListener('click', function() {
         // #errorscreen の .d-none を削除
         document.getElementById('errorscreen3').classList.remove('d-none');
       });
     });



// .querySelectorAll()を使用して全ての .errorscreen__text--ok を取得
var okButtons = document.querySelectorAll('.errorscreen__text--ok');
// 全ての .errorscreen__text--ok に対してイベントリスナーを追加
okButtons.forEach(function(button) {
  button.addEventListener('click', function() {
    // #errorscreen2 に .d-none を追加
    document.getElementById('errorscreen1').classList.add('d-none');
    document.getElementById('errorscreen2').classList.add('d-none');
    document.getElementById('errorscreen3').classList.add('d-none');
  });
});

  });