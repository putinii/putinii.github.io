(function(){
  if (window.__hotPromoInit) return; window.__hotPromoInit = true;
  var CAV = /chuyenanhvan/.test(location.hostname);
  var URL_HOT = '/page/tai-lieu-hot';
  var TL = 'https://tailieu.hoclieuxanh.com', UTM = '?utm_source=' + (CAV ? 'chuyenanhvan' : 'giaoanxanh') + '&utm_medium=banner';
  var U = CAV ? { v10: '/category/thi-vao-10-anh', tn: '/category/thi-tn-thpt-anh' }
              : { v10: '/category/dje-thi-vao-lop-10', tn: '/category/thi-tot-nghiep-thpt' };
  var m = new Date().getMonth() + 1;
  var S = (m === 12 || m === 1) ? ['Đề thi cuối học kì 1 & đề cương ôn tập', 'Bộ đề mới 2026-2027 · có file nghe mp3 · đáp án chi tiết · đủ các lớp'] :
    (m === 10 || m === 11) ? ['Đề kiểm tra giữa học kì 1', 'Đề giữa kì 1 · phiếu ôn tập · có đáp án · đủ các lớp'] :
    (m === 2 || m === 3) ? ['Đề giữa học kì 2', 'Đề giữa kì 2 · phiếu ôn tập · có đáp án · đủ các lớp'] :
    (m === 4 || m === 5) ? ['Đề thi cuối học kì 2 & đề cương cuối năm', 'Đề cuối kì 2 · đề cương ôn tập · có đáp án · đủ các lớp'] :
    (m === 6) ? ['Đề thi vào lớp 10 & tốt nghiệp THPT', 'Đề thi chuyển cấp mới nhất · có đáp án chi tiết'] :
    (m === 7) ? ['Tài liệu ôn hè & chuẩn bị năm học mới', 'Tài liệu ôn hè · giáo án năm học mới'] :
    ['Giáo án & bài tập bổ trợ đầu năm', 'Giáo án · bài tập bổ trợ theo Unit · năm học mới'];
  function bg(c, a, b, d, sh){ return '#hot-promo .hp-card' + c + '{background:linear-gradient(120deg,' + [a,b,d,b,a].join(',') + ');background-size:300% 300%;box-shadow:0 10px 28px ' + sh + '}'; }
  var css =
    '@keyframes hpGrad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}' +
    '@keyframes hpFire{0%,100%{transform:scale(1) rotate(-4deg)}50%{transform:scale(1.18) rotate(4deg)}}' +
    '@keyframes hpPulse{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(255,255,255,.7)}50%{transform:scale(1.06);box-shadow:0 0 0 10px rgba(255,255,255,0)}}' +
    '@keyframes hpShine{0%{left:-60%}60%,100%{left:130%}}' +
    '#hot-promo{container-type:inline-size;margin:14px 0 22px;font-family:Arial,Helvetica,sans-serif;text-align:left}' +
    '#hot-promo .hp-g{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}' +
    '#hot-promo .hp-card{position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;animation:hpGrad 6s ease infinite;color:#fff!important;border-radius:16px;padding:16px;border:3px solid #ffd54f;text-decoration:none!important;box-sizing:border-box}' +
    bg('', '#d50000', '#ff3d00', '#ff9100', 'rgba(213,0,0,.3)') +
    bg('.v10', '#0d47a1', '#1565c0', '#0288d1', 'rgba(13,71,161,.35)') +
    bg('.dh', '#4a148c', '#7b1fa2', '#3949ab', 'rgba(74,20,140,.35)') +
    bg('.cb', '#00695c', '#00897b', '#26a69a', 'rgba(0,105,92,.35)') +
    '#hot-promo .hp-card:after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.35),rgba(255,255,255,0));transform:skewX(-20deg);animation:hpShine 3.5s ease-in-out infinite;pointer-events:none}' +
    '#hot-promo .hp-ic{font-size:40px;line-height:1;display:inline-block;animation:hpFire 1.2s ease-in-out infinite;filter:drop-shadow(0 2px 4px rgba(0,0,0,.3))}' +
    '#hot-promo .hp-tx{display:block;flex:1;min-width:0}' +
    '#hot-promo .hp-tag{display:inline-block;background:#ffd54f;color:#b71c1c;font-weight:900;font-size:12px;line-height:1.5;letter-spacing:.6px;border-radius:20px;padding:3px 11px;margin-bottom:6px;text-transform:uppercase}' +
    '#hot-promo .hp-t{display:block;font-size:18px;line-height:1.3;font-weight:900;color:#fff;text-shadow:0 2px 4px rgba(0,0,0,.3)}' +
    '#hot-promo .hp-s{display:block;font-size:14px;line-height:1.45;color:#fff;margin-top:5px}' +
    '#hot-promo .hp-b{position:relative;z-index:1;display:inline-block;margin-top:12px;background:#fff;color:#d50000;font-weight:900;font-size:15px;line-height:1.4;border-radius:30px;padding:9px 20px;white-space:nowrap;animation:hpPulse 1.8s ease-in-out infinite}' +
    '#hot-promo .v10 .hp-tag,#hot-promo .v10 .hp-b{color:#0d47a1}#hot-promo .dh .hp-tag{color:#4a148c}#hot-promo .cb .hp-tag,#hot-promo .cb .hp-b{color:#00695c}' +
    '#hot-promo .hp-l{position:relative;z-index:1;display:block;margin-top:7px;background:#fff;color:#4a148c!important;border-radius:10px;padding:7px 11px;font-size:13px;line-height:1.4;font-weight:600;text-decoration:none!important}' +
    '#hot-promo .hp-l b{font-weight:900;color:#7b1fa2;margin-right:4px}' +
    '@container (min-width:560px){#hot-promo .hp-g{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
    '@container (min-width:980px){#hot-promo .hp-g{grid-template-columns:repeat(4,minmax(0,1fr))}#hot-promo .hp-card{flex-direction:column;align-items:flex-start;gap:10px}#hot-promo .hp-tx{display:flex;flex-direction:column;align-items:flex-start;width:100%}#hot-promo .hp-b{margin:auto 0 6px 6px}#hot-promo .hp-s{margin-bottom:14px}#hot-promo .hp-l{width:100%;box-sizing:border-box}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function head(ic, tag, t){ return '<span class="hp-ic">' + ic + '</span><span class="hp-tx"><span class="hp-tag">' + tag + '</span><span class="hp-t">' + t + '</span>'; }
  function card(cls, href, ic, tag, t, s, ev){
    return '<a class="hp-card ' + cls + '" href="' + href + '" data-ev="' + ev + '">' + head(ic, tag, t) + '<span class="hp-s">' + s + '</span><span class="hp-b">Xem ngay →</span></span></a>';
  }
  function link(href, k, t, ev){ return '<a class="hp-l" href="' + href + '" data-ev="' + ev + '"><b>' + k + '</b>' + t + '</a>'; }
  function make(){
    var d = document.createElement('div'); d.id = 'hot-promo';
    d.innerHTML = '<div class="hp-g">' +
      card('', URL_HOT, '🔥', '⚡ Hot theo mùa', S[0], S[1], 'hot_promo_click') +
      card('v10', U.v10, '🎯', '🎯 Thi vào 10', 'Đề ôn thi vào lớp 10 các tỉnh', 'Đề theo cấu trúc từng tỉnh · chuyên & không chuyên · đáp án chi tiết', 'hot_promo_vao10_click') +
      '<div class="hp-card dh">' + head('🎓', '🎓 TNQG · ĐGNL · TSA', 'Luyện thi tốt nghiệp & đại học') +
        link(U.tn, 'TNQG', 'Thi tốt nghiệp THPT', 'hot_promo_tnqg_click') +
        link(TL + '/dgnl' + UTM, 'ĐGNL', 'Đánh giá năng lực HSA, V-ACT', 'hot_promo_dgnl_click') +
        link(TL + '/tsa' + UTM, 'TSA', 'Đánh giá tư duy Bách khoa', 'hot_promo_tsa_click') + '</span></div>' +
      card('cb', '/page/combo', '💰', '💰 Combo tiết kiệm', 'Combo tài liệu – giảm đến 39%', 'Gom nhiều bộ · quét QR 1 lần · nhận link tải tất cả các bộ', 'hot_promo_combo_click') + '</div>';
    d.onclick = function(e){ var a = e.target.closest('a'); try { if (a && window.gtag) gtag('event', a.getAttribute('data-ev'), { page_path: location.pathname }); } catch (x) {} };
    return d;
  }
  var scrolled = false;
  function place(){
    var o = document.getElementById('hot-promo');
    if (CAV) {
      if (location.pathname !== '/') { if (o) o.remove(); return; }
      if (o) return;
      var t = [].filter.call(document.querySelectorAll('h1'), function(x){ return x.textContent.trim(); })[0];
      if (t) t.parentNode.insertBefore(make(), t.nextSibling);
      return;
    }
    if (location.pathname.indexOf(URL_HOT) === 0) {
      if (o) o.remove();
      if (!scrolled && location.hash === '#hot-hsg') { var h = document.getElementById('hot-hsg'); if (h) { scrolled = true; h.scrollIntoView({behavior:'smooth', block:'start'}); } }
      return;
    }
    scrolled = false;
    if (o) return;
    var h1 = document.querySelector('.blog-item h1, .blog-page h1, h1.entry-title');
    if (h1) { h1.parentNode.insertBefore(make(), h1.nextSibling); return; }
    var hc = document.querySelector('.headline-center');
    if (hc && location.pathname === '/') { hc.parentNode.insertBefore(make(), hc); return; }
    var c = document.querySelector('#content_box') || document.querySelector('.wrapper .container.content') || document.querySelector('.wrapper .container.content-md');
    if (c) c.insertBefore(make(), c.firstChild);
  }
  place(); setInterval(place, 1000);
})();
