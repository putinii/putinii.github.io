"""Hàm viết tắt dùng trong bai/*.py (dang.py tự nạp)."""
import glob, html, json, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def P(*p): return ''.join(f'<p>{x}</p>' for x in p)
def U(*i): return '<ul>' + ''.join(f'<li>{x}</li>' for x in i) + '</ul>'
def O(*i, s=1): return (f'<ol start="{s}">' if s != 1 else '<ol>') + ''.join(f'<li>{x}</li>' for x in i) + '</ol>'
def V(*p): return '<div class="vd">' + P(*p) + '</div>'
def H(t): return f'<h3>{t}</h3>'
def DA(*i, s=1): return '<details><summary>Xem đáp án</summary>' + O(*i, s=s) + '</details>'
def T(dau, *dong):
    r = lambda t, x: '<tr>' + ''.join(f'<{t}>{c.strip()}</{t}>' for c in x.split('|')) + '</tr>'
    n = dau.count('|'); assert all(d.count('|') == n for d in dong), [d for d in dong if d.count('|') != n]
    return '<div class="tw"><table><thead>' + r('th', dau) + '</thead><tbody>' + ''.join(r('td', d) for d in dong) + '</tbody></table></div>'
TEN = {'toan': 'Toán', 'khoa-hoc-tu-nhien': 'Khoa học tự nhiên', 'ngu-van': 'Ngữ văn', 'tieng-viet': 'Tiếng Việt'}
def GK(m, l): return (f'Đề giữa kì 2 {TEN[m]} {l} Kết nối tri thức (5 đề, có đáp án, ma trận)', f'/tai-lieu/de-giua-ki-2-{m}-{l}-ket-noi-tri-thuc-5-de-co-dap-an-ma-tran', '39.000đ')
def CB(m, l, n, g): return (f'Combo đề giữa kì 2 {TEN[m]} {l.replace("-", "–")} Kết nối tri thức ({n} đề)', f'/tai-lieu/combo-de-giua-ki-2-{m}-{l}-ket-noi-tri-thuc-{n}-de-co-dap-an-ma-tran', g)
def L(dau):
    """Bộ bán trên tailieu theo phần đầu slug: lấy tên và giá đang dùng."""
    f = glob.glob(f'{R}/tai-lieu/{dau}*.html'); assert len(f) == 1, (dau, f)
    s = os.path.basename(f[0])[:-5]; d = json.load(open(R + '/data.json', encoding='utf-8'))['__slug']; paid = json.load(open(R + '/paid.json', encoding='utf-8'))
    g = next((paid[k]['price'] for k, v in d.items() if v == s and k in paid), None)
    t = re.search(r'<h1[^>]*>(.*?)(?:</h1>|<span)', open(f[0], encoding='utf-8').read(), re.S).group(1).strip()
    return (t, '/tai-lieu/' + s, f'{g:,}đ'.replace(',', '.') if g else '')
