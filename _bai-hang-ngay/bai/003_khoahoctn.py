A=dict(web='khoahoctn',slug='dinh-luat-ohm-lop-9-doan-mach-noi-tiep-song-song',
title='Định luật Ohm lớp 9: công thức, mạch nối tiếp, song song',
h1='Định luật Ohm lớp 9: công thức, đoạn mạch nối tiếp, song song và bài tập có lời giải',
desc='Định luật Ohm KHTN 9: công thức I = U/R, điện trở dây dẫn, mạch nối tiếp, song song, công suất và năng lượng điện, bài tập mẫu có lời giải từng bước.',
nhan='KHTN 9, phần Điện',
nhanh='Cường độ dòng điện qua một đoạn dây dẫn tỉ lệ thuận với hiệu điện thế hai đầu dây và tỉ lệ nghịch với điện trở của dây: <b>I = U/R</b> (I: ampe, U: vôn, R: ôm). Mạch nối tiếp: cùng I, <b>R = R₁ + R₂</b>. Mạch song song: cùng U, <b>1/R = 1/R₁ + 1/R₂</b>.',
secs=[
('Định luật Ohm nói gì?','''<p>Khi giữ nguyên dây dẫn và tăng hiệu điện thế lên bao nhiêu lần, cường độ dòng điện tăng bấy nhiêu lần. Vì vậy đồ thị I theo U là đường thẳng đi qua gốc toạ độ. Khi giữ nguyên U và tăng điện trở lên bao nhiêu lần, I giảm bấy nhiêu lần.</p>
<p>Từ I = U/R suy ra U = I·R và R = U/I. Lưu ý: R = U/I là cách <i>tính</i> điện trở, không có nghĩa là điện trở phụ thuộc vào U hay I.</p>
<div class="vd"><p><b>Ví dụ 1.</b> Đặt 6 V vào hai đầu dây thì I = 0,3 A. Nếu đặt 15 V thì I bằng bao nhiêu?</p><p>R = 6/0,3 = 20 Ω. Dây không đổi nên I = 15/20 = 0,75 A.</p></div>'''),
('Điện trở của dây dẫn phụ thuộc vào gì?','''<p>R = ρ·l/S, trong đó ρ là điện trở suất (Ω·m), l là chiều dài (m), S là tiết diện (m²). Dây càng dài thì điện trở càng lớn, dây càng to thì điện trở càng nhỏ.</p>
<div class="vd"><p><b>Ví dụ 2.</b> Dây đồng dài 100 m, tiết diện 2 mm², ρ = 1,7·10⁻⁸ Ω·m. Tính R.</p><p>S = 2 mm² = 2·10⁻⁶ m². R = 1,7·10⁻⁸ · 100 / (2·10⁻⁶) = 0,85 Ω.</p></div>
<p>Lỗi phổ biến là để nguyên mm². Nhớ: 1 mm² = 10⁻⁶ m².</p>'''),
('So sánh đoạn mạch nối tiếp và song song','''<div class="tw"><table><thead><tr><th>Đại lượng</th><th>Nối tiếp</th><th>Song song</th></tr></thead><tbody>
<tr><td>Cường độ dòng điện</td><td>I = I₁ = I₂</td><td>I = I₁ + I₂</td></tr>
<tr><td>Hiệu điện thế</td><td>U = U₁ + U₂</td><td>U = U₁ = U₂</td></tr>
<tr><td>Điện trở tương đương</td><td>R = R₁ + R₂</td><td>R = R₁R₂/(R₁ + R₂)</td></tr>
<tr><td>So với từng điện trở</td><td>Lớn hơn mỗi điện trở</td><td>Nhỏ hơn mỗi điện trở</td></tr>
<tr><td>Phân chia</td><td>U₁/U₂ = R₁/R₂</td><td>I₁/I₂ = R₂/R₁</td></tr></tbody></table></div>
<p>Dòng "so với từng điện trở" là cách tự kiểm tra nhanh: nếu tính mạch song song mà ra số lớn hơn R₁ hoặc R₂ thì chắc chắn sai.</p>'''),
('Bài tập mẫu có lời giải','''<div class="vd"><p><b>Bài 1.</b> R₁ = 10 Ω, R₂ = 20 Ω, U = 12 V. Tính cường độ dòng điện khi mắc nối tiếp và khi mắc song song.</p>
<p><b>Nối tiếp:</b> R = 30 Ω, I = 12/30 = 0,4 A. U₁ = 4 V, U₂ = 8 V, tổng đúng 12 V.<br><b>Song song:</b> I₁ = 12/10 = 1,2 A, I₂ = 12/20 = 0,6 A, I = 1,8 A.</p></div>
<div class="vd"><p><b>Bài 2 (mạch hỗn hợp).</b> R₁ = 4 Ω nối tiếp với cụm R₂ = 10 Ω song song R₃ = 15 Ω, U = 20 V. Tính dòng điện qua mỗi điện trở.</p>
<p>Bước 1: R₂₃ = 10·15/(10 + 15) = 6 Ω.<br>Bước 2: R = 4 + 6 = 10 Ω, I = I₁ = 20/10 = 2 A.<br>Bước 3: U₂₃ = 2·6 = 12 V, nên I₂ = 1,2 A, I₃ = 0,8 A.<br>Kiểm tra: 1,2 + 0,8 = 2 A, đúng.</p></div>
<div class="vd"><p><b>Bài 3.</b> Đèn ghi 6 V – 3 W mắc vào nguồn 9 V. Cần mắc nối tiếp điện trở bao nhiêu để đèn sáng bình thường?</p>
<p>Dòng điện định mức I = P/U = 3/6 = 0,5 A. Điện trở chịu phần còn lại 9 − 6 = 3 V. Vậy R = 3/0,5 = 6 Ω.</p></div>'''),
('Năng lượng điện và công suất điện','''<p>Năng lượng điện: W = U·I·t. Công suất điện: P = W/t = U·I. Với đoạn mạch chỉ có điện trở, P = I²R = U²/R.</p>
<div class="vd"><p><b>Ví dụ 3.</b> Ấm điện 220 V – 1000 W dùng đúng 220 V trong 30 phút.</p><p>W = 1 kW · 0,5 h = 0,5 kWh. Điện trở khi hoạt động: R = U²/P = 220²/1000 = 48,4 Ω.</p></div>
<p>1 kWh = 3 600 000 J. Tính ra jun thì đổi thời gian sang giây; tính số điện thì dùng kW và giờ.</p>'''),
('Lỗi hay mất điểm','''<ul><li>Cộng thẳng R₁ + R₂ cho mạch song song.</li><li>Quên lấy nghịch đảo: tính được 1/R = 1/6 rồi ghi R = 1/6 Ω.</li><li>Dùng U của cả mạch cho một điện trở trong mạch nối tiếp.</li><li>Không đổi mm², mA, phút trước khi thay số.</li></ul>'''),
('Bài tự luyện có đáp án','''<ol><li>Dây dẫn điện trở 12 Ω cắt làm đôi rồi chập hai nửa song song. Điện trở mới bằng bao nhiêu?</li><li>Ba điện trở 6 Ω giống nhau mắc song song vào nguồn 6 V. Tính I mạch chính.</li><li>Hai đèn giống nhau loại 220 V mắc nối tiếp vào nguồn 220 V. Đèn sáng thế nào?</li></ol>
<details><summary>Xem đáp án</summary><ol><li>Mỗi nửa 6 Ω, hai nửa song song: 3 Ω.</li><li>R = 2 Ω, I = 3 A.</li><li>Mỗi đèn chỉ nhận 110 V nên sáng yếu hơn bình thường.</li></ol></details>'''),
],
faq=[
('Điện trở có thay đổi khi đổi hiệu điện thế không?','Ở mức KHTN 9, khi nhiệt độ dây không đổi thì điện trở không đổi. U tăng làm I tăng theo, còn tỉ số U/I giữ nguyên.'),
('Vì sao thiết bị trong nhà mắc song song?','Để mỗi thiết bị nhận đúng hiệu điện thế 220 V và bật tắt độc lập với nhau.'),
('Ampe kế và vôn kế mắc thế nào?','Ampe kế mắc nối tiếp với vật cần đo dòng điện. Vôn kế mắc song song với hai đầu đoạn mạch cần đo hiệu điện thế.'),
('Phần này thuộc bài nào trong KHTN 9?','Trong sách Kết nối tri thức, điện trở, định luật Ohm, mạch điện, năng lượng và công suất điện nằm ở Bài 11 đến Bài 13. Thời điểm học tuỳ kế hoạch của từng trường.'),
],
tl_mo='Bộ đề giữa kì 2 dưới đây có phần điện (Bài 11–13); trang sản phẩm có bản xem trước.',
tl=[('Đề giữa kì 2 Khoa học tự nhiên 9 Kết nối tri thức (5 đề, có đáp án, ma trận)','/tai-lieu/de-giua-ki-2-khoa-hoc-tu-nhien-9-ket-noi-tri-thuc-5-de-co-dap-an-ma-tran','39.000đ'),
('Combo đề giữa kì 2 Khoa học tự nhiên 6–9 Kết nối tri thức (20 đề)','/tai-lieu/combo-de-giua-ki-2-khoa-hoc-tu-nhien-6-9-ket-noi-tri-thuc-20-de-co-dap-an-ma-tran','59.000đ')],
lq=[('https://toanhoc.hoclieuxanh.com/','Kho Toán: đề thi, chuyên đề lớp 1–12')],
src=[('Sách giáo khoa Khoa học tự nhiên 9, Kết nối tri thức với cuộc sống, Bài 11–13',''),('OpenStax, College Physics 2e, mục 21.1: Resistors in Series and Parallel','https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel')])
