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

  const css = `.payov{position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px}
  .paybox{background:#fff;border-radius:18px;max-width:420px;width:100%;max-height:94vh;overflow:auto;padding:22px 22px 18px;box-shadow:0 20px 60px rgba(0,0,0,.25);position:relative;font-size:15px;line-height:1.5}
  .paybox h3{margin:0 0 4px;font-size:19px}.paybox .sub{color:#64748b;margin:0 0 14px;font-size:14px}
  .paybox .x{position:absolute;right:12px;top:10px;border:0;background:none;font-size:22px;cursor:pointer;color:#64748b}
  .payqr{display:flex;justify-content:center;padding:10px;border:1px solid #e2e8f0;border-radius:14px;margin:6px 0 12px}
  .payrows div{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px dashed #e2e8f0}.payrows span{color:#64748b}
  .payrows b{text-align:right}.paywait{display:flex;align-items:center;gap:8px;justify-content:center;margin:12px 0 4px;color:#0f766e;font-weight:600}
  .paywait i{width:14px;height:14px;border:2px solid #99f6e4;border-top-color:#0f766e;border-radius:50%;animation:payspin 1s linear infinite}
  @keyframes payspin{to{transform:rotate(360deg)}}
  .paybtn{display:block;text-align:center;background:#16a34a;color:#fff!important;border-radius:12px;padding:13px;font-weight:700;text-decoration:none;margin:12px 0 6px;border:0;width:100%;font-size:16px;cursor:pointer}
  .paydemo{background:#fff!important;color:#15803d!important;border:2px solid #16a34a!important;margin-top:8px!important}.paybtn.alt{background:#eef2ff;color:#3730a3!important}.paynote{font-size:13px;color:#64748b;margin:6px 0 0}
  .payhelp{font-size:13.5px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:8px 12px;margin:10px 0 0;color:#166534}.payinfo{margin:10px 0;padding:10px 12px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;font-size:14px;line-height:1.55}.payinfo b{color:#0f172a}.paysold{color:#c2410c;font-weight:700}.paycb{margin:12px 0;padding:12px;border:2px dashed #f59e0b;border-radius:14px;background:#fffbeb}.paycb h4{margin:0 0 6px;font-size:15px}.paycb .old{text-decoration:line-through;color:#94a3b8;font-weight:400;margin-left:6px}.paycb ul{margin:4px 0 8px 18px;padding:0;font-size:13.5px}.paycb .paybtn{background:#f59e0b;margin:6px 0 0}.payau{margin:10px 0}.payau iframe{width:100%;height:90px;border:0;border-radius:10px;background:#f1f5f9}.payok{font-size:44px;text-align:center;margin:4px 0}.paylock{font-size:13px;color:#b45309;background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:8px 12px;margin:10px 0}`;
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
  function saveQr() {
    const box = $("#payQr"); if (!box) return;
    const c = box.querySelector("canvas"), im = box.querySelector("img");
    const url = c ? c.toDataURL("image/png") : im && im.src; if (!url) return;
    const a = document.createElement("a"); a.href = url; a.download = "ma-qr-thanh-toan.png"; document.body.appendChild(a); a.click(); a.remove();
  }
  let timer = null;
  function closeModal() { const ov = $("#payOv"); if (ov) ov.style.display = "none"; clearInterval(timer); timer = null; }

  function showPaid(doc, info) {
    const left = Math.max(0, Math.round((info.exp - Date.now()) / 3600000));
    modal(`<div class="payok">✅</div><h3 style="text-align:center">Thanh toán thành công!</h3>
      <p class="sub" style="text-align:center">Cảm ơn bạn đã ủng hộ Kho Tiếng Anh Free.</p>
      <a class="paybtn" href="${esc(API + info.link)}" rel="nofollow" target="_blank">⬇ Mở link tải tài liệu</a>
      <p class="paynote">Link dùng được khoảng <b>${left} giờ${left >= 48 ? " (" + Math.round(left / 24) + " ngày)" : ""}</b>, tối đa <b>${info.maxDownloads || 5} lần tải</b>. Link đã được lưu trên trình duyệt này, quay lại trang tài liệu là thấy nút tải lại.</p>
      <p class="paynote">Gặp lỗi khi tải? Nhắn Zalo <a href="https://zalo.me/0388202311" target="_blank" rel="noopener">0388 202 311</a> kèm mã đơn <b>${esc(info.orderCode || "")}</b>.</p>`);
  }

  function poll(doc, order, prod) {
    clearInterval(timer);
    const t0 = Date.now(), until = t0 + (order.expiresInSec || 900) * 1000;
    const tick = async () => {
      const cd = $("#payCd");
      if (cd) { const s = Math.max(0, Math.round((until - Date.now()) / 1000)); cd.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
      if (Date.now() > until + 60000) { clearInterval(timer); const w = $("#payWait"); if (w) renew(w, doc, prod); return; }
      if ((Date.now() - t0) % 3000 > 1000) return;
      try {
        const r = await fetch(API + "/api/order/" + order.orderCode, { cache: "no-store" });
        const j = await r.json();
        if (j.status === "PAID") {
          clearInterval(timer);
          const all = store(); all[doc.id] = { link: j.link, exp: j.exp, orderCode: order.orderCode, maxDownloads: j.maxDownloads }; delete all["_pending"]; save(all);
          try { window.gtag && gtag("event", "mua_tai_lieu", { value: order.amount, currency: "VND", page_location: location.href });
            window.gtag && gtag("event", "purchase", { transaction_id: String(order.orderCode), value: order.amount, currency: "VND", items: [{ item_id: String(doc.id), item_name: doc.title || (prod && (prod.title || prod.name)) || String(doc.id), item_category: String(doc.id).startsWith("cb-") ? "combo" : "le", price: order.amount, quantity: 1 }] }); } catch {}
          showPaid(doc, all[doc.id]); markBought(doc);
        } else if (j.status === "CANCELLED" || j.status === "EXPIRED") {
          clearInterval(timer); const w = $("#payWait"); if (w) renew(w, doc, prod);
        }
      } catch {}
    };
    timer = setInterval(tick, 1000); tick();
  }

  function renew(w, doc, prod) {
    w.innerHTML = 'Mã QR đã hết hạn.';
    if (!prod) return;
    const b = document.createElement("button"); b.className = "paybtn"; b.type = "button"; b.textContent = "🔄 Tạo mã QR mới";
    b.onclick = () => buy(doc, prod); w.insertAdjacentElement("afterend", b);
  }
  async function buy(doc, prod) {
    modal(`<h3>Đang tạo mã thanh toán…</h3><div class="paywait"><i></i>Vui lòng đợi vài giây</div>`);
    let order;
    try {
      const r = await fetch(API + "/api/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ docId: doc.id, path: location.pathname.startsWith("/tai-lieu/") ? location.pathname : "/" }) });
      order = await r.json();
      if (!r.ok || !order.qrCode) throw new Error(order.message || "Lỗi tạo đơn");
    } catch (e) {
      if (e && e.name === "TypeError") { modal(`<h3>Chưa kết nối được cổng thanh toán</h3><p class="sub">${BLOCKED}</p>`); return; }
      modal(`<h3>Chưa tạo được mã thanh toán</h3><p class="sub">${esc(e.message)}. Bạn thử lại sau ít phút, hoặc nhắn Zalo <a href="https://zalo.me/0388202311" target="_blank" rel="noopener">0388 202 311</a>.</p>`);
      return;
    }
    const all = store(); all._pending = { docId: doc.id, order, t: Date.now() }; save(all);
    try { window.gtag && gtag("event", "begin_checkout", { value: order.amount, currency: "VND", items: [{ item_id: String(doc.id), item_name: doc.title || prod.title || prod.name || String(doc.id), price: order.amount, quantity: 1 }] }); } catch {}
    const mob = isMobile();
    const P = products || {}, bc = bestCombo(doc, P);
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
      ${mobBtns}
      <div class="payqr" id="payQr"></div>
      ${mob ? `<button class="paybtn alt" type="button" id="paySaveQr">⬇ Lưu ảnh mã QR</button>` : ""}
      <div class="payrows">
        <div><span>Số tiền</span><b>${vnd(order.amount)}</b></div>
        <div><span>Nội dung</span><b>${esc(order.description)}</b></div>
        <div><span>Tài khoản</span><b>${esc(order.accountNumber || "")}</b></div>
        <div><span>Chủ tài khoản</span><b>${esc(order.accountName || "")}</b></div>
      </div>
      <div class="paywait" id="payWait"><i></i>Đang chờ thanh toán… <span id="payCd"></span></div>
      <p class="paynote">Mở app ngân hàng bất kỳ, quét mã QR. Số tiền và nội dung đã điền sẵn, <b>đừng sửa nội dung</b>. Chuyển xong, link tải tự hiện ra sau vài giây.</p>
      ${!mob && order.checkoutUrl ? `<a class="paybtn alt" href="${esc(order.checkoutUrl)}" target="_blank" rel="noopener">Mở trang thanh toán (trên điện thoại)</a>` : ""}
      ${bump}
      <p class="payhelp">💬 Khó thanh toán hoặc muốn chuyển khoản trực tiếp? Nhắn Zalo <a href="https://zalo.me/0388202311" target="_blank" rel="noopener"><b>0388 202 311</b></a>, gửi tài liệu ngay.</p>`);
    const box = $("#payQr");
    if (window.QRCode) new QRCode(box, { text: order.qrCode, width: 220, height: 220, colorDark: "#152033", correctLevel: QRCode.CorrectLevel.M });
    else box.innerHTML = `<img alt="Mã QR thanh toán" width="220" height="220" src="https://img.vietqr.io/image/${esc(order.bin)}-${esc(order.accountNumber)}-qr_only.png?amount=${order.amount}&addInfo=${encodeURIComponent(order.description)}">`;
    const sq = $("#paySaveQr"); if (sq) sq.onclick = saveQr;
    const bb = document.querySelector("[data-bump]");
    if (bb) bb.onclick = () => { const cid = bb.dataset.bump, x = P[cid]; try { window.gtag && gtag("event", "nang_cap_combo", { combo_id: cid, page_location: location.href }); } catch {} buy({ id: cid, title: x.title }, x); };
    poll(doc, order, prod);
  }

  function markBought(doc) {
    if (String(doc.id).startsWith("cb-")) return;
    const v = store()[doc.id];
    const ok = v && v.exp > Date.now();
    document.querySelectorAll("#view [data-paybuy]").forEach(b => {
      b.innerHTML = ok ? `⬇ Mở lại link tài liệu đã mua<small>Còn hiệu lực đến ${new Date(v.exp).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" })}</small>`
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
      if (prod.demo) {
        const db = document.createElement("button"); db.className = nb.className + " paydemo"; db.type = "button";
        db.innerHTML = `⬇ Tải bản DEMO miễn phí<small>${esc(prod.demoLabel || "Xem trước một phần bộ tài liệu")}</small>`;
        db.onclick = () => window.open(prod.demo, "_blank", "noopener");
        nb.insertAdjacentElement("afterend", db);
      }
      const box = nb.parentElement;
      if (box) {
        box.querySelectorAll("h3").forEach(h => { if (/Tải về miễn phí/.test(h.textContent)) h.textContent = "Mua tài liệu"; });
        box.querySelectorAll(".mini").forEach(m => m.style.display = "none");
        if (!box.querySelector(".paylock")) nb.insertAdjacentHTML("afterend", `<div class="paylock">Đây là bộ tài liệu tự soạn có thu phí ${vnd(prod.price)}/lượt mua. Phần lớn tài liệu khác trên web vẫn <b>tải miễn phí</b>.</div>`);
      }
    });
    extras(doc, prod, P);
    document.querySelectorAll('#view a[href*="drive.google.com"]').forEach(a => { a.removeAttribute("href"); a.removeAttribute("target"); a.style.pointerEvents = "none"; });
    markBought(doc);
    // quay lại từ trang thanh toán (?don=...) hoặc đơn đang chờ
    const pend = store()._pending, q = new URLSearchParams(location.search).get("don");
    if (pend && (pend.docId === doc.id || ((P[pend.docId] || {}).combo || []).includes(doc.id)) && Date.now() - pend.t < 35 * 60000 && (q || !$("#payOv"))) {
      if (q && String(pend.order.orderCode) === q) { modal(`<h3>Đang kiểm tra thanh toán…</h3><div class="paywait" id="payWait"><i></i>Vui lòng đợi <span id="payCd"></span></div>`); poll(pend.docId === doc.id ? doc : { id: pend.docId, title: (P[pend.docId] || {}).title }, pend.order, P[pend.docId]); }
    }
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
    const anchor = nb.parentElement.querySelector(".paylock") || nb;
    if (html) anchor.insertAdjacentHTML("afterend", `<div class="payinfo">${html}</div>`);
    const tail = nb.parentElement.querySelector(".payinfo") || anchor;
    if (Array.isArray(prod.au) && prod.au.length) tail.insertAdjacentHTML("afterend", `<div class="payau"><b>🎧 ${esc(prod.auLabel || "Nghe thử file nghe Đề 01")}</b>${prod.au.slice(0, 3).map(id => `<iframe loading="lazy" src="https://drive.google.com/file/d/${esc(id)}/preview" title="Nghe thử"></iframe>`).join("")}</div>`);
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
  // quay lại từ trang thanh toán của combo (payOS trả về trang chủ hoặc /combo)
  (async () => { const pend = store()._pending, q = new URLSearchParams(location.search).get("don");
    if (pend && q && String(pend.order.orderCode) === q && String(pend.docId).startsWith("cb-") && !location.pathname.startsWith("/tai-lieu/")) {
      const P = await getProducts(); modal(`<h3>Đang kiểm tra thanh toán…</h3><div class="paywait" id="payWait"><i></i>Vui lòng đợi <span id="payCd"></span></div>`);
      poll({ id: pend.docId, title: (P[pend.docId] || {}).title }, pend.order, P[pend.docId]); } })();
  apply(currentDoc());
})();
