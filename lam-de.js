/* Banner "Nhận làm đề theo yêu cầu" dùng chung cho mọi web Học liệu Xanh. Sửa chữ, giá, Zalo ở đây là đổi trên tất cả web. */
(function () {
  if (window.__lamDeInit) return; window.__lamDeInit = true;
  var ZALO = "0989309502", GIA = "10K";
  function chen() {
    if (document.getElementById("lam-de") || !document.body) return;
    var css =
      "#lam-de{all:initial;display:block;box-sizing:border-box;width:100%;position:relative;z-index:1;background:linear-gradient(100deg,#7a0019,#c8102e 55%,#e8431f);font-family:Arial,Helvetica,sans-serif;container-type:inline-size}" +
      "#lam-de *{box-sizing:border-box;font-family:inherit}" +
      "#lam-de a{display:flex;align-items:center;justify-content:center;gap:10px 22px;max-width:1240px;margin:0 auto;padding:11px 16px;color:#fff;text-decoration:none;cursor:pointer}" +
      "#lam-de .t{display:block;min-width:0}" +
      "#lam-de .a{display:block;font-size:20px;line-height:1.25;font-weight:900;color:#fff}" +
      "#lam-de .b{display:block;margin-top:2px;font-size:15px;line-height:1.35;color:#fff}" +
      "#lam-de .g{flex:none;background:#ffd54f;color:#7a0019;font-size:21px;line-height:1;font-weight:900;border-radius:8px;padding:10px 13px;white-space:nowrap}" +
      "#lam-de .z{flex:none;background:#fff;color:#0058d6;font-size:16px;line-height:1.2;font-weight:900;border-radius:30px;padding:11px 18px;white-space:nowrap}" +
      "#lam-de a:hover .z{background:#e6f0ff}#lam-de a:focus-visible{outline:3px solid #ffd54f;outline-offset:-4px}" +
      "@container (max-width:760px){#lam-de a{flex-wrap:wrap;gap:8px;padding:10px 12px}#lam-de .t{flex:0 0 100%;text-align:center}#lam-de .a{font-size:17px}#lam-de .b{font-size:13.5px}#lam-de .g{font-size:16px;padding:10px 11px}#lam-de .z{font-size:15px;padding:10px 15px}}" +
      "@media print{#lam-de{display:none}}";
    var st = document.createElement("style"); st.id = "lam-de-css"; st.textContent = css; document.head.appendChild(st);
    var d = document.createElement("div"); d.id = "lam-de";
    d.innerHTML = '<a href="https://zalo.me/' + ZALO + '" target="_blank" rel="noopener">' +
      '<span class="t"><span class="a">✍️ Nhận làm đề thi theo yêu cầu</span><span class="b">Đủ file nghe, ma trận, đáp án</span></span>' +
      '<span class="g">Chỉ ' + GIA + '/đề</span>' +
      '<span class="z">Zalo ' + ZALO.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3") + "</span></a>";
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
