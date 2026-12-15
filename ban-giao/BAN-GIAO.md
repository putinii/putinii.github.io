# Bàn giao: thay nội dung các trang sách tác giả khác trên giaoanxanh.com
Cập nhật 15/12/2026, 15:50 UTC. Luồng này đã dừng theo quyết định của anh Cương. Phần còn lại do dự án "Giáo viên ra đề" làm tiếp.

## Đã thay trên Strapi (41 trang, slug giữ nguyên, metadata.sourceUrl xoá, file cũ CHƯA xoá khỏi Media Library)
| Bộ | id | File nguồn |
|---|---|---|
| 1 Anh 8 U1–6 | 39348 U1, 39347 U2, 39346 U3, 39344 U4, 39343 U5, 39342 U6 | ban-quyen/bo-1-anh-8/ |
| 2 Anh 9 | 46921 U1, 46920 U2, 46919 U3, 46918 TY1, 46917 + 46239 U4, 46916 + 46234 U5, 46915 U6, 46914 TY2, 46913 U7, 46912 U8, 46911 U9, 46906 trang tổng (file trọn bộ) | ban-quyen/bo-2-anh-9/ |
| 3+4 Anh 7 | 32905 U1, 32902 U2, 32904 U3, 32901 U4, 32900 U6, 32899 U12, 32594 U1; 32593, 8205, 34484 trọn bộ U1–12 | ban-quyen/bo-3-4-anh-7/ |
| 5 Anh 3 | 32699 U6, 32698 U7, 32697 U8, 32696 U9, 32694 U10 + Review 2 | ban-quyen/bo-5-anh-3/ |

Lưu ý: 32905 có updatedAt 15:41:10, muộn hơn lần ghi của luồng này. Lúc kiểm tra, trang vẫn mang nội dung của luồng này.

## Đã soạn xong, CHƯA đăng
- Anh 6 Unit 1–12, file Tập 1 (U1–6) và file cả năm, Word + PDF: ban-quyen/bo-6-anh-6-chua-dang/
  Gợi ý ghép trang: 57524 U1, 57518 U2, 57523 U4, 57522 U5, 57520 U6, 57519 U8, 57521 U10, 57517 U12, 57525 Tập 1, 57516 trang tổng (đây là trang dạng collection, chưa có file) + 42438 và 8207 dùng file cả năm.
- Anh 7 còn 6 unit (U5, 7, 8, 9, 10, 11) đã có file riêng trong bo-3-4-anh-7/, dùng được cho các trang Anh 7 khác.

## Chưa làm
Bộ 7 (46630 Anh 8 cả năm, 39949 Anh 10, 33295 slide Hiện tại tiếp diễn) và danh sách bổ sung trong 47-trang-can-thay-noi-dung.md. Nhóm Anh 4 (38149–38158) đang chờ anh Cương xác nhận.

## Cách làm đã dùng (Strapi admin API, Bearer token admin)
1. GET /content-manager/collection-types/api::document.document/:id, lưu lại slug cũ.
2. POST /upload kèm file .docx và .pdf.
3. PUT document với {title, description (HTML), files:[id mới], metadata:null}.
4. Strapi tự tạo slug mới theo tiêu đề, nên phải PUT thêm lần nữa với {slug: slug cũ}, rồi kiểm tra lại.
5. API đôi khi lỗi tạm thời. Cần thử lại có giãn cách và chạy từng nhóm nhỏ, tối đa khoảng 4 trang mỗi lần.
Mỗi thư mục bộ có plan.json gồm id, tiêu đề, mô tả HTML và tên file. Riêng bộ 1 dùng mo-ta-strapi-bo-1.md.
Bản sao file trên GitHub nằm ở nhánh claude/project-thread-uu8sry, thư mục tu-soan/ (repo putinii/putinii.github.io). Nhánh này chưa gộp.
