/* Kho Tiếng Anh Free – mua tài liệu trả phí (payOS VietQR). Chỉ chạy khi CONFIG.payApi có giá trị. */
(function () {
  const API = (typeof CONFIG !== "undefined" && CONFIG.payApi || "").replace(/\/$/, "");
  if (!API) return;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const vnd = n => Number(n).toLocaleString("vi-VN") + "đ";
  const LS = "kta_mua_v1";
  const store = () => { try { return JSON.parse(localStorage.getItem(LS) || "{}"); } catch { return {}; } };
  const save = o => { try { localStorage.setItem(LS, JSON.stringify(o)); } catch {} };

  let products = null;
  // Danh sách tài liệu thu phí có sẵn trên chính website (/paid.json) để nút mua hiện ngay,
  // kể cả khi mạng của khách chặn hoặc làm chậm máy chủ thanh toán.
  let payReachable = null;
  async function getProducts() {
    if (products) return products;
    try { const c = JSON.parse(sessionStorage.getItem("kta_sp") || "null"); if (c && Date.now() - c.t < 600000) { payReachable = true; return (products = c.p); } } catch {}
    let local = {};
    try { const r = await fetch("/paid.json?v=" + Math.floor(Date.now() / 600000), { cache: "no-cache" }); if (r.ok) local = await r.json(); } catch {}
    let remote = null;
    try {
      const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const to = setTimeout(() => ctl && ctl.abort(), 6000);
      const r = await fetch(API + "/api/products", ctl ? { signal: ctl.signal } : {});
      clearTimeout(to);
      remote = await r.json(); payReachable = true;
    } catch { payReachable = false; }
    products = Object.assign({}, local);
    for (const [k, v] of Object.entries(remote || {})) products[k] = Object.assign({}, local[k] || {}, v);
    if (remote) { try { sessionStorage.setItem("kta_sp", JSON.stringify({ t: Date.now(), p: products })); } catch {} }
    return products;
  }
  const BLOCKED = `Mạng của bạn đang chặn hoặc không kết nối được tới cổng thanh toán. Bạn thử đổi sang mạng khác (Wi-Fi ↔ 4G), tắt trình chặn quảng cáo rồi tải lại trang, hoặc nhắn Zalo <a href="https://zalo.me/0388202311" target="_blank" rel="noopener">0388 202 311</a> để được gửi tài liệu.`;

  const css = `.paydv iframe{width:100%;height:min(78vh,720px);border:1px solid #e2e8f0;border-radius:12px;background:#f8fafc;display:block}.paydv iframe.au{height:120px}
  .paydv .dvt{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 10px}.paydv .dvt button{border:1px solid #cbd5e1;background:#fff;color:#334155;border-radius:10px;padding:7px 11px;font-size:13px;cursor:pointer;text-align:left;max-width:100%}
  .paydv .dvt button.on{background:#16a34a;border-color:#16a34a;color:#fff}.paydv small{display:block;margin-top:8px;color:#64748b}
  .payov{position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px}
  .paybox{background:#fff;border-radius:18px;max-width:420px;width:100%;max-height:94vh;overflow:auto;padding:22px 22px 18px;box-shadow:0 20px 60px rgba(0,0,0,.25);position:relative;font-size:15px;line-height:1.5}
  .paybox h3{margin:0 0 4px;font-size:19px}.paybox .sub{color:#64748b;margin:0 0 14px;font-size:14px}
  .paybox .x{position:absolute;right:12px;top:10px;border:0;background:none;font-size:22px;cursor:pointer;color:#64748b}
  .payqr{display:flex;justify-content:center;padding:10px;border:1px solid #e2e8f0;border-radius:14px;margin:6px 0 12px}
  .payrows div{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px dashed #e2e8f0}.payrows span{color:#64748b}
  .payrows b{text-align:right}.paycp{border:1px solid #86efac;background:#f0fdf4;color:#166534;border-radius:8px;padding:3px 9px;font-size:13px;font-weight:600;cursor:pointer;margin-left:6px;font-family:inherit}.paymail{margin:12px 0;padding:12px;border:1px solid #bbf7d0;background:#f0fdf4;border-radius:12px}.paymail label{font-weight:600;font-size:14px}.paymail div{display:flex;gap:8px;margin-top:8px}.paymail input{flex:1;min-width:0;font:inherit;font-size:16px;padding:10px;border:1px solid #cbd5e1;border-radius:10px}.paymail button{border:0;border-radius:10px;background:#0f766e;color:#fff;font:inherit;font-weight:700;padding:10px 14px;cursor:pointer;white-space:nowrap}.paymail button:disabled{opacity:.6}.paywait{display:flex;align-items:center;gap:8px;justify-content:center;margin:12px 0 4px;color:#0f766e;font-weight:600}
  .paywait i{width:14px;height:14px;border:2px solid #99f6e4;border-top-color:#0f766e;border-radius:50%;animation:payspin 1s linear infinite}
  @keyframes payspin{to{transform:rotate(360deg)}}
  .paybtn{display:block;text-align:center;background:#16a34a;color:#fff!important;border-radius:12px;padding:13px;font-weight:700;text-decoration:none;margin:12px 0 6px;border:0;width:100%;font-size:16px;cursor:pointer}
  .paydemo{background:#fff!important;color:#15803d!important;border:2px solid #16a34a!important;margin-top:8px!important}.paybtn.alt{background:#eef2ff;color:#3730a3!important}.paynote{font-size:13px;color:#64748b;margin:6px 0 0}
  .payhelp{font-size:13.5px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:8px 12px;margin:10px 0 0;color:#166534}.payinfo{margin:10px 0;padding:10px 12px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;font-size:14px;line-height:1.55}.payinfo b{color:#0f172a}.paysold{color:#c2410c;font-weight:700}.paycb{margin:12px 0;padding:12px;border:2px dashed #f59e0b;border-radius:14px;background:#fffbeb}.paycb h4{margin:0 0 6px;font-size:15px}.paycb .old{text-decoration:line-through;color:#94a3b8;font-weight:400;margin-left:6px}.paycb ul{margin:4px 0 8px 18px;padding:0;font-size:13.5px}.paycb .paybtn{background:#f59e0b;margin:6px 0 0}.payau{margin:10px 0}.payau iframe{width:100%;height:90px;border:0;border-radius:10px;background:#f1f5f9}.payok{font-size:44px;text-align:center;margin:4px 0}.payguide{font-size:13.5px;color:#14532d;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:10px 12px;margin:0 0 10px;line-height:1.5;text-align:left}.payguide b.t{display:block;font-size:14px;margin-bottom:4px}.payguide ol{margin:0;padding-left:20px}.payguide li{margin:2px 0}.payguide p{margin:6px 0 0;font-weight:600}.paycbq{display:flex;flex-direction:column;align-items:stretch;gap:2px;width:100%;margin:8px 0 0;padding:10px 12px;border:2px solid #f59e0b;border-radius:12px;background:#fffbeb;color:#92400e;font-weight:700;font-size:15px;cursor:pointer;text-align:left;font-family:inherit}.paycbq small{font-weight:400;color:#a16207;font-size:12.5px}.paycbq b{color:#15803d}.payremind{margin:12px 0 0;padding:10px 12px;border-radius:12px;background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;font-size:14px}.payremind .paybtn{margin:8px 0 0}.paybar{position:fixed;left:12px;right:12px;bottom:12px;z-index:9998;max-width:560px;margin:0 auto;background:#fff;border:1px solid #fed7aa;border-left:5px solid #f97316;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:12px 40px 12px 14px;font-size:14.5px;line-height:1.45}.paybar .x{position:absolute;right:8px;top:6px;border:0;background:none;font-size:20px;cursor:pointer;color:#64748b}.paybar .paybtn{display:inline-block;width:auto;padding:9px 16px;margin:8px 8px 0 0;font-size:15px}.paylock{font-size:13px;color:#b45309;background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:8px 12px;margin:10px 0}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function modal(html) {
    let ov = $("#payOv");
    if (!ov) { ov = document.createElement("div"); ov.id = "payOv"; ov.className = "payov"; document.body.appendChild(ov);
      ov.addEventListener("click", e => { if (e.target === ov || e.target.closest(".x")) closeModal(); }); }
    ov.innerHTML = `<div class="paybox"><button class="x" aria-label="Đóng">×</button>${html}</div>`;
    ov.style.display = "flex";
  }
  const isMobile = () => { try { return matchMedia("(pointer:coarse)").matches || innerWidth < 768; } catch { return false; } };
  // combo nhỏ nhất có chứa bộ này, để gợi ý nâng cấp ngay trong khung thanh toán
  function bestCombo(doc, P) {
    if (!P || String(doc.id).startsWith("cb-")) return null;
    const list = Object.entries(P).filter(([, x]) => Array.isArray(x.combo) && x.combo.includes(doc.id) && x.combo.every(i => P[i]));
    list.sort((a, b) => a[1].combo.length - b[1].combo.length || a[1].price - b[1].price);
    return list[0] || null;
  }
  // Tên ngân hàng nhận tiền theo mã BIN, để khách chuyển khoản tay được khi không quét được mã
  const BANKS = { "970422": "MB Bank (Quân đội)", "970418": "BIDV", "970416": "ACB", "970448": "OCB", "970436": "Vietcombank", "970415": "VietinBank", "970432": "VPBank", "970423": "TPBank", "970407": "Techcombank", "970405": "Agribank" };
  // Vẽ mã QR lớn, có viền trắng (thiếu viền thì ảnh lưu về máy nền tối sẽ không quét được), kèm số tiền và nội dung
  function qrPng(order) {
    if (!window.QRCode) return "";
    try {
      const tmp = document.createElement("div");
      new QRCode(tmp, { text: order.qrCode, width: 800, height: 800, colorDark: "#152033", correctLevel: QRCode.CorrectLevel.M });
      const src = tmp.querySelector("canvas"); if (!src) return "";
      const c = document.createElement("canvas"), g = c.getContext("2d"); c.width = 1000; c.height = 1070;
      g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(src, 100, 100, 800, 800);
      g.fillStyle = "#152033"; g.textAlign = "center"; g.font = "bold 58px Arial, sans-serif";
      g.fillText(vnd(order.amount) + " · " + order.description, 500, 1000, 940);
      return c.toDataURL("image/png");
    } catch { return ""; }
  }
  // Lưu ảnh QR: iPhone dùng bảng chia sẻ (Lưu hình ảnh); trình duyệt trong Zalo/Facebook/TikTok chặn tải về nên hướng dẫn nhấn giữ ảnh
  async function saveQr() {
    const im = document.querySelector("#payQr img"), tip = $("#payQrTip"); if (!im) return;
    const say = t => { if (tip) tip.innerHTML = t; };
    const hold = "👆 <b>Nhấn giữ vào ảnh mã QR</b> ở trên rồi chọn <b>Lưu ảnh</b>, hoặc chụp màn hình. Sau đó mở app ngân hàng, chọn quét mã từ ảnh.";
    const done = "✅ Lưu ảnh xong, bạn mở app ngân hàng, chọn quét QR rồi chọn ảnh vừa lưu.";
    const ua = navigator.userAgent, inApp = /FBAN|FBAV|FB_IAB|Instagram|Zalo|TikTok|musical_ly|BytedanceWebview|; wv\)/i.test(ua);
    if (!im.src.startsWith("data:") || inApp) { say(hold); return; }
    if (/iPhone|iPad|iPod/.test(ua)) {
      try {
        const bin = atob(im.src.split(",")[1]), u8 = Uint8Array.from(bin, ch => ch.charCodeAt(0));
        const f = new File([u8], "ma-qr-thanh-toan.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); say(done); return; }
      } catch (e) { if (e && e.name === "AbortError") return; }
      say(hold); return;
    }
    const a = document.createElement("a"); a.href = im.src; a.download = "ma-qr-thanh-toan.png"; document.body.appendChild(a); a.click(); a.remove();
    say(done);
  }
  async function copyText(b) {
    const old = b.textContent; let ok = false;
    try { await navigator.clipboard.writeText(b.dataset.cp); ok = true; } catch {
      const t = document.createElement("textarea"); t.value = b.dataset.cp; t.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.appendChild(t); t.select();
      try { ok = document.execCommand("copy"); } catch {} t.remove();
    }
    b.textContent = ok ? "Đã chép ✓" : "Chép tay nhé"; setTimeout(() => { b.textContent = old; }, 1800);
  }
  let timer = null;
  function closeModal() { const ov = $("#payOv"); if (ov) ov.style.display = "none"; clearInterval(timer); timer = null; pendingBar(true); }

  function showPaid(doc, info) {
    modal(`<div class="payok">✅</div><h3 style="text-align:center">Thanh toán thành công!</h3>
      <p class="sub" style="text-align:center">Cảm ơn bạn đã ủng hộ Kho Tiếng Anh Free.</p>
      <a class="paybtn" href="${esc(API + info.link)}" rel="nofollow" target="_blank">⬇ Bấm vào đây để tải tài liệu</a>
      ${info.orderCode ? `<form class="paymail" id="payMail"><label for="payMailI">${info.mail ? "📧 Link đang được gửi vào email của thầy cô" : "📧 Gửi link vào email để lưu lại (không bắt buộc)"}</label>
        <div><input id="payMailI" type="email" required maxlength="254" autocomplete="email" placeholder="email của thầy cô" value="${esc(info.mail || "")}"><button type="submit">${info.mail ? "Gửi lại" : "Gửi link"}</button></div>
        <p class="paynote" id="payMailT" role="status">${info.mail ? "Sau vài phút chưa thấy thư (xem cả mục Spam, Quảng cáo), thầy cô bấm Gửi lại." : "Email chỉ dùng để gửi link đơn này, không gửi quảng cáo."}</p></form>` : ""}
      <p class="paynote">💾 Bạn hãy <b>tải tài liệu về máy</b> để dùng lâu dài. Link đã được lưu trên trình duyệt này, quay lại trang tài liệu là thấy nút tải lại.</p>
      <p class="paynote">Gặp lỗi khi tải? Nhắn Zalo <a href="https://zalo.me/0388202311" target="_blank" rel="noopener">0388 202 311</a> kèm mã đơn <b>${esc(info.orderCode || "")}</b>.</p>`);
    const f = $("#payMail"); if (f) f.onsubmit = e => { e.preventDefault(); mailLink(f, info); };
  }

  // email điền trước khi thanh toán: lưu vào đơn, trả tiền xong máy chủ tự gửi link
  const MAIL_HINT = "Trả tiền xong link tự gửi vào đây. Không gửi quảng cáo.";
  let mailQ = Promise.resolve();
  function saveMail(order, i) {
    const email = i.value.trim(), t = $("#payMailBT");
    if (i.dataset.ok === email) return;
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { t.textContent = "⚠️ Email chưa đúng, thầy cô kiểm tra lại nhé."; return; }
    i.dataset.ok = email;
    mailQ = mailQ.then(async () => {
      let j = {};
      try { j = await (await fetch(API + "/api/order/" + order.orderCode + "/mailto", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, key: order.mailKey }) })).json(); } catch {}
      if (j.ok) { const all = store(); if (all._pending && all._pending.order && all._pending.order.orderCode === order.orderCode) { all._pending.mail = email; save(all); } }
      if (i.dataset.ok !== email) return;
      if (!j.ok) delete i.dataset.ok;
      t.textContent = !j.ok ? "⚠️ " + (j.message || "Chưa lưu được email. Thanh toán xong thầy cô vẫn nhận link ngay tại đây.") : email ? "✅ Đã lưu. Thanh toán xong, link tự gửi tới " + email + "." : MAIL_HINT;
    });
  }
  // gửi link của đơn đã thanh toán vào email khách tự nhập
  async function mailLink(f, info) {
    const i = f.querySelector("input"), b = f.querySelector("button"), t = $("#payMailT"), email = i.value.trim();
    b.disabled = true; b.textContent = "Đang gửi…";
    let j = {};
    try {
      j = await (await fetch(API + "/api/order/" + info.orderCode + "/email", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, link: info.link }) })).json();
    } catch {}
    b.disabled = false; b.textContent = j.ok ? "Gửi lại" : "Gửi link";
    t.textContent = j.ok ? "✅ Đã gửi link tới " + email + ". Chưa thấy thì thầy cô xem cả mục Spam hoặc Quảng cáo." : "⚠️ " + (j.message || "Chưa gửi được, thầy cô thử lại hoặc bấm nút tải ở trên.");
    if (j.ok) { try { window.gtag && gtag("event", "gui_link_email", { transaction_id: String(info.orderCode) }); } catch {} }
  }

  function poll(doc, order, prod, created) {
    clearInterval(timer);
    const t0 = Date.now(), c0 = created || t0, until = c0 + (order.expiresInSec || 900) * 1000;
    const tick = async () => {
      if (Date.now() - c0 >= REMIND_MS && !$("#payRemind")) { const w = $("#payWait"); if (w && prod) remindIn(w, doc, prod, order); }
      const cd = $("#payCd");
      if (cd) { const s = Math.max(0, Math.round((until - Date.now()) / 1000)); cd.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
      if (Date.now() > until + 60000) { clearInterval(timer); const w = $("#payWait"); if (w) renew(w, doc, prod); return; }
      if ((Date.now() - t0) % 3000 > 1000) return;
      try {
        const r = await fetch(API + "/api/order/" + order.orderCode, { cache: "no-store" });
        const j = await r.json();
        if (j.status === "PAID") {
          clearInterval(timer);
          const all = store(); all[doc.id] = { link: j.link, exp: j.exp, orderCode: order.orderCode, maxDownloads: j.maxDownloads, mail: all._pending && all._pending.order && all._pending.order.orderCode === order.orderCode ? all._pending.mail : "" }; delete all["_pending"]; save(all);
          try { window.gtag && gtag("event", "mua_tai_lieu", { value: order.amount, currency: "VND", page_location: location.href });
            window.gtag && gtag("event", "purchase", { transaction_id: String(order.orderCode), value: order.amount, currency: "VND", items: [{ item_id: String(doc.id), item_name: doc.title || (prod && (prod.title || prod.name)) || String(doc.id), item_category: String(doc.id).startsWith("cb-") ? "combo" : "le", price: order.amount, quantity: 1 }] }); } catch {}
          showPaid(doc, all[doc.id]); markBought(doc);
          hideBar();
        } else if (j.status === "CANCELLED" || j.status === "EXPIRED") {
          clearInterval(timer); const w = $("#payWait"); if (w) renew(w, doc, prod);
        }
      } catch {}
    };
    timer = setInterval(tick, 1000); tick();
  }

  function renew(w, doc, prod) {
    w.innerHTML = 'Mã QR này đã hết hạn, đơn chưa được thanh toán.';
    const old = $("#payRemind"); if (old) old.remove();
    if (!prod) return;
    const pend = store()._pending;
    const b = document.createElement("button"); b.className = "paybtn"; b.type = "button"; b.textContent = "🔄 Thanh toán lại (tạo mã QR mới)";
    b.onclick = () => buy(doc, prod, pend && pend.order && pend.order.orderCode); w.insertAdjacentElement("afterend", b);
  }
  // sau 10 phút chưa trả: nhắc nhẹ ngay trong khung, kèm nút thanh toán lại
  const REMIND_MS = 10 * 60000;
  function remindIn(w, doc, prod, order) {
    w.insertAdjacentHTML("afterend", `<div class="payremind" id="payRemind">⏰ Đơn của bạn chưa được thanh toán. Nếu quét mã bị lỗi hoặc app ngân hàng báo mã không hợp lệ, bấm nút dưới để tạo mã mới cho đúng tài liệu này.<button class="paybtn" type="button">🔄 Thanh toán lại</button></div>`);
    $("#payRemind button").onclick = () => buy(doc, prod, order.orderCode);
  }

  // thanh nhắc ở cuối trang khi còn đơn chưa thanh toán (không che nội dung, có nút đóng)
  function hideBar() { const b = $("#payBar"); if (b) b.remove(); }
  let barTimer = null;
  async function pendingBar(force) {
    const pend = store()._pending;
    if (!pend || !pend.order || pend.closed || Date.now() - pend.t > 24 * 3600000) return;
    if ($("#payOv") && $("#payOv").style.display !== "none") return;
    let st = null;
    try { st = await (await fetch(API + "/api/order/" + pend.order.orderCode, { cache: "no-store" })).json(); } catch {}
    const P = await getProducts(), prod = P[pend.docId];
    const doc = { id: pend.docId, title: pend.title || (prod && (prod.title || prod.name)) || "" };
    if (st && st.status === "PAID") {
      const all = store(); all[doc.id] = { link: st.link, exp: st.exp, orderCode: pend.order.orderCode, maxDownloads: st.maxDownloads, mail: pend.mail }; delete all._pending; save(all);
      showPaid(doc, all[doc.id]); return;
    }
    if (!prod) return;
    const live = st && st.status === "PENDING" && Date.now() < pend.t + (pend.order.expiresInSec || 900) * 1000;
    if (!live && !force && Date.now() - pend.t < REMIND_MS) return;
    if (($("#payOv") && $("#payOv").style.display !== "none") || (store()._pending || {}).t !== pend.t) return; // khách đã mở lại khung QR trong lúc chờ
    hideBar();
    const bar = document.createElement("div"); bar.id = "payBar"; bar.className = "paybar";
    bar.innerHTML = `<button class="x" aria-label="Đóng">×</button>⏰ Bạn có đơn <b>chưa thanh toán</b>: ${esc(doc.title || "tài liệu")} – <b>${vnd(pend.order.amount)}</b>.<br>` +
      (live ? `<button class="paybtn" type="button" data-a="open">Tiếp tục thanh toán</button>` : "") +
      `<button class="paybtn${live ? " alt" : ""}" type="button" data-a="retry">🔄 Thanh toán lại</button>`;
    document.body.appendChild(bar);
    bar.querySelector(".x").onclick = () => { const all = store(); if (all._pending) { all._pending.closed = 1; save(all); } hideBar(); };
    bar.querySelectorAll("[data-a]").forEach(b => b.onclick = () => {
      if (b.dataset.a === "open") { hideBar(); showOrder(doc, prod, pend.order, pend.t); }
      else buy(doc, prod, pend.order.orderCode);
    });
  }
  function scheduleBar() {
    clearTimeout(barTimer);
    const pend = store()._pending; if (!pend || !pend.order || pend.closed) return;
    const wait = pend.t + REMIND_MS - Date.now();
    barTimer = setTimeout(() => pendingBar(true), Math.max(0, wait));
  }
  async function buy(doc, prod, retryOf) {
    hideBar();
    modal(`<h3>Đang tạo mã thanh toán…</h3><div class="paywait"><i></i>Vui lòng đợi vài giây</div>`);
    // còn mã cũ chưa trả của đúng tài liệu này (còn ít nhất 5 phút) thì mở lại, không tạo đơn trùng
    const pv = store()._pending;
    if (!retryOf && pv && pv.order && pv.docId === doc.id && Number(pv.order.amount) === Number(prod.price) && Date.now() < pv.t + ((pv.order.expiresInSec || 900) - 300) * 1000) {
      let s0 = null; try { s0 = await (await fetch(API + "/api/order/" + pv.order.orderCode, { cache: "no-store" })).json(); } catch {}
      if (s0 && (s0.status === "PENDING" || s0.status === "PAID")) {
        if (pv.closed) { const a = store(); delete a._pending.closed; save(a); }
        showOrder(doc, prod, pv.order, pv.t); return; // nếu đã trả tiền, lần kiểm tra đầu tiên sẽ hiện link tải ngay
      }
    }
    let order;
    try {
      const body = { docId: doc.id, path: location.pathname.startsWith("/tai-lieu/") ? location.pathname : "/" };
      if (retryOf) body.retryOf = retryOf;
      const r = await fetch(API + "/api/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      order = await r.json();
      if (!r.ok || !order.qrCode) throw new Error(order.message || "Lỗi tạo đơn");
    } catch (e) {
      if (e && e.name === "TypeError") { modal(`<h3>Chưa kết nối được cổng thanh toán</h3><p class="sub">${BLOCKED}</p>`); return; }
      modal(`<h3>Chưa tạo được mã thanh toán</h3><p class="sub">${esc(e.message)}. Bạn thử lại sau ít phút, hoặc nhắn Zalo <a href="https://zalo.me/0388202311" target="_blank" rel="noopener">0388 202 311</a>.</p>`);
      return;
    }
    const all = store(); all._pending = { docId: doc.id, title: doc.title || prod.title || prod.name || "", order, t: Date.now(), mail: (all._pending || {}).mail || "" }; save(all);
    if (retryOf) { try { window.gtag && gtag("event", "thanh_toan_lai", { value: order.amount, currency: "VND", item_id: String(doc.id) }); } catch {} }
    try { window.gtag && gtag("event", "begin_checkout", { value: order.amount, currency: "VND", items: [{ item_id: String(doc.id), item_name: doc.title || prod.title || prod.name || String(doc.id), price: order.amount, quantity: 1 }] }); } catch {}
    showOrder(doc, prod, order, Date.now());
  }
  // hiện lại khung QR của một đơn (đơn mới tạo hoặc đơn còn hạn đang chờ)
  function showOrder(doc, prod, order, t0) {
    prod = prod || {};
    const mob = isMobile();
    const P = products || {}, bc = bestCombo(doc, P);
    const cp = v => ` <button class="paycp" type="button" data-cp="${esc(v)}">Chép</button>`;
    let bump = "";
    if (bc) {
      const [cid, x] = bc, extra = Number(x.price) - Number(order.amount);
      const sum = x.combo.reduce((t, i) => t + Number(P[i].price || 0), 0);
      if (extra > 0) bump = `<div class="paycb" id="payBump"><h4>💡 Thêm ${vnd(extra)} để lấy trọn combo ${x.combo.length} bộ</h4><div class="paynote" style="margin:0 0 6px">${esc(x.title)}${sum > x.price ? ` · <span class="old">${vnd(sum)}</span> <b style="color:#16a34a">(-${Math.round((1 - x.price / sum) * 100)}%)</b>` : ""}</div><button class="paybtn" type="button" data-bump="${esc(cid)}">🛒 Đổi sang combo – ${vnd(x.price)}</button></div>`;
    }
    const mobBtns = mob && order.checkoutUrl ? `<a class="paybtn" href="${esc(order.checkoutUrl)}" target="_blank" rel="noopener">📱 Mở app ngân hàng để thanh toán</a>
      <p class="paynote" style="text-align:center;margin-top:0">Hoặc lưu ảnh mã QR bên dưới, rồi mở app ngân hàng chọn quét ảnh.</p>` : "";
    modal(`<h3>Mua trọn bộ tài liệu – ${vnd(order.amount)}</h3>
      <p class="sub">${esc(doc.title || prod.name)}</p>
      ${order.mailKey ? `<div class="paymail"><label for="payMailB">📧 Email nhận link tài liệu (không bắt buộc)</label>
        <div><input id="payMailB" type="email" maxlength="254" autocomplete="email" placeholder="email của thầy cô" value="${esc((store()._pending || {}).mail || "")}"></div>
        <p class="paynote" id="payMailBT" role="status">${MAIL_HINT}</p></div>` : ""}
      ${mobBtns}
      <div class="payqr" id="payQr"></div>
      ${mob ? `<button class="paybtn alt" type="button" id="paySaveQr">⬇ Lưu ảnh mã QR</button><p class="paynote" id="payQrTip" style="text-align:center"></p>` : ""}
      <div class="payrows">
        <div><span>Số tiền</span><b>${vnd(order.amount)}${cp(order.amount)}</b></div>
        <div><span>Nội dung</span><b>${esc(order.description)}${cp(order.description)}</b></div>
        ${BANKS[order.bin] ? `<div><span>Ngân hàng</span><b>${esc(BANKS[order.bin])}</b></div>` : ""}
        <div><span>Tài khoản</span><b>${esc(order.accountNumber || "")}${order.accountNumber ? cp(order.accountNumber) : ""}</b></div>
        <div><span>Chủ tài khoản</span><b>${esc(order.accountName || "")}</b></div>
      </div>
      <div class="paywait" id="payWait"><i></i>Đang chờ thanh toán… <span id="payCd"></span></div>
      <p class="paynote">Mở app ngân hàng bất kỳ, quét mã QR. Số tiền và nội dung đã điền sẵn, <b>đừng sửa nội dung</b>. Chuyển xong, link tải tự hiện ra sau vài giây.</p>
      ${!mob && order.checkoutUrl ? `<a class="paybtn alt" href="${esc(order.checkoutUrl)}" target="_blank" rel="noopener">Mở trang thanh toán (trên điện thoại)</a>` : ""}
      ${bump}
      <p class="payhelp">💬 Khó thanh toán hoặc muốn chuyển khoản trực tiếp? Nhắn Zalo <a href="https://zalo.me/0388202311" target="_blank" rel="noopener"><b>0388 202 311</b></a>, gửi tài liệu ngay.</p>`);
    const box = $("#payQr");
    const png = qrPng(order);
    if (png) box.innerHTML = `<img alt="Mã QR thanh toán ${vnd(order.amount)}" width="252" height="270" src="${png}">`;
    else if (window.QRCode) new QRCode(box, { text: order.qrCode, width: 220, height: 220, colorDark: "#152033", correctLevel: QRCode.CorrectLevel.M });
    else box.innerHTML = `<img alt="Mã QR thanh toán" width="220" height="220" src="https://img.vietqr.io/image/${esc(order.bin)}-${esc(order.accountNumber)}-qr_only.png?amount=${order.amount}&addInfo=${encodeURIComponent(order.description)}">`;
    const sq = $("#paySaveQr"); if (sq) sq.onclick = saveQr;
    document.querySelectorAll("#payOv [data-cp]").forEach(b => b.onclick = () => copyText(b));
    const bb = document.querySelector("[data-bump]");
    if (bb) bb.onclick = () => { const cid = bb.dataset.bump, x = P[cid]; try { window.gtag && gtag("event", "nang_cap_combo", { combo_id: cid, page_location: location.href }); } catch {} buy({ id: cid, title: x.title }, x); };
    const mi = $("#payMailB");
    if (mi) {
      let w = null; const go = () => { clearTimeout(w); saveMail(order, mi); };
      mi.oninput = () => { clearTimeout(w); w = setTimeout(go, 1200); }; mi.onchange = go;
      if (mi.value) go();
    }
    poll(doc, order, prod, t0);
  }

  function markBought(doc) {
    if (String(doc.id).startsWith("cb-")) return;
    const v = store()[doc.id];
    const ok = v && v.exp > Date.now();
    document.querySelectorAll("#view [data-paybuy]").forEach(b => {
      b.innerHTML = ok ? `⬇ Mở lại link tài liệu đã mua<small>Nhớ tải về máy để dùng lâu dài</small>`
                       : b.dataset.label;
    });
  }

  async function apply(doc) {
    if (!doc) return;
    const P = await getProducts(), prod = P[doc.id];
    if (!prod) return;
    document.title = document.title.replace(/\s–\s(Tải )?[Mm]iễn phí.*$/, " – Trọn bộ đầy đủ");
    const label = `🔒 Mua trọn bộ – ${vnd(prod.price)}<small>Quét QR, nhận link tải ngay</small>`;
    document.querySelectorAll("#view [data-dl]").forEach(b => {
      const nb = b.cloneNode(false); nb.removeAttribute("data-dl"); nb.dataset.paybuy = "1"; nb.dataset.label = label; nb.innerHTML = label;
      nb.onclick = () => { const v = store()[doc.id]; if (v && v.exp > Date.now()) showPaid(doc, v); else buy(doc, prod); };
      b.replaceWith(nb);
      const bc = bestCombo(doc, P);
      if (bc && !nb.parentElement.querySelector(".paycbq")) {
        const [cid, x] = bc, sum = x.combo.reduce((t, i) => t + Number(P[i].price || 0), 0), save$ = sum - Number(x.price);
        const cdoc = { id: cid, title: x.title }, q = document.createElement("button");
        q.type = "button"; q.className = "paycbq";
        const own = store()[cid];
        q.innerHTML = own && own.exp > Date.now() ? `⬇ Mở lại link combo đã mua<small>${esc(x.title)}</small>`
          : `<span>🛒 Mua cả ${x.combo.length} bộ – ${vnd(x.price)}${save$ > 0 ? ` <b>(tiết kiệm ${vnd(save$)})</b>` : ""}</span><small>${esc(x.title)}</small>`;
        q.onclick = () => { try { window.gtag && gtag("event", "chon_combo_canh_nut_mua", { combo_id: cid, page_location: location.href }); } catch {}
          const w = store()[cid]; if (w && w.exp > Date.now()) showPaid(cdoc, w); else buy(cdoc, x); };
        nb.insertAdjacentElement("afterend", q);
      }
      if (!nb.parentElement.querySelector(".payguide")) nb.insertAdjacentHTML("beforebegin", `<div class="payguide"><b class="t">📌 Hướng dẫn mua tài liệu</b><ol>
        <li>Bấm nút <b>“Mua trọn bộ”</b> bên dưới để tạo mã QR thanh toán.</li>
        <li>Mở app ngân hàng bất kỳ, quét mã QR. Số tiền và nội dung đã điền sẵn.</li>
        <li>Chuyển khoản xong, link tải hiện ngay trên trang sau vài giây.</li></ol>
        <p>✅ Tài liệu đã có sẵn đầy đủ. Mua xong là tải về dùng được ngay.</p></div>`);
      if (prod.demo) {
        const db = document.createElement("button"); db.className = nb.className + " paydemo"; db.type = "button";
        db.innerHTML = `⬇ Tải bản DEMO miễn phí<small>${esc(prod.demoLabel || "Xem trước một phần bộ tài liệu")}</small>`;
        db.onclick = () => window.open(prod.demo, "_blank", "noopener");
        (nb.parentElement.querySelector(".paycbq") || nb).insertAdjacentElement("afterend", db);
      }
      const box = nb.parentElement;
      if (box) {
        box.querySelectorAll("h3").forEach(h => { if (/Tải về miễn phí/.test(h.textContent)) h.textContent = "Mua tài liệu"; });
        box.querySelectorAll(".mini").forEach(m => m.style.display = "none");
        if (!box.querySelector(".paylock")) (box.querySelector(".paydemo") || box.querySelector(".paycbq") || nb).insertAdjacentHTML("afterend", `<div class="paylock">Đây là bộ tài liệu ${/^btbt2026-/.test(window.__DOC || "") ? "" : "tự soạn "}có thu phí ${vnd(prod.price)}/lượt mua. Phần lớn tài liệu khác trên web vẫn <b>tải miễn phí</b>.</div>`);
      }
    });
    extras(doc, prod, P);
    demoView(doc, prod);
    document.querySelectorAll('#view a[href*="drive.google.com"]').forEach(a => { a.removeAttribute("href"); a.removeAttribute("target"); a.style.pointerEvents = "none"; });
    markBought(doc);
    // quay lại từ trang thanh toán (?don=...) hoặc đơn đang chờ
    const pend = store()._pending, q = new URLSearchParams(location.search).get("don");
    if (pend && (pend.docId === doc.id || ((P[pend.docId] || {}).combo || []).includes(doc.id)) && Date.now() - pend.t < 35 * 60000 && (q || !$("#payOv"))) {
      if (q && String(pend.order.orderCode) === q) { modal(`<h3>Đang kiểm tra thanh toán…</h3><div class="paywait" id="payWait"><i></i>Vui lòng đợi <span id="payCd"></span></div>`); poll(pend.docId === doc.id ? doc : { id: pend.docId, title: (P[pend.docId] || {}).title }, pend.order, P[pend.docId], pend.t); }
    }
  }

  // Khung xem demo ngay trên trang: /demos.json = {mã sản phẩm: [[[id file, tên]…], [[id mp3, tên]…]]}.
  // Bộ chưa có trong demos.json thì hiện danh sách tệp của thư mục DEMO.
  let demosP;
  async function demoView(doc, prod) {
    if (!prod.demo) return;
    demosP = demosP || fetch("/demos.json?v=" + Math.floor(Date.now() / 600000)).then(r => r.ok ? r.json() : {}).catch(() => ({}));
    const it = (await demosP)[doc.id], intro = document.querySelector("#view .panel.intro");
    if (!intro || !document.querySelector("#view [data-paybuy]") || document.querySelector("#view .paydv")) return;
    const file = id => "https://drive.google.com/file/d/" + encodeURIComponent(id) + "/preview";
    let tabs = [];
    if (it) tabs = it[0].map(([id, n]) => ["📄 " + n, file(id)]).concat(it[1].map(([id, n]) => ["🎧 " + n, file(id), 1]));
    else {
      const m = /\/(folders|d)\/([\w-]+)/.exec(prod.demo); if (!m) return;
      tabs = [["📄 Bản xem thử", m[1] === "d" ? file(m[2]) : "https://drive.google.com/embeddedfolderview?id=" + m[2] + "#list"]];
    }
    if (!tabs.length) return;
    const box = document.createElement("div"); box.className = "panel paydv";
    box.innerHTML = `<h3>👁 Xem thử tài liệu (DEMO)</h3><div class="dvt">${tabs.map((t, i) => `<button type="button" data-i="${i}">${esc(t[0])}</button>`).join("")}</div>
      <iframe loading="lazy" allowfullscreen title="Xem thử tài liệu"></iframe>
      <small>Đây là bản xem thử một phần. Khung chưa hiện? <a href="${esc(prod.demo)}" target="_blank" rel="noopener nofollow">Mở demo trên Google Drive ↗</a></small>`;
    const fr = box.querySelector("iframe");
    const pick = i => { fr.src = tabs[i][1]; fr.classList.toggle("au", !!tabs[i][2]); box.querySelectorAll("button").forEach((b, j) => b.classList.toggle("on", i === j)); };
    box.querySelectorAll("button").forEach((b, i) => { b.onclick = () => pick(i); });
    if (tabs.length < 2) box.querySelector(".dvt").style.display = "none";
    pick(0);
    intro.insertAdjacentElement("beforebegin", box);
  }

  function extras(doc, prod, P) {
    const nb = document.querySelector("#view [data-paybuy]"); if (!nb || document.querySelector("#view .payinfo")) return;
    const e = ((window.__PVJ || {})[doc.id] || {}).e || {};
    const parts = [];
    if (e.docx) parts.push(`<b>${e.docx}</b> file Word`); if (e.pdf) parts.push(`<b>${e.pdf}</b> file PDF`);
    if (e.mp3) parts.push(`<b>${e.mp3}</b> file nghe MP3`); if (e.pptx) parts.push(`<b>${e.pptx}</b> bài PowerPoint`); if (e.zip) parts.push(`<b>${e.zip}</b> file nén`);
    let html = "";
    if (parts.length) html += `📦 Trọn bộ gồm: ${parts.join(" · ")}`;
    if (prod.sold >= 2) html += `${html ? "<br>" : ""}<span class="paysold">🔥 ${prod.sold} thầy cô đã mua bộ này</span>`;
    const km = ((window.__PVJ || {})[doc.id] || {}).km;
    if (km && !nb.parentElement.querySelector(".paygift")) nb.insertAdjacentHTML("afterend", `<div class="paygift">🎁 <b>Tặng kèm 2 bộ</b>: ${esc(km)}</div>`);
    const anchor = nb.parentElement.querySelector(".paylock") || nb.parentElement.querySelector(".paycbq") || nb;
    if (html) anchor.insertAdjacentHTML("afterend", `<div class="payinfo">${html}</div>`);
    const tail = nb.parentElement.querySelector(".payinfo") || anchor;
    if (Array.isArray(prod.au) && prod.au.length) tail.insertAdjacentHTML("afterend", `<div class="payau"><b>🎧 ${esc(prod.auLabel || "Nghe thử file nghe Đề 01")}</b>${prod.au.slice(0, 3).map(id => `<iframe loading="lazy" src="https://drive.google.com/file/d/${esc(id)}/preview" title="Nghe thử"></iframe>`).join("")}</div>`);
    const bx = (((window.__PVJ || {}).__box || {})[((window.__PVJ || {})[doc.id] || {}).bx] || [])[1];
    if (bx) tail.insertAdjacentHTML("afterend", `<div class="payinfo cbcam">${bx}</div>`);
    // combo tiết kiệm có chứa bộ này
    const combos = Object.entries(P).filter(([, x]) => Array.isArray(x.combo) && x.combo.includes(doc.id) && x.combo.every(i => P[i]));
    combos.sort((a, b) => a[1].combo.length - b[1].combo.length);
    const nAll = combos.length; if (combos.length > 2) combos.splice(1, combos.length - 2);
    let last = nb.parentElement.querySelector(".payau") || nb.parentElement.querySelector(".payinfo") || anchor;
    combos.forEach(([cid, x]) => {
      const sum = x.combo.reduce((t, i) => t + Number(P[i].price || 0), 0);
      const names = x.combo.map(i => { const d = (typeof DOCS !== "undefined" && DOCS.find(z => z.id === i)) || {}; return `<li>${esc(d.title || P[i].demoLabel || "Bộ tài liệu")}</li>`; }).slice(0, 5).join("") + (x.combo.length > 5 ? `<li>… và ${x.combo.length - 5} bộ khác</li>` : "");
      const box = document.createElement("div"); box.className = "paycb";
      box.innerHTML = `<h4>💰 Tiết kiệm hơn: ${esc(x.title)}</h4><div><b style="color:#b45309;font-size:17px">${vnd(x.price)}</b>${sum > x.price ? `<span class="old">${vnd(sum)}</span> <b style="color:#16a34a">(-${Math.round((1 - x.price / sum) * 100)}%)</b>` : ""}</div><ul>${names}</ul>`;
      const b = document.createElement("button"); b.className = "paybtn"; b.type = "button";
      const cdoc = { id: cid, title: x.title };
      const v = store()[cid];
      b.innerHTML = v && v.exp > Date.now() ? "⬇ Mở lại link combo đã mua" : `🛒 Mua combo – ${vnd(x.price)}`;
      b.onclick = () => { const w = store()[cid]; if (w && w.exp > Date.now()) showPaid(cdoc, w); else buy(cdoc, x); };
      box.appendChild(b); last.insertAdjacentElement("afterend", box); last = box;
    });
    if (combos.length) last.insertAdjacentHTML("afterend", `<p class="paynote" style="text-align:center"><a href="/combo">💰 ${nAll > 2 ? "Còn " + (nAll - 2) + " combo khác có bộ này – xem" : "Xem"} tất cả combo tiết kiệm →</a></p>`);
  }

  function currentDoc() {
    const id = window.__DOC; if (!id || typeof DOCS === "undefined") return null;
    return DOCS.find(x => x.id === id) || null;
  }
  if (typeof viewDoc === "function") {
    const orig = viewDoc;
    viewDoc = function (d) { const r = orig.apply(this, arguments); setTimeout(() => apply(d), 0); return r; };
  }
  // dùng cho trang /combo
  window.KTA = {
    products: getProducts,
    buyCombo: async (cid) => { const P = await getProducts(), x = P[cid]; if (!x) { modal(`<h3>Combo tạm chưa mở bán</h3><p class="sub">Bạn thử tải lại trang hoặc nhắn Zalo <a href="https://zalo.me/0388202311" target="_blank" rel="noopener">0388 202 311</a>.</p>`); return; }
      const cdoc = { id: cid, title: x.title }, v = store()[cid]; if (v && v.exp > Date.now()) showPaid(cdoc, v); else buy(cdoc, x); },
    bought: cid => { const v = store()[cid]; return !!(v && v.exp > Date.now()); }
  };
  document.dispatchEvent(new Event("kta-ready"));
  // quay lại từ trang thanh toán, cả combo và bộ lẻ (payOS trả về trang chủ hoặc /combo)
  (async () => { const pend = store()._pending, q = new URLSearchParams(location.search).get("don");
    if (pend && q && String(pend.order.orderCode) === q && !location.pathname.startsWith("/tai-lieu/")) {
      const P = await getProducts(); modal(`<h3>Đang kiểm tra thanh toán…</h3><div class="paywait" id="payWait"><i></i>Vui lòng đợi <span id="payCd"></span></div>`);
      poll({ id: pend.docId, title: pend.title || (P[pend.docId] || {}).title }, pend.order, P[pend.docId], pend.t); return; }
    if (!q) { pendingBar(false); scheduleBar(); } })();
  apply(currentDoc());
})();
