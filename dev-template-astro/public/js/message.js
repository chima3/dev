function handleMemberClick(memberId, messageClass) {
    document.getElementById(memberId).addEventListener('click', function () {
        var messageElement = document.querySelector('.' + messageClass);
        if (messageElement) {
            messageElement.style.transform = 'translateX(-50%) scale(1)';
        } else {
            console.error('Element with class .' + messageClass + ' not found.');
        }
    });

    document.addEventListener('click', function (event) {
        var messageElement = document.querySelector('.' + messageClass);
        var memberElement = document.getElementById(memberId);
        // クリックされた要素が対象のメッセージおよびメンバーでない場合
        if (
            event.target !== messageElement && !messageElement.contains(event.target) &&
            event.target !== memberElement && !memberElement.contains(event.target)
        ) {
            // メッセージの transform プロパティを変更
            messageElement.style.transform = 'translateX(-50%) scale(0)';
        }
    });
}

// #member1 と .message1 に対する処理
handleMemberClick('member1', 'message1');

// #member2 と .message2 に対する処理
handleMemberClick('member2', 'message2');

// #member3 と .message3 に対する処理
handleMemberClick('member3', 'message3');

// #member4 と .message4 に対する処理
handleMemberClick('member4', 'message4');

// #member5 と .message5 に対する処理
handleMemberClick('member5', 'message5');

// #member6 と .message6 に対する処理
handleMemberClick('member6', 'message6');

// #member7 と .message7 に対する処理
handleMemberClick('member7', 'message7');

// #member8 と .message8 に対する処理
handleMemberClick('member8', 'message8');

// #member9 と .message9 に対する処理
handleMemberClick('member9', 'message9');

// #member10 と .message10 に対する処理
handleMemberClick('member10', 'message10');