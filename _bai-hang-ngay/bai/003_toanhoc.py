A=dict(web='toanhoc',slug='phuong-trinh-bac-hai-va-dinh-li-viete-lop-9',
title='Phương trình bậc hai và định lí Viète lớp 9: ví dụ, bài tập',
h1='Phương trình bậc hai một ẩn và định lí Viète lớp 9: công thức, dạng bài, ví dụ có lời giải',
desc='Tóm tắt phương trình bậc hai lớp 9: công thức nghiệm, nghiệm thu gọn, định lí Viète, 4 dạng bài thường gặp có lời giải, lỗi hay sai và bài tự luyện.',
nhan='Đại số 9',
nhanh='Với phương trình ax² + bx + c = 0 (a ≠ 0), tính <b>Δ = b² − 4ac</b>. Δ &gt; 0: hai nghiệm phân biệt x = (−b ± √Δ)/(2a). Δ = 0: nghiệm kép x = −b/(2a). Δ &lt; 0: vô nghiệm. Khi có nghiệm, định lí Viète cho <b>x₁ + x₂ = −b/a</b> và <b>x₁x₂ = c/a</b>.',
secs=[
('Phương trình bậc hai một ẩn là gì?','''<p>Đó là phương trình dạng ax² + bx + c = 0, trong đó x là ẩn; a, b, c là các số cho trước và <b>a ≠ 0</b>. Điều kiện a ≠ 0 rất hay bị quên ở bài có tham số.</p>
<p>Hai trường hợp khuyết giải nhanh, không cần Δ:</p><ul><li>Khuyết c: 2x² − 6x = 0 ⇔ 2x(x − 3) = 0 ⇔ x = 0 hoặc x = 3.</li><li>Khuyết b: 3x² − 12 = 0 ⇔ x² = 4 ⇔ x = 2 hoặc x = −2.</li></ul>'''),
('Công thức nghiệm và nghiệm thu gọn','''<div class="tw"><table><thead><tr><th></th><th>Δ = b² − 4ac</th><th>Δ' = b'² − ac (b = 2b')</th></tr></thead><tbody>
<tr><td>Hai nghiệm phân biệt</td><td>Δ &gt; 0: x = (−b ± √Δ)/(2a)</td><td>Δ' &gt; 0: x = (−b' ± √Δ')/a</td></tr>
<tr><td>Nghiệm kép</td><td>Δ = 0: x = −b/(2a)</td><td>Δ' = 0: x = −b'/a</td></tr>
<tr><td>Vô nghiệm</td><td>Δ &lt; 0</td><td>Δ' &lt; 0</td></tr></tbody></table></div>
<p><b>Vì sao có công thức này?</b> Chia hai vế cho a rồi thêm bớt để tạo bình phương, ta được (x + b/(2a))² = (b² − 4ac)/(4a²). Vế trái không âm và 4a² &gt; 0, nên số nghiệm phụ thuộc vào dấu của b² − 4ac.</p>
<div class="vd"><p><b>Ví dụ 1.</b> Giải 2x² − 7x + 3 = 0.</p><p>Δ = (−7)² − 4·2·3 = 25, √Δ = 5. Vậy x₁ = (7 + 5)/4 = 3 và x₂ = (7 − 5)/4 = 1/2.</p></div>
<div class="vd"><p><b>Ví dụ 2.</b> Giải x² − 6x + 7 = 0.</p><p>b' = −3, Δ' = 9 − 7 = 2. Vậy x = 3 + √2 hoặc x = 3 − √2.</p></div>'''),
('Định lí Viète và cách nhẩm nghiệm','''<p>Nếu x₁, x₂ là hai nghiệm của ax² + bx + c = 0 (a ≠ 0) thì x₁ + x₂ = −b/a và x₁x₂ = c/a. Hệ quả hay dùng:</p>
<ul><li>a + b + c = 0: nghiệm x₁ = 1, x₂ = c/a.</li><li>a − b + c = 0: nghiệm x₁ = −1, x₂ = −c/a.</li><li>Hai số có tổng S, tích P là nghiệm của x² − Sx + P = 0, với điều kiện S² − 4P ≥ 0.</li></ul>'''),
('4 dạng bài thường gặp','''<h3>Dạng 1. Tính giá trị biểu thức của hai nghiệm</h3>
<div class="vd"><p>Cho x² − 5x + 3 = 0 có hai nghiệm x₁, x₂. Tính x₁² + x₂² và 1/x₁ + 1/x₂.</p><p>Δ = 25 − 12 = 13 &gt; 0 nên phương trình có hai nghiệm. S = 5, P = 3.<br>x₁² + x₂² = S² − 2P = 25 − 6 = 19.<br>1/x₁ + 1/x₂ = S/P = 5/3.</p></div>
<h3>Dạng 2. Tìm hai số khi biết tổng và tích</h3>
<div class="vd"><p>Mảnh vườn hình chữ nhật có chu vi 34 m, diện tích 60 m². Tìm hai cạnh.</p><p>Tổng hai cạnh là 17, tích là 60 nên hai cạnh là nghiệm của x² − 17x + 60 = 0. Δ = 289 − 240 = 49, x = 12 hoặc x = 5. Hai cạnh dài 12 m và 5 m.</p></div>
<h3>Dạng 3. Tìm tham số thoả điều kiện về nghiệm</h3>
<div class="vd"><p>Tìm m để x² − 2(m + 1)x + m² + 2 = 0 có hai nghiệm thoả x₁² + x₂² = 10.</p><p><b>Bước 1, điều kiện có nghiệm:</b> Δ' = (m + 1)² − (m² + 2) = 2m − 1 ≥ 0 ⇔ m ≥ 1/2.<br><b>Bước 2, dùng Viète:</b> S = 2m + 2, P = m² + 2. S² − 2P = 2m² + 8m = 10 ⇔ m² + 4m − 5 = 0 ⇔ m = 1 hoặc m = −5.<br><b>Bước 3, đối chiếu:</b> m = −5 không thoả m ≥ 1/2. Vậy m = 1.</p></div>
<h3>Dạng 4. Chứng minh phương trình luôn có nghiệm</h3>
<div class="vd"><p>Chứng minh x² − mx + m − 1 = 0 luôn có nghiệm với mọi m.</p><p>Δ = m² − 4(m − 1) = (m − 2)² ≥ 0 với mọi m, suy ra điều phải chứng minh.</p></div>'''),
('Lỗi hay mất điểm','''<ul><li><b>Dùng Viète khi chưa kiểm tra Δ ≥ 0.</b> x² − 2x + 5 = 0 vô nghiệm, nên nói tổng hai nghiệm bằng 2 là sai ở lớp 9.</li>
<li><b>Quên đối chiếu điều kiện của m</b> như Dạng 3, dẫn tới thừa đáp số.</li><li><b>Sai dấu:</b> tổng là −b/a, không phải b/a.</li><li><b>Lẫn hai công thức:</b> với Δ' mẫu là a, không phải 2a.</li><li><b>Quên a ≠ 0</b> khi hệ số của x² chứa tham số.</li></ul>'''),
('Bài tự luyện có đáp án','''<ol><li>Giải 3x² + 5x − 8 = 0.</li><li>Cho x² − 4x + 1 = 0 có hai nghiệm x₁, x₂. Tính x₁³ + x₂³.</li><li>Tìm hai số có tổng 9 và tích −22.</li><li>Tìm m để x² − 6x + m = 0 có nghiệm kép.</li></ol>
<details><summary>Xem đáp án</summary><ol><li>a + b + c = 0 nên x = 1 hoặc x = −8/3.</li><li>S = 4, P = 1, Δ' = 3 &gt; 0. S³ − 3PS = 64 − 12 = 52.</li><li>x² − 9x − 22 = 0, Δ = 169, hai số là 11 và −2.</li><li>Δ' = 9 − m = 0 nên m = 9.</li></ol></details>'''),
],
faq=[
('Khi nào nên dùng Δ\' thay cho Δ?','Khi hệ số b chẵn hoặc có dạng 2b\', chẳng hạn b = −2(m + 1). Số nhỏ hơn nên ít sai hơn.'),
('Phương trình có hai nghiệm trái dấu khi nào?','Khi a và c trái dấu, tức ac &lt; 0. Lúc đó Δ = b² − 4ac luôn dương nên không cần xét thêm Δ.'),
('Có được dùng máy tính cầm tay để giải không?','Có thể dùng để kiểm tra kết quả. Bài tự luận vẫn phải trình bày Δ hoặc cách nhẩm nghiệm để có điểm từng bước.'),
('Phần này thuộc chương nào của Toán 9?','Trong sách Kết nối tri thức, phần này ở Chương VI, tập 2: Bài 19 về phương trình bậc hai một ẩn và Bài 20 về định lí Viète.'),
],
tl_mo='Phương trình bậc hai và Viète nằm trong phạm vi bộ đề giữa kì 2 dưới đây; trang sản phẩm có bản xem trước.',
tl=[('Đề giữa kì 2 Toán 9 Kết nối tri thức (5 đề, có đáp án, ma trận)','/tai-lieu/de-giua-ki-2-toan-9-ket-noi-tri-thuc-5-de-co-dap-an-ma-tran','39.000đ'),
('Combo đề giữa kì 2 Toán 6–9 Kết nối tri thức (20 đề)','/tai-lieu/combo-de-giua-ki-2-toan-6-9-ket-noi-tri-thuc-20-de-co-dap-an-ma-tran','59.000đ'),
('Chuyên đề Toán 9 ôn thi vào 10','/tai-lieu/chuyen-de-toan-9-on-thi-vao-10','')],
lq=[('https://khoahoctn.hoclieuxanh.com/','Kho Khoa học tự nhiên: đề thi, giáo án lớp 6–12')],
src=[('Sách giáo khoa Toán 9, tập 2, Kết nối tri thức với cuộc sống, Chương VI',''),("Wikipedia: Vieta's formulas",'https://en.wikipedia.org/wiki/Vieta%27s_formulas')])
