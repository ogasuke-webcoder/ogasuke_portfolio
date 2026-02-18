// ハンバーガーボタンとドロワー
$("#js-button-drawer").on("click", function () {
  // ボタンがクリックされたら"is-checked"というクラス名を付け外しする。
  $(this).toggleClass("is-checked");
  // ドロワーの開閉
  $("#js-drawer").slideToggle();
  // ドロワーが開いている時、スクロールを無効にする。
  // jsでbodyタグに"is-fixed"というクラス名を付与し、cssでスクロール無効にする。
  $("body").toggleClass("is-fixed");
});

// ドロワー内のリンクやボタンをクリックしたときにドロワーを閉じる
$("#js-drawer").on("click", ".header__nav-link", function () {
  // 768px以上ではドロワーが閉じないようにする if (window.innerWidth < 768) {}
  if (window.innerWidth < 768) {
    // ドロワーを閉じる
    $("#js-drawer").slideUp();
    // ボタンのクラスを解除
    $("#js-button-drawer").removeClass("is-checked");
    // スクロール無効クラスを解除
    $("body").removeClass("is-fixed");
  }
});

// TOPへ戻るボタンをクリックしたとき、0.5秒かけてTOPへ戻る
jQuery("#js-top-return-button").on("click", function () {
  jQuery("html,body").animate({ scrollTop: 0 }, 500);
});

// スクロールしたときに表示・非表示 .fadeIn().fadeOut()
jQuery(window).scroll(function () {
  // もしウィンドウがページのトップ0pxから80pxスクロールしたら動作する
  if (jQuery(window).scrollTop() > 80) {
    // #js-top-return-buttonを0.3秒かけて出現させる
    jQuery("#js-top-return-button").fadeIn(300);
  } else {
    // そうでない場合は#js-top-return-buttonを消滅する
    // ※この場合は、ウィンドウがページのトップ0pxから80pxスクロールしていない場合に消滅する
    jQuery("#js-top-return-button").fadeOut();
  }
});
