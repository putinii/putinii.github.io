/* Khung "link kèm" hiện ra khi khách bấm tải tài liệu miễn phí, dùng chung cho mọi web.
   Đổi link thư mục Drive, chữ trên khung: sửa ở đây là đổi trên tất cả các web.
   Được nạp từ: lam-de.js (giaoanxanh, chuyenanhvan, nguvan, toanhoc, khoahoctn), app.js (tailieu),
   mã nguồn hoclieuxanh.com và chuyennguvan.com. */
(function () {
  if (window.__taiFree) return;
  var DRIVE = "https://drive.google.com/drive/folders/1uF3vpCWAwxmLrUG1GZShGX8tj8HXhL5D";
  var TAILIEU = "https://tailieu.hoclieuxanh.com/";
  window.__taiFree = { drive: DRIVE };
  var host = location.hostname.replace(/^www\./, "");

  /* Web Nuxt: chỉ bài có dòng "Tài liệu này miễn phí tải xuống", không đụng bài trả phí hoặc tính điểm. */
  function nuxtFree(el) {
    var b = el.closest('a.btn-u, button.btn-u, .btn-group-vertical .btn, a[href*="drive.google.com"]');
    if (!b || (b.matches(".btn-u") && !b.querySelector(".fa-cloud-download"))) return null;
    var ok = [].some.call(document.querySelectorAll(".alert-success"), function (x) { return /miễn phí tải xuống/i.test(x.textContent); });
    return ok ? b : null;
  }
  function nut(el) {
    if (/(^|\.)(giaoanxanh|chuyenanhvan|chuyennguvan)\.com$/.test(host)) return nuxtFree(el);
    if (host === "hoclieuxanh.com") return el.closest('a.download_drive, a[href*="drive.google.com"]');
    /* tailieu: nút trong khung ủng hộ (#goDl) đã có sẵn link Drive bên dưới */
    if (host === "tailieu.hoclieuxanh.com") return el.closest('a.dl[href*="drive.google.com"]:not(#goDl):not([data-kho])');
    return el.closest('a.dl[href*="drive.google.com"], a.btn[href*="drive.google.com"]');
  }
  /* Web nào đang mở kèm trang tailieu khi tải (cài đặt download_popup_url) thì khung hiện cả 2 link. */
  function linkTailieu() {
    var u = "";
    try { u = window.__NUXT__.state.settings.download_popup_url || ""; } catch (e) {}
    if (/^https:\/\/tailieu\.hoclieuxanh\.com/.test(u.trim())) return u.trim();
    return /^(giaoanxanh|chuyenanhvan)\.com$/.test(host) ? TAILIEU : "";
  }
  function dem(loai) { try { if (window.gtag) window.gtag("event", "link_kem_khi_tai", { loai: loai, trang: location.pathname }); } catch (e) {} }

  var CSS = "#tai-free{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.6);font-family:'Segoe UI',Arial,Helvetica,sans-serif}#tai-free *{box-sizing:border-box;font-family:inherit}#tai-free .tf{position:relative;width:100%;max-width:460px;max-height:100%;overflow:auto;background:#fff;color:#111827;border-radius:18px;padding:26px 22px 22px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.35)}#tai-free .tf-x{position:absolute;top:8px;right:8px;width:40px;height:40px;border:0;border-radius:50%;background:#f1f5f9;color:#334155;font-size:22px;line-height:1;cursor:pointer}#tai-free .tf-h{display:block;margin:0 36px 8px;font-size:21px;line-height:1.3;font-weight:800;color:#14532d}#tai-free .tf-p{margin:0 0 16px;font-size:16px;line-height:1.5;color:#374151}#tai-free a{display:block;margin-top:10px;padding:13px 16px;border-radius:12px;font-size:17px;line-height:1.35;font-weight:700;color:#fff;text-decoration:none;background:#15803d}#tai-free a+a{background:#1d4ed8}#tai-free a small{display:block;margin-top:2px;font-size:13.5px;font-weight:500;color:#fff}#tai-free a:focus-visible,#tai-free .tf-x:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}";
  var truoc = null;
  function dong() {
    var d = document.getElementById("tai-free"); if (!d) return;
    d.remove(); document.removeEventListener("keydown", phim);
    if (truoc && truoc.isConnected) truoc.focus();
  }
  function phim(e) { if (e.key === "Escape") dong(); }
  function mo() {
    if (document.getElementById("tai-free")) return;
    if (!document.getElementById("tai-free-css")) { var st = document.createElement("style"); st.id = "tai-free-css"; st.textContent = CSS; document.head.appendChild(st); }
    var t = linkTailieu(), d = document.createElement("div");
    d.id = "tai-free"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-labelledby", "tai-free-h");
    d.innerHTML = '<div class="tf"><button type="button" class="tf-x" aria-label="Đóng">×</button>' +
      '<b class="tf-h" id="tai-free-h">Cảm ơn bạn đã tải tài liệu!</b>' +
      '<p class="tf-p">Gửi bạn thêm kho tài liệu miễn phí, mở ra là tải được ngay:</p>' +
      '<a data-l="drive" target="_blank" rel="noopener">📁 Mở kho tài liệu trên Google Drive<small>Tiếng Anh, Toán, Ngữ văn, KHTN, file Word</small></a>' +
      (t ? '<a data-l="tailieu" target="_blank" rel="noopener">🌐 Vào tailieu.hoclieuxanh.com<small>Bộ đầy đủ có đáp án, file nghe</small></a>' : "") + "</div>";
    d.querySelector('[data-l="drive"]').href = DRIVE;
    if (t) d.querySelector('[data-l="tailieu"]').href = t;
    d.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (a) dem(a.getAttribute("data-l")); else if (e.target === d || e.target.closest(".tf-x")) dong();
    });
    truoc = document.activeElement;
    document.body.appendChild(d); document.addEventListener("keydown", phim);
    d.querySelector(".tf-x").focus({ preventScroll: true });
    dem("hien");
  }
  /* Không chặn lượt bấm: file vẫn tải và tab tailieu vẫn mở như cũ, khung chỉ hiện thêm. */
  document.addEventListener("click", function (e) {
    if (!e.target || !e.target.closest || e.target.closest("#tai-free")) return;
    if (nut(e.target)) setTimeout(mo, 400);
  }, true);
})();
