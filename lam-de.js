/* Banner "Nhận làm theo yêu cầu" (gộp đề 10K) cho các web ngoài tailieu. Sửa chữ, giá, Zalo ở đây là đổi trên các web đó.
   Trên tailieu banner này nằm trong app.js, hàm svcBanner. */
(function () {
  if (window.__lamDeInit) return; window.__lamDeInit = true;
  var ZALO = "0989309502", GIA = "10K";
  var DV = ["Sáng kiến kinh nghiệm (SKKN)", "Giáo án, bài giảng PPT ứng dụng AI – NLS", "Game PowerPoint dạy học", "Bài dự thi GVG, bài thi theo yêu cầu"];
  function chen() {
    if (document.getElementById("lam-de") || !document.body) return;
    var css =
      "#lam-de{all:initial;display:block;box-sizing:border-box;width:100%;padding:10px 12px;position:relative;z-index:1;font-family:'Segoe UI',Arial,Helvetica,sans-serif;container-type:inline-size}" +
      "#lam-de *{box-sizing:border-box;font-family:inherit}" +
      "#lam-de a{display:flex;align-items:center;gap:20px;max-width:1240px;margin:0 auto;padding:16px 24px;border-radius:18px;color:#fff;text-decoration:none;cursor:pointer;background:radial-gradient(circle at 85% -20%,rgba(250,204,21,.22),transparent 45%),linear-gradient(110deg,#172554,#1e3a8a 60%,#2563eb)}" +
      "#lam-de a:focus-visible{outline:3px solid #facc15;outline-offset:2px}" +
      "#lam-de .l{display:block;flex:1;min-width:0}" +
      "#lam-de .g{display:inline-block;background:#facc15;color:#172554;font-weight:800;font-size:13px;line-height:1.5;border-radius:99px;padding:3px 13px;letter-spacing:.3px}" +
      "#lam-de .h{display:block;font-size:21px;line-height:1.3;font-weight:700;color:#fff;margin:6px 0 9px}" +
      "#lam-de .u{display:flex;flex-wrap:wrap;gap:7px}" +
      "#lam-de .i{display:block;background:#fff;color:#111827;border-radius:99px;padding:4px 13px;font-size:14.5px;line-height:1.45;font-weight:600}" +
      "#lam-de .i:before{content:'✓ ';color:#16a34a;font-weight:800}" +
      "#lam-de .d{background:#facc15;color:#172554;font-weight:800;font-size:16px}#lam-de .d b{color:#c81e1e;font-weight:900;white-space:nowrap}" +
      "#lam-de .z{display:block;flex:none;background:#facc15;color:#172554;border-radius:16px;padding:12px 20px;text-align:center;font-size:14px;line-height:1.35;font-weight:600}" +
      "#lam-de .z b{display:block;font-size:28px;line-height:1.3;color:#dc2626;font-weight:900;white-space:nowrap}" +
      "@container (max-width:760px){#lam-de a{display:block;padding:12px 14px;text-align:center;border-radius:14px}#lam-de .h{font-size:17px;margin:5px 0 8px}#lam-de .u{display:block;font-size:13px;line-height:1.5}#lam-de .i{display:inline;background:none;color:#fff;padding:0 5px;font-size:13px}#lam-de .i:before{color:#facc15}#lam-de .d{display:block;background:#facc15;color:#172554;border-radius:12px;padding:7px 10px;font-size:15px;margin-bottom:6px}#lam-de .d:before{color:#16a34a}#lam-de .z{margin-top:9px;padding:7px 12px}#lam-de .z small,#lam-de .z i{display:none}#lam-de .z b{font-size:20px}#lam-de .z b:before{content:'💬 Zalo ';font-size:17px}}" +
      "#lam-de .z small,#lam-de .z i{font-size:14px;font-style:normal}" +
      "@media print{#lam-de{display:none}}";
    var st = document.createElement("style"); st.id = "lam-de-css"; st.textContent = css; document.head.appendChild(st);
    var d = document.createElement("div"); d.id = "lam-de";
    d.innerHTML = '<a href="https://zalo.me/' + ZALO + '" target="_blank" rel="noopener"><span class="l"><span class="g">NHẬN LÀM THEO YÊU CẦU</span>' +
      '<span class="h">Hỗ trợ giáo viên – làm theo đúng yêu cầu của thầy cô</span><span class="u">' +
      '<span class="i d">Đề thi theo yêu cầu: đủ file nghe, ma trận, đáp án – <b>chỉ ' + GIA + "/đề</b></span>" +
      DV.map(function (x) { return '<span class="i">' + x + "</span>"; }).join(" ") + "</span></span>" +
      '<span class="z"><small>Liên hệ Zalo</small><b>' + ZALO.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3") + "</b><i>Bấm để nhắn ngay →</i></span></a>";
    d.firstChild.addEventListener("click", function () { try { if (window.gtag) window.gtag("event", "bam_banner_lam_de", { trang: location.pathname }); } catch (e) {} });
    document.body.insertBefore(d, document.body.firstChild);
  }
  function chay() {
    chen();
    /* Web Next.js có thể dựng lại trang và làm mất banner: chèn lại khi cần. */
    if (window.MutationObserver) new MutationObserver(chen).observe(document.body, { childList: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", chay); else chay();
})();
