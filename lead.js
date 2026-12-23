/* Kho Tiếng Anh Free – form "Nhận đề miễn phí kèm file nghe".
   Chỉ chạy khi CONFIG.leadApi có giá trị. Chỉ gửi email lên máy chủ khi người dùng TỰ tick ô đồng ý
   (ô để trống mặc định). Máy chủ (Worker kta-lead) lưu email, thời điểm đồng ý và trang nguồn. */
(function () {
  const API = (typeof CONFIG !== "undefined" && CONFIG.leadApi || "").replace(/\/$/, "");
  if (!API) return;
  const CONSENT = "Tôi đồng ý nhận đề mẫu và thông tin sản phẩm của Học liệu Xanh qua email. Tôi có thể hủy nhận bất cứ lúc nào.";
  const GRADES = [6, 7, 8, 9];
  const DONE = "kta_lead_ok";

  const css = `.lead{margin:28px auto 8px}.lead .lbox{background:linear-gradient(135deg,#eaf0ff,#f0fdf4);border:1px solid #c7d2fe;border-radius:18px;padding:20px 22px;display:grid;grid-template-columns:1fr 1.25fr;gap:18px;align-items:center}
  .lead h3{margin:0 0 6px;font-size:20px;color:#1e293b}.lead p.ld{margin:0;color:#475569;font-size:14.5px;line-height:1.55}
  .lead form{display:flex;flex-direction:column;gap:9px}.lead .lrow{display:flex;gap:8px;flex-wrap:wrap}
  .lead input[type=email],.lead select{flex:1 1 180px;min-width:0;padding:11px 12px;border:1px solid #cbd5e1;border-radius:10px;font-size:15px;background:#fff}
  .lead select{flex:0 0 120px}
  .lead label.lc{display:flex;gap:8px;align-items:flex-start;font-size:13.5px;color:#334155;line-height:1.45;cursor:pointer}
  .lead label.lc input{margin-top:3px;width:17px;height:17px;flex:none}
  .lead button{background:var(--brand,#2448c6);color:#fff;border:0;border-radius:10px;padding:12px;font-weight:700;font-size:15.5px;cursor:pointer}
  .lead button:disabled{opacity:.5;cursor:not-allowed}.lead .lmsg{font-size:14px;margin:0}.lead .lmsg.err{color:#b91c1c}.lead .lmsg.ok{color:#166534;font-weight:600}
  .lead .lhp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}.lead small{color:#64748b;font-size:12.5px}.lead small a{color:inherit}
  @media(max-width:720px){.lead .lbox{grid-template-columns:1fr;padding:18px}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const box = document.createElement("section");
  box.className = "lead wrap"; box.id = "leadBox"; box.hidden = true;
  box.innerHTML = `<div class="lbox"><div><h3>🎁 Nhận đề miễn phí kèm file nghe</h3>
    <p class="ld">Đề kiểm tra giữa kì 2 Tiếng Anh 6–9 (Global Success) có file nghe mp3 và đáp án. Điền email, chúng tôi gửi đề vào hộp thư của bạn ngay.</p></div>
    <form novalidate>
      <div class="lrow"><input type="email" name="email" required autocomplete="email" placeholder="Email của bạn" aria-label="Email">
      <select name="grade" aria-label="Lớp" required><option value="">Chọn lớp</option>${GRADES.map(g => `<option value="${g}">Lớp ${g}</option>`).join("")}</select></div>
      <label class="lc"><input type="checkbox" name="consent"> <span>${CONSENT}</span></label>
      <div class="lhp" aria-hidden="true"><input type="text" name="website" tabindex="-1" autocomplete="off"></div>
      <button type="submit" disabled>Gửi đề cho tôi</button>
      <p class="lmsg" role="status" aria-live="polite"></p>
      <small>Không bán, không chia sẻ email của bạn. Xem <a href="/chinh-sach-bao-mat">Chính sách bảo mật</a>.</small>
    </form></div>`;
  // Trang /tiktok có sẵn ô #leadTop ở đầu trang: đặt form vào đó và luôn hiện. Các trang khác giữ form ở cuối trang.
  const top = document.getElementById("leadTop");
  const foot = document.querySelector("footer");
  if (top) top.appendChild(box);
  else (foot ? foot.parentNode : document.body).insertBefore(box, foot || null);

  const f = box.querySelector("form"), btn = f.querySelector("button"), msg = f.querySelector(".lmsg"), cb = f.consent;
  const say = (t, cls) => { msg.textContent = t; msg.className = "lmsg" + (cls ? " " + cls : ""); };
  cb.addEventListener("change", () => { btn.disabled = !cb.checked; });

  function currentDoc() {
    const h = location.hash.slice(1);
    if (!h && window.__DOC) return window.__DOC;
    if (h.startsWith("tl-")) return h.slice(3);
    return null;
  }
  function gradeOf(id) {
    // DOCS được nạp dần, nên khi chưa có tài liệu thì đọc tạm từ tiêu đề trang
    const d = typeof DOCS !== "undefined" && DOCS.find(x => x.id === id);
    const m = String(d ? d.title : document.title).match(/(?:Tiếng Anh|Anh|lớp)\s*([6-9])(?!\d)/i);
    return m ? m[1] : "";
  }
  function update() {
    const h = location.hash.slice(1);
    const doc = currentDoc();
    const home = !h && !window.__PAGE && !window.__CAT && !window.__DOC && (location.pathname === "/" || location.pathname === "/index.html");
    box.hidden = !(doc || home || top);
    if (doc && !f.grade.dataset.touched) f.grade.value = gradeOf(doc);
  }
  f.grade.addEventListener("change", () => { f.grade.dataset.touched = "1"; });
  window.addEventListener("hashchange", () => setTimeout(update, 0));
  update(); setTimeout(update, 1500);

  try { if (localStorage.getItem(DONE)) say("Bạn đã đăng ký nhận đề với email này trên máy này. Kiểm tra hộp thư (cả mục Quảng cáo/Spam) nhé.", "ok"); } catch {}

  f.addEventListener("submit", async e => {
    e.preventDefault();
    const email = f.email.value.trim();
    if (!cb.checked) return say("Bạn cần tick ô đồng ý để nhận đề qua email.", "err");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return say("Email chưa đúng, bạn kiểm tra lại nhé.", "err");
    if (!f.grade.value) return say("Bạn chọn lớp để nhận đúng đề nhé.", "err");
    btn.disabled = true; say("Đang gửi…");
    try {
      const r = await fetch(API + "/api/lead", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, grade: f.grade.value, consent: true, consentText: CONSENT, sourcePage: location.origin + location.pathname + location.search + location.hash, website: f.website.value }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "Không gửi được, bạn thử lại sau ít phút.");
      try { localStorage.setItem(DONE, "1"); } catch {}
      say("✅ Đã gửi! Mở hộp thư " + email + " (kiểm tra cả mục Quảng cáo/Spam) để tải đề.", "ok");
      f.email.value = ""; cb.checked = false;
      if (typeof gtag === "function") gtag("event", "generate_lead", { method: "email_de1", grade: f.grade.value });
    } catch (err) {
      say(err.message || "Không gửi được, bạn thử lại sau ít phút.", "err");
      btn.disabled = !cb.checked;
    }
  });
})();
