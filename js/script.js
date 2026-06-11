$(function(){

  /* =========================
     ① スムーススクロール
  ========================= */
  $('a[href^="#"]').click(function(e){
    e.preventDefault();

    const target = $($(this).attr('href'));
    const position = target.offset().top - 60;

    $('html, body').animate({
      scrollTop: position
    }, 500);
  });


  /* =========================
     ② ヘッダーの表示制御
  ========================= */
  let lastScroll = 0;

  $(window).scroll(function(){
    const currentScroll = $(this).scrollTop();

    if(currentScroll > lastScroll){
      // 下にスクロール → ヘッダー隠す
      $('.header').css('top', '-80px');
    } else {
      // 上にスクロール → 表示
      $('.header').css('top', '0');
    }

    lastScroll = currentScroll;
  });


  /* =========================
     ③ スクロールフェードイン
  ========================= */
  function fadeInOnScroll(){
    $('.fade').each(function(){
      const elementTop = $(this).offset().top;
      const scrollTop = $(window).scrollTop();
      const windowHeight = $(window).height();

      if(scrollTop > elementTop - windowHeight + 100){
        $(this).addClass('show');
      }
    });
  }

  $(window).scroll(fadeInOnScroll);
  fadeInOnScroll(); // 初回実行（重要）


  /* =========================
     ④ モーダル表示
  ========================= */
$('.service li').click(function(){

  const title = $(this).data('title') || '';
  const text  = $(this).data('text')  || '';
  const img   = $(this).data('img')   || '';

  $('.modal-title').text(title);
  $('.modal-text').text(text);
  $('.modal-img')
    .attr('src', img)
    .attr('alt', title);

  $('.modal').stop(true, true).fadeIn();
  $('body').css('overflow', 'hidden');
});

$('.modal, .close').click(function(){
  $('.modal').fadeOut();
  $('body').css('overflow', 'auto');
});

$('.modal-content').click(function(e){
  e.stopPropagation();
});

  /* =========================
     ⑤ タブ切替（実績）
  ========================= */
  $('.tab button').click(function(){

    const type = $(this).data('tab');

    // activeクラス（見た目用）
    $('.tab button').removeClass('active');
    $(this).addClass('active');

    if(type === 'all'){
      $('.works li').fadeIn();
    } else {
      $('.works li').hide();
      $('.works li[data-category="'+type+'"]').fadeIn();
    }
  });


  /* =========================
     ⑥ フォームバリデーション
  ========================= */
  $('form').submit(function(e){

    const name = $('#name').val().trim();
    const email = $('#email').val().trim();

    if(name === '' || email === ''){
      alert('未入力があります');
      e.preventDefault();
      return;
    }

    // メール形式チェック（簡易）
    const emailPattern = /^[^@]+@[^@]+\.[^@]+$/;

    if(!emailPattern.test(email)){
      alert('メール形式が正しくありません');
      e.preventDefault();
      return;
    }

  });


  /* =========================
     ⑦ TOPへ戻るボタン
  ========================= */
  $(window).scroll(function(){

    if($(this).scrollTop() > 300){
      $('.top-btn').fadeIn();
    } else {
      $('.top-btn').fadeOut();
    }

  });

  $('.top-btn').click(function(){
    $('html, body').animate({
      scrollTop: 0
    }, 500);
  });

});