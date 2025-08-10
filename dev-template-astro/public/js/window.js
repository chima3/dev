var bElement = document.getElementById('strategy');
    document.addEventListener('click', function(event) {
      // クリックされた要素が'id'が'windowtext1'である場合
      if (event.target.id === 'windowtext1') {
        bElement.style.transform = 'scale(1)';
        document.getElementById('strategy').classList.add('open');
      } else {
        // クリックされた要素が#strategyまたはその子孫要素である場合
        if (bElement.contains(event.target)) {
          bElement.style.transform = 'scale(1)';
          document.getElementById('strategy').classList.add('open');
        } else {
          // それ以外の場合
          bElement.style.transform = 'scale(0)';
          document.getElementById('strategy').classList.remove('open');
        }
      }
});

var bElementsp = document.getElementById('strategy-sp');
    document.addEventListener('click', function(event) {
      // クリックされた要素が'id'が'windowtext1'である場合
      if (event.target.id === 'windowtext-sp') {
        bElementsp.style.transform = 'scale(1)';
      } else {
        // クリックされた要素が#strategyまたはその子孫要素である場合
        if (bElementsp.contains(event.target)) {
          bElementsp.style.transform = 'scale(1)';
        } else {
          // それ以外の場合
          bElementsp.style.transform = 'scale(0)';
        }
      }
});


var cElement = document.getElementById('member');
    document.addEventListener('click', function(event) {
      // クリックされた要素が'id'が'talk'である場合
      if (event.target.id === 'talk') {
        cElement.style.transform = 'scale(1)';
      } else {
          cElement.style.transform = 'scale(0)';
      }
});



document.getElementById('windowtext1').addEventListener('click', function() {
    // クラスが'triangle1'の要素から'opa0'を削除
    document.querySelector('.triangle1').classList.remove('opa0');
    // クラスが'triangle2'の要素に'opa0'を追加
    document.querySelector('.triangle2').classList.add('opa0');
});

document.getElementById('talk').addEventListener('click', function() {
    // クラスが'triangle1'の要素に'opa0'を追加
    document.querySelector('.triangle1').classList.add('opa0');
    // クラスが'triangle2'の要素から'opa0'を削除
    document.querySelector('.triangle2').classList.remove('opa0');
});


//member
document.querySelectorAll('.memberwindow__list--options').forEach(function(liElement) {
    liElement.addEventListener('click', function() {
      // クリックされた li 要素内の span 要素の .opa0 を削除
      liElement.querySelector('span').classList.remove('opa0');
      
      // その他の兄弟要素に .opa0 を追加
      var siblings = Array.from(liElement.parentElement.children);
      siblings.forEach(function(sibling) {
        if (sibling !== liElement) {
          sibling.querySelector('span').classList.add('opa0');
        }
      });
    });
  });