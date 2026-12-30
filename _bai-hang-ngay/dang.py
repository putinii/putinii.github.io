#!/usr/bin/env python3
"""Mỗi ngày đăng 1 bài trong hàng chờ bai/*.py (theo thứ tự tên tệp, đã xếp xoay vòng 4 web).
  python3 -B _bai-hang-ngay/dang.py           đăng bài kế tiếp (hôm nay đã đăng thì thôi)
  python3 -B _bai-hang-ngay/dang.py --lai     chỉ dựng lại các bài đã đăng (sau khi sửa nội dung)
  python3 -B _bai-hang-ngay/dang.py --thu DIR dựng thử mọi bài trong hàng chờ ra DIR, không đăng
Bài của tailieu ghi vào bai-viet/. Bài của toanhoc, khoahoctn, nguvan ghi vào _mon/<web>/bai-viet/,
worker của từng web lấy về hiển thị ở <web>.hoclieuxanh.com/bai-viet/ (canonical trỏ về web đó)."""
import datetime, glob, html, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tro
G = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(G)
WEB = {
 'tailieu':   dict(ten='Kho Tiếng Anh Free', mon='Tiếng Anh', logo='EN', ga=''),
 'toanhoc':   dict(ten='Kho Toán Free', mon='Toán', logo='∑', ga='G-G9ZHL360NS'),
 'khoahoctn': dict(ten='Kho KHTN Free', mon='Khoa học tự nhiên', logo='⚛', ga='G-KP0ENGLCR8'),
 'nguvan':    dict(ten='Kho Ngữ Văn Free', mon='Ngữ văn', logo='✒', ga='G-3D36NNHCED'),
}
esc = lambda s: html.escape(s, quote=True)
strip = lambda s: html.unescape(re.sub(r'\s+', ' ', re.sub('<[^>]+>', '', s))).strip()
goc = lambda w: f'https://{w}.hoclieuxanh.com'
vn = lambda d: '/'.join(str(int(x)) if i < 2 else x for i, x in enumerate(d.split('-')[::-1]))
hom_nay = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=7)).date().isoformat()

def doc(f):
    ns = {k: getattr(tro, k) for k in 'P U O V H DA T GK CB L'.split()}; exec(compile(open(f, encoding='utf-8').read(), f, 'exec'), ns); a = ns['A']; a['tep'] = os.path.basename(f)
    assert a['web'] in WEB, f
    assert re.fullmatch('[a-z0-9-]+', a['slug']), (f, a['slug'])
    assert len(a['title']) <= 65, (f, len(a['title']))
    assert 110 <= len(a['desc']) <= 165, (f, len(a['desc']))
    return a

def nguon(src): return '' if not src else '<h2>Nguồn tham khảo</h2><ul class="src">' + ''.join(
    f'<li><a href="{u}" target="_blank" rel="noopener">{esc(n)}</a></li>' if u else f'<li>{esc(n)}</li>' for n, u in src) + '</ul>'

def than(a, ngay, ds):
    """Phần nội dung chung cho cả 4 web."""
    khac = [x for x in ds if x['web'] == a['web'] and x['slug'] != a['slug']][-6:]
    lq = [(f"/bai-viet/{x['slug']}", x['h1']) for x in khac[::-1]] + list(a.get('lq', []))
    return f'''<div class="crumb"><a href="/">Trang chủ</a> › <a href="/bai-viet/">Bài viết</a> › {a['nhan']}</div>
<h1>{a['h1']}</h1>
<p class="by">Học Liệu Xanh biên soạn · Đăng <time datetime="{ngay}">{vn(ngay)}</time></p>
<div class="tl"><b class="t">Trả lời nhanh</b>{a['nhanh']}</div>
''' + ''.join(f'<h2>{h}</h2>\n{b}\n' for h, b in a['secs']) + '<h2>Câu hỏi thường gặp</h2>\n' + \
    ''.join(f'<h3>{q}</h3><p>{r}</p>' for q, r in a['faq']) + '\n<h2>Tài liệu luyện tập</h2><p>' + a['tl_mo'] + '</p><ul>' + \
    ''.join(f'<li><a href="{u}">{t}</a>{" – " + g if g else ""}</li>' for t, u, g in a['tl']) + '</ul>' + \
    '<h2>Bài viết liên quan</h2><ul>' + ''.join(f'<li><a href="{u}">{t}</a></li>' for u, t in lq) + \
    '</ul><p>Xem <a href="/bai-viet/">tất cả bài viết</a>.</p>' + nguon(a.get('src'))

def ld(a, ngay):
    B = goc(a['web']); W = WEB[a['web']]; u = f"{B}/bai-viet/{a['slug']}"
    org = {"@type": "Organization", "name": "Học Liệu Xanh", "url": "https://hoclieuxanh.com/"}
    return {"@context": "https://schema.org", "@graph": [
     {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": B + p} for i, (n, p) in enumerate([("Trang chủ", "/"), ("Bài viết", "/bai-viet/"), (strip(a['h1']), f"/bai-viet/{a['slug']}")])]},
     {"@type": "Article", "headline": strip(a['h1'])[:110], "description": a['desc'], "datePublished": ngay, "dateModified": a.get('sua', ngay), "inLanguage": "vi", "about": W['mon'], "author": org, "publisher": org, "mainEntityOfPage": u, "isAccessibleForFree": True},
     {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": strip(q), "acceptedAnswer": {"@type": "Answer", "text": strip(r)}} for q, r in a['faq']]}]}

def meta(w, path, title, desc, data, typ):
    u = goc(w) + path
    return f'''<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{u}">
<meta property="og:type" content="{typ}"><meta property="og:site_name" content="{WEB[w]['ten']}"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{u}">
<script type="application/ld+json">{json.dumps(data, ensure_ascii=False).replace('</', '<' + chr(92) + '/')}</script>'''

CSS = open(G + '/bai.css', encoding='utf-8').read()
def trang(w, path, title, desc, data, body, typ='article'):
    m = meta(w, path, title, desc, data, typ)
    if w == 'tailieu':   # mượn khung của bài đang có để luôn giống web
        s = open(R + '/bai-viet/cau-truc-de-thi-vao-10-mon-tieng-anh-ha-noi-2027.html', encoding='utf-8').read()
        dau, giua = s.split('<title>', 1)[0], s[s.index('<body>'):s.index('<main id="view">')]
        cuoi = s[s.index('</main>'):]
        return f'''{dau}{m}
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="stylesheet" href="/app.css">
<style>{CSS}</style>
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
</head>
{giua}<main id="view"><div class="wrap"><article class="bv">{body}</article></div>{cuoi}'''
    W = WEB[w]
    nav = ''.join(f'<a href="{goc(x)}/">{t}</a>' for x, t in [('toanhoc', 'Toán'), ('khoahoctn', 'KHTN'), ('nguvan', 'Ngữ văn'), ('tailieu', 'Tiếng Anh')] if x != w)
    return f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script async src="https://www.googletagmanager.com/gtag/js?id={W['ga']}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','{W['ga']}');</script>
{m}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{goc(w)}/assets/site.css">
<style>:root{{--brand:var(--pri);--brand-2:color-mix(in srgb,var(--pri) 10%,var(--card));--muted:var(--mut)}}{CSS}</style>
</head>
<body>
<header><div class="wrap"><a class="logo" href="/"><i>{W['logo']}</i><span>{W['ten']}<small>{w}.hoclieuxanh.com</small></span></a>
<nav><a class="navhot" href="/tai-lieu-hot">🔥 Tài liệu HOT</a><a href="/bai-viet/">Bài viết</a><a href="/#lop">Theo lớp</a><a href="/#kho">Kho tài liệu</a>{nav}</nav></div></header>
<main class="wrap"><article class="bv">{body}</article></main>
<footer><div class="wrap"><p>© 2026 {W['ten']} · {w}.hoclieuxanh.com · Thuộc hệ sinh thái Học Liệu Xanh. <a href="/">Về trang chủ</a> · <a href="/bai-viet/">Bài viết</a></p></div></footer>
</body>
</html>'''

def ghi(f, s):
    os.makedirs(os.path.dirname(f), exist_ok=True)
    if not os.path.exists(f) or open(f, encoding='utf-8').read() != s: open(f, 'w', encoding='utf-8').write(s)

def dung(ds, ra=None):
    """ds: bài kèm 'ngay'. ra: thư mục dựng thử."""
    for a in ds:
        w = a['web']; t = trang(w, f"/bai-viet/{a['slug']}", a['title'], a['desc'], ld(a, a['ngay']), than(a, a['ngay'], ds))
        ghi((f"{ra}/{w}" if ra else R if w == 'tailieu' else f'{R}/_mon/{w}') + f"/bai-viet/{a['slug']}.html", t)
    if ra: return
    for w in WEB:
        L = [a for a in ds if a['web'] == w][::-1]
        if not L: continue
        muc = ''.join(f'''<li><a href="/bai-viet/{a['slug']}">{a['h1']}</a></li>''' for a in L)
        if w == 'tailieu':
            f = R + '/bai-viet/index.html'; s = re.sub(r'<!--HT-->.*?<!--/HT-->', '', open(f, encoding='utf-8').read(), flags=re.S)
            i = s.index('<h2>', s.index('<h1>')); ghi(f, s[:i] + f'<!--HT--><h2>Kiến thức và phương pháp học</h2><ul>{muc}</ul><!--/HT-->' + s[i:])
            f = R + '/sitemap.xml'; s = open(f, encoding='utf-8').read()
            for a in L:
                u = f"<loc>{goc(w)}/bai-viet/{a['slug']}</loc>"
                if u not in s: s = s.replace('</urlset>', f"<url>{u}<lastmod>{a['ngay']}</lastmod></url>\n</urlset>")
            ghi(f, s)
            for a in L:   # link ngược từ trang sản phẩm về bài
                for _, u, _ in a['tl']:
                    f = f'{R}{u}.html'
                    if not u.startswith('/tai-lieu/') or not os.path.exists(f): continue
                    s = open(f, encoding='utf-8').read(); dich = f'href="/bai-viet/{a["slug"]}"'
                    if dich in s or '</div></main>' not in s: continue
                    i = s.rindex('</div></main>'); ghi(f, s[:i] + f'<p class="bvk">📖 Ôn kiến thức: <a {dich}>{esc(strip(a["h1"]))}</a></p>' + s[i:])
            continue
        t = f"Bài viết môn {WEB[w]['mon']}: kiến thức trọng tâm, cách làm bài"; d = f"Bài viết môn {WEB[w]['mon']} do Học Liệu Xanh biên soạn: tóm tắt lý thuyết, ví dụ có lời giải, lỗi hay gặp, bài tự luyện có đáp án."
        data = {"@context": "https://schema.org", "@type": "CollectionPage", "name": t, "description": d, "url": goc(w) + "/bai-viet/", "inLanguage": "vi"}
        ghi(f'{R}/_mon/{w}/bai-viet/index.html', trang(w, '/bai-viet/', t, d, data, f'<div class="crumb"><a href="/">Trang chủ</a> › Bài viết</div><h1>{t}</h1><p>Mỗi bài gồm lý thuyết ngắn gọn, ví dụ có lời giải, lỗi hay gặp và bài tự luyện có đáp án.</p><ul>{muc}</ul>', 'website'))
        ghi(f'{R}/_mon/{w}/bai-viet/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{goc(w)}{p}</loc><lastmod>{n}</lastmod></url>\n' for p, n in [('/bai-viet/', L[0]['ngay'])] + [(f"/bai-viet/{a['slug']}", a.get('sua', a['ngay'])) for a in L]) + '</urlset>\n')

if __name__ == '__main__':
    tat = [doc(f) for f in sorted(glob.glob(G + '/bai/*.py'))]
    assert len({(a['web'], a['slug']) for a in tat}) == len(tat), 'trùng slug'
    if '--thu' in sys.argv:
        for a in tat: a['ngay'] = hom_nay
        dung(tat, sys.argv[sys.argv.index('--thu') + 1]); print(len(tat), 'bài dựng thử'); sys.exit()
    fd = G + '/da-dang.json'; da = json.load(open(fd, encoding='utf-8')) if os.path.exists(fd) else {}
    if '--lai' not in sys.argv:
        cho = [a for a in tat if a['tep'] not in da]
        if hom_nay in da.values(): print('Hôm nay đã đăng.'); sys.exit()
        if not cho: print('::warning::Hết bài trong hàng chờ.'); sys.exit()
        a = cho[0]
        if a['web'] == 'tailieu': assert not os.path.exists(f"{R}/bai-viet/{a['slug']}.html"), 'slug đã có trên tailieu'
        da[a['tep']] = hom_nay
        print('Đăng:', f"{goc(a['web'])}/bai-viet/{a['slug']}", '| còn', len(cho) - 1, 'bài chờ')
    dung(sorted(({**a, 'ngay': da[a['tep']]} for a in tat if a['tep'] in da), key=lambda a: a['ngay']))
    json.dump(da, open(fd, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
