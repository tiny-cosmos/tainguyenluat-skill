# Bằng chứng tra kho: Rà pháp lý một website / ứng dụng (lấy tình huống: nền tảng đăng tin trao đổi đồ cũ, chạy beta miễn phí)

Workflow `website-audit` v0.1.0, chạy 2026-12-08 02:35 UTC trên https://tainguyenluat.com.

> Đây là đầu ra THÔ của máy: chưa có kết luận. Cột "Kết quả" để trống cho người / agent đọc toàn văn từng Điều rồi điền. Tình trạng hiệu lực lấy từ kho; "Chưa khẳng định được" nghĩa là kho chưa chắc, đừng nói còn hiệu lực.

## Dữ kiện sản phẩm

- `f_model`: trung-gian: người dùng đăng tin bán đồ cũ, người khác nhắn tin thương lượng
- `f_order`: khong (không đặt hàng, không thanh toán trên nền tảng; hai bên gặp nhau hoặc tự chuyển khoản ngoài)
- `f_pay`: khong
- `f_entity`: ca-nhan (một người sáng lập, chưa lập công ty)
- `f_fee`: khong (beta miễn phí; có thể thu phí đẩy tin sau 6 tháng)
- `f_data`: email, số điện thoại (xác thực OTP), ảnh đồ vật, khu vực (quận/huyện); không thu CCCD, không thu vị trí GPS
- `f_server`: máy chủ và cơ sở dữ liệu đặt tại một nhà cung cấp đám mây ở Singapore; công cụ phân tích web của nước ngoài
- `f_kids`: khong-biet (không hỏi tuổi)
- `f_goods`: đồ điện tử, đồ gia dụng, xe máy cũ, quần áo; tin hiện ngay sau khi đăng, chỉ chặn thủ công vài từ khoá hàng cấm
- `f_scale`: khoảng 800 người dùng đăng ký, 2.000 tin/tháng
- `f_policy`: một trang chính sách bảo mật 5 dòng: nói thu email, số điện thoại, ảnh; không nói thời gian lưu, không có cách xoá tài khoản; chưa có điều khoản người bán
- `f_kyc`: đăng ký bằng email và OTP qua số điện thoại; không xác thực giấy tờ tuỳ thân; ai cũng đăng bán được
- `f_complaint`: có một email hỗ trợ ở chân trang; không có biểu mẫu, không công bố thời hạn phản hồi
- `f_retention`: tin tự xoá khỏi hệ thống sau 30 ngày; tin bị gỡ thì xoá luôn

## Cảnh báo về văn bản

- 122/2025/QH15: kho ghi "Chưa thấy văn bản làm hết hiệu lực": chưa khẳng định được còn hay hết hiệu lực (hiệu lực từ 2026-07-01) (dùng ở W1, W2, W3, W4, W5, W6, W7, W8, W9, W10)
- 248/2026/ND-CP: kho ghi "Chưa thấy văn bản làm hết hiệu lực": chưa khẳng định được còn hay hết hiệu lực (hiệu lực từ 2026-07-01) (dùng ở W4, W5, W6, W7, W9, W12, W16)
- 37/2026/ND-CP: "Hết hiệu lực một phần"; kiểm Điều đang dùng có bị ảnh hưởng không (dùng ở W10)
- 330/2026/ND-CP: kho ghi "Chưa thấy văn bản làm hết hiệu lực": chưa khẳng định được còn hay hết hiệu lực (hiệu lực từ 2026-08-19) (dùng ở W14, W17)
- 116/2025/QH15: "Hết hiệu lực một phần"; kiểm Điều đang dùng có bị ảnh hưởng không (dùng ở W15)
- 333/2026/ND-CP: kho ghi "Chưa thấy văn bản làm hết hiệu lực": chưa khẳng định được còn hay hết hiệu lực (hiệu lực từ 2026-08-19) (dùng ở W15)
- 98/2020/ND-CP: "Hết hiệu lực một phần"; kiểm Điều đang dùng có bị ảnh hưởng không (dùng ở W17)

## 1. Phân loại

### W1. Mình thuộc loại nền tảng thương mại điện tử nào (quyết định mọi nghĩa vụ phía sau)?

Dữ kiện cần: `f_model`, `f_order`, `f_pay`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử | 3 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=3 |
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử (tìm thấy qua truy vấn) | 18 | Chưa khẳng định được | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=18 |
| 24/2025/ND-CP: Nghị định số 24/2025/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 98/2020/NĐ-CP ngà (tìm thấy qua truy vấn) | 53a | Còn hiệu lực | https://tainguyenluat.com/doc/24/2025/ND-CP?dieu=53a |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử | 2026-06-30 | Điều 18. Trách nhiệm của chủ quản nền tảng thương mại điện tử trung gian | Chưa khẳng định được | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=18 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2026-06-30 | Điều 46. Trách nhiệm của chủ quản nền tảng thương mại điện tử thuộc đối tượng khấu trừ, nộ | Còn hiệu lực | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=46 |
| 78/2025/QH15: Luật sửa đổi, bổ sung một số điều của Luật Chất lượng sản phẩm, hàng hóa số 78/2025/QH15 | 2025-06-18 | Điều 34b. Bảo đảm chất lượng hàng hóa kinh doanh trên nền tảng số phục vụ giao dịch điện t | Còn hiệu lực | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/78/2025/QH15?dieu=34b |

Đạt khi: Gán được đúng một loại, trích định nghĩa của loại đó từ Điều đã tra, và nêu chức năng nào của sản phẩm khớp với từng yếu tố trong định nghĩa.
Chưa đạt khi: Không dùng ở bước này (phân loại chỉ có Đạt hoặc Chưa xác định).
Chưa xác định khi: Dữ kiện về chức năng đặt hàng / liên lạc / thanh toán chưa rõ, hoặc sản phẩm khớp hai loại. Ghi loại có thể có và hỏi thêm.

Kết quả: ⬜ (chưa đánh giá)

### W2. Chạy beta, miễn phí, không thu phí có nằm ngoài luật không?

Dữ kiện cần: `f_fee`, `f_scale`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử | 1,2 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=1 |
| 104/2025/QH15: LUẬT TÌNH TRẠNG KHẨN CẤP (tìm thấy qua truy vấn) | 23 | Còn hiệu lực | https://tainguyenluat.com/doc/104/2025/QH15?dieu=23 |
| 27/2018/QH14: Luật Đo đạc và bản đồ số 27/2018/QH14 (tìm thấy qua truy vấn) | 54 | Còn hiệu lực | https://tainguyenluat.com/doc/27/2018/QH14?dieu=54 |
| 13/2017/QH14: Luật Cảnh vệ số 13/2017/QH14 (tìm thấy qua truy vấn) | 7 | Còn hiệu lực | https://tainguyenluat.com/doc/13/2017/QH14?dieu=7 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d (tìm thấy qua truy vấn) | 43 | Còn hiệu lực | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=43 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d (tìm thấy qua truy vấn) | 42 | Còn hiệu lực | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=42 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d (tìm thấy qua truy vấn) | 46 | Còn hiệu lực | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=46 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2026-06-30 | Điều 43. Khấu trừ, nộp thay số thuế đã khấu trừ đối với hoạt động kinh doanh trên nền tảng | Còn hiệu lực | Khấu trừ, nộp thay số thuế đã khấu trừ đối với hoạ | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=43 |
| 253/2026/ND-CP: Nghị định số 253/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2026-06-30 | Điều 67. Khấu trừ thuế, khai thuế thay, nộp thuế thay | Còn hiệu lực | Khấu trừ, nộp thay số thuế đã khấu trừ đối với hoạ | https://tainguyenluat.com/doc/253/2026/ND-CP?dieu=67 |
| 89/2026/TT-BTC: Thông tư số 89/2026/TT-BTC Quy định chi tiết một số điều của Luật Quản lý thuế và Nghị địn | 2026-06-30 | Điều 31. Khai, nộp thuế của nhà cung cấp nước ngoài; hồ sơ khai thuế của cá nhân không cư  | Còn hiệu lực | Khấu trừ, nộp thay số thuế đã khấu trừ đối với hoạ | https://tainguyenluat.com/doc/89/2026/TT-BTC?dieu=31 |
| 91/2026/TT-BTC: Thông tư số 91/2026/TT-BTC Quy định một số điều của Luật Quản lý thuế và Nghị định số 254/ | 2026-06-30 | Điều 25. Hiệu lực thi hành | Còn hiệu lực | Trực tiếp khai thuế, tính thuế, nộp thuế của cá nh | https://tainguyenluat.com/doc/91/2026/TT-BTC?dieu=25 |
| 215/2026/ND-CP: Nghị định số 215/2026/NĐ-CP Về an ninh hàng không | 2026-06-18 | Điều 73. Trách nhiệm của tổ chức, cá nhân tham gia hoạt động hàng không dân dụng | Còn hiệu lực | Thông tin về tổ chức, cá nhân tham gia hoạt động đ | https://tainguyenluat.com/doc/215/2026/ND-CP?dieu=73 |
| 212/2026/ND-CP: Nghị định quy định về điều kiện năng lực hoạt động xây dựng, Hệ thống thông tin, Cơ sở dữ  | 2026-06-17 | Điều 18. Dữ liệu năng lực hoạt động xây dựng của tổ chức, cá nhân tham gia hoạt động xây d | Còn hiệu lực | Thông tin về tổ chức, cá nhân tham gia hoạt động đ | https://tainguyenluat.com/doc/212/2026/ND-CP?dieu=18 |
| 190/2026/ND-CP: Nghị định 190/2026/NĐ-CP QUY ĐỊNH CHI TIẾT MỘT SỐ ĐIỀU CỦA LUẬT TÌNH TRẠNG KHẨN CẤP | 2026-05-29 | Điều 6. Chính sách đối với cơ quan, tổ chức, cá nhân tham gia, phối hợp, cộng tác, hỗ trợ  | Còn hiệu lực | Chế độ, chính sách đối với tổ chức, cá nhân tham g | https://tainguyenluat.com/doc/190/2026/ND-CP?dieu=6 |
| 68/2026/ND-CP: Nghị định 68/2026/NĐ-CP Quy định về chính sách thuế và quản lý thuế đối với hộ kinh doanh, | 2026-03-05 | Điều 11. Khai thuế, khấu trừ thuế đối với hoạt động kinh doanh trên nền tảng thương mại đi | Hết hiệu lực một phần | Khấu trừ, nộp thay số thuế đã khấu trừ đối với hoạ | https://tainguyenluat.com/doc/68/2026/ND-CP?dieu=11 |
| 130/2025/QH15: Luật Hàng không dân dụng Việt Nam số 130/2025/QH15 | 2025-12-10 | Điều 98. Trách nhiệm bảo đảm an ninh hàng không của tổ chức, cá nhân tham gia hoạt động hà | Còn hiệu lực | Thông tin về tổ chức, cá nhân tham gia hoạt động đ | https://tainguyenluat.com/doc/130/2025/QH15?dieu=98 |
| 108/2025/QH15: Luật Quản lý thuế số 108/2025/QH15 | 2025-12-10 | Điều 13. Khai thuế, khoản thu khác; tính thuế, khoản thu khác; khấu trừ thuế đối với hộ ki | Còn hiệu lực | Khấu trừ, nộp thay số thuế đã khấu trừ đối với hoạ | https://tainguyenluat.com/doc/108/2025/QH15?dieu=13 |

Đạt khi: Tìm thấy Điều quy định ngưỡng hoặc ngoại lệ về phí / thử nghiệm / quy mô, và sản phẩm nằm đúng trong ngoại lệ đó.
Chưa đạt khi: Điều tra được nói rõ sản phẩm thuộc phạm vi áp dụng (ví dụ áp dụng cho mọi tổ chức, cá nhân tham gia hoạt động) và không có ngoại lệ nào khớp.
Chưa xác định khi: Không tìm thấy Điều nào nói về miễn phí / thử nghiệm. Đừng suy 'không thấy thì được miễn'; ghi 'Chưa xác định' kèm các Điều đã đọc.

Kết quả: ⬜ (chưa đánh giá)

## 2. Tư cách và đăng ký

### W3. Chủ quản có phải đứng tên pháp nhân (công ty) để vận hành loại nền tảng này không?

Dữ kiện cần: `f_entity`, `f_model`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử | 14 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=14 |
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử (tìm thấy qua truy vấn) | 16 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=16 |
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử (tìm thấy qua truy vấn) | 4 | Chưa khẳng định được | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=4 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử | 2026-06-30 | Điều 26. Điều kiện về quản lý và vận hành nền tảng thương mại điện tử trung gian, mạng xã  | Chưa khẳng định được | Quản lý và vận hành nền tảng thương mại điện tử | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=26 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2026-06-30 | Điều 46. Trách nhiệm của chủ quản nền tảng thương mại điện tử thuộc đối tượng khấu trừ, nộ | Còn hiệu lực | Quản lý và vận hành nền tảng thương mại điện tử | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=46 |
| 89/2026/TT-BTC: Thông tư số 89/2026/TT-BTC Quy định chi tiết một số điều của Luật Quản lý thuế và Nghị địn | 2026-06-30 | Điều 33. Khai thuế, nộp thay số thuế đã khấu trừ của chủ quản nền tảng thương mại điện tử, | Còn hiệu lực | Quản lý và vận hành nền tảng thương mại điện tử | https://tainguyenluat.com/doc/89/2026/TT-BTC?dieu=33 |
| 68/2026/ND-CP: Nghị định 68/2026/NĐ-CP Quy định về chính sách thuế và quản lý thuế đối với hộ kinh doanh, | 2026-03-05 | Điều 11. Khai thuế, khấu trừ thuế đối với hoạt động kinh doanh trên nền tảng thương mại đi | Hết hiệu lực một phần | Quản lý và vận hành nền tảng thương mại điện tử | https://tainguyenluat.com/doc/68/2026/ND-CP?dieu=11 |

Đạt khi: Điều áp dụng cho loại nền tảng của sản phẩm không đòi pháp nhân, hoặc chủ quản hiện đã là pháp nhân.
Chưa đạt khi: Điều áp dụng cho loại nền tảng của sản phẩm đòi pháp nhân mà chủ quản đang là cá nhân hoặc hộ kinh doanh.
Chưa xác định khi: Chưa chốt được loại nền tảng ở W1.

Kết quả: ⬜ (chưa đánh giá)

### W4. Phải thông báo hay đăng ký với cơ quan quản lý; trước khi vận hành hay sau; hồ sơ gồm gì; có điều kiện về nhân sự, đề án không?

Dữ kiện cần: `f_model`, `f_order`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử | 14,41 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=14 |
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử | 25,26,27,53 | Chưa khẳng định được | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=25 |
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử (tìm thấy qua truy vấn) | 35 | Chưa khẳng định được | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=35 |
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử (tìm thấy qua truy vấn) | 29 | Chưa khẳng định được | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=29 |
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử (tìm thấy qua truy vấn) | 34 | Chưa khẳng định được | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=34 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2026-06-30 | Điều 46. Trách nhiệm của chủ quản nền tảng thương mại điện tử thuộc đối tượng khấu trừ, nộ | Còn hiệu lực | Quản lý và vận hành nền tảng thương mại điện tử | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=46 |
| 89/2026/TT-BTC: Thông tư số 89/2026/TT-BTC Quy định chi tiết một số điều của Luật Quản lý thuế và Nghị địn | 2026-06-30 | Điều 33. Khai thuế, nộp thay số thuế đã khấu trừ của chủ quản nền tảng thương mại điện tử, | Còn hiệu lực | Quản lý và vận hành nền tảng thương mại điện tử | https://tainguyenluat.com/doc/89/2026/TT-BTC?dieu=33 |
| 175/2026/ND-CP: Nghị định 175/2026/NĐ-CP Quy định về tổ chức, hoạt động của chương trình, dự án tài chính  | 2026-05-15 | Điều 4. Thẩm quyền sửa đổi, bổ sung, chấm dứt thực hiện và thu hồi Giấy chứng nhận đăng ký | Còn hiệu lực | Hồ sơ đăng ký, sửa đổi, bổ sung đăng ký, chấm dứt  | https://tainguyenluat.com/doc/175/2026/ND-CP?dieu=4 |
| 17/2026/TT-BCT: Thông tư số 17/2026/TT-BCT Hướng dẫn thực hiện một số nội dung tiêu chí thuộc Bộ tiêu chí  | 2026-03-31 | Điều 10. Nội dung tiêu chí | Còn hiệu lực | Điều kiện về quản lý và vận hành nền tảng thương m | https://tainguyenluat.com/doc/17/2026/TT-BCT?dieu=10 |
| 68/2026/ND-CP: Nghị định 68/2026/NĐ-CP Quy định về chính sách thuế và quản lý thuế đối với hộ kinh doanh, | 2026-03-05 | Điều 11. Khai thuế, khấu trừ thuế đối với hoạt động kinh doanh trên nền tảng thương mại đi | Hết hiệu lực một phần | Quản lý và vận hành nền tảng thương mại điện tử | https://tainguyenluat.com/doc/68/2026/ND-CP?dieu=11 |
| 131/2025/QH15: Luật sửa đổi, bổ sung một số điều của Luật Sở hữu trí tuệ số 131/2025/QH15 | 2025-12-10 | Điều 11b. Chuyển đổi số hoạt động sở hữu trí tuệ | Còn hiệu lực | Hồ sơ đăng ký, sửa đổi, bổ sung đăng ký, chấm dứt  | https://tainguyenluat.com/doc/131/2025/QH15?dieu=11b |
| 24/2025/ND-CP: Nghị định số 24/2025/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 98/2020/NĐ-CP ngà | 2025-02-21 | Điều 53a. Hành vi vi phạm trong giao dịch trên không gian mạng | Còn hiệu lực | Điều kiện về quản lý và vận hành nền tảng thương m | https://tainguyenluat.com/doc/24/2025/ND-CP?dieu=53a |
| 19/2023/QH15: Luật Bảo vệ quyền lợi người tiêu dùng số 19/2023/QH15 | 2023-06-20 | Điều 39. Trách nhiệm của tổ chức, cá nhân kinh doanh với người tiêu dùng trong giao dịch t | Hết hiệu lực một phần | Điều kiện về quản lý và vận hành nền tảng thương m | https://tainguyenluat.com/doc/19/2023/QH15?dieu=39 |
| 58/2022/ND-CP: Nghị định số 58/2022/NĐ-CP Về đăng ký và quản lý hoạt động của các tổ chức phi chính phủ n | 2022-08-31 | Điều 7. Thẩm quyền cấp, gia hạn, sửa đổi, bổ sung, cấp lại, đình chỉ, chấm dứt hoạt động v | Còn hiệu lực | Hồ sơ đăng ký, sửa đổi, bổ sung đăng ký, chấm dứt  | https://tainguyenluat.com/doc/58/2022/ND-CP?dieu=7 |
| 81/2018/ND-CP: Nghị định số 81/2018/NĐ-CP Quy định chi tiết Luật Thương mại về hoạt động xúc tiến thương  | 2018-05-22 | Điều 30. Đăng ký sửa đổi, bổ sung nội dung tổ chức hội chợ, triển lãm thương mại | Hết hiệu lực một phần | Hồ sơ đăng ký, sửa đổi, bổ sung đăng ký, chấm dứt  | https://tainguyenluat.com/doc/81/2018/ND-CP?dieu=30 |

Đạt khi: Đã có xác nhận thông báo / đăng ký đúng loại (dẫn số xác nhận), hoặc sản phẩm chưa vận hành chính thức và đã lên lịch làm thủ tục trước ngày vận hành.
Chưa đạt khi: Sản phẩm đã vận hành (kể cả beta mở cho người ngoài) mà chưa có xác nhận, trong khi Điều tra được nói phải có trước khi vận hành.
Chưa xác định khi: Chưa rõ beta có tính là vận hành không, hoặc chưa rõ loại nền tảng.

Kết quả: ⬜ (chưa đánh giá)

### W5. Trên nền tảng đã công khai những thông tin mà luật yêu cầu chưa (chủ quản, quyền nghĩa vụ các bên, cách khiếu nại, chính sách bảo mật...)?

Dữ kiện cần: `f_model`, `f_policy`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử | 4,5,6,7 | Chưa khẳng định được | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=4 |
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử | 15 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=15 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d (tìm thấy qua truy vấn) | 46 | Còn hiệu lực | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=46 |
| 89/2026/TT-BTC: Thông tư số 89/2026/TT-BTC Quy định chi tiết một số điều của Luật Quản lý thuế và Nghị địn (tìm thấy qua truy vấn) | 33 | Còn hiệu lực | https://tainguyenluat.com/doc/89/2026/TT-BTC?dieu=33 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d (tìm thấy qua truy vấn) | 40 | Còn hiệu lực | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=40 |
| 23/2023/TT-BKHCN: Thông tư số 23/2023/TT-BKHCN Quy định chi tiết một số điều của Luật Sở hữu trí tuệ và biện (tìm thấy qua truy vấn) | 38 | Còn hiệu lực | https://tainguyenluat.com/doc/23/2023/TT-BKHCN?dieu=38 |
| 108/2025/QH15: Luật Quản lý thuế số 108/2025/QH15 (tìm thấy qua truy vấn) | 39 | Còn hiệu lực | https://tainguyenluat.com/doc/108/2025/QH15?dieu=39 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 11/2026/QH16: Luật số 11/2026/QH16 luật Sửa đổi, bổ sung một số điều của Luật Hải quan | 2026-08-23 | Điều 1. Sửa đổi, bổ sung một số điều của Luật Hải quan | Chưa có hiệu lực | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/11/2026/QH16?dieu=1 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2026-06-30 | Điều 46. Trách nhiệm của chủ quản nền tảng thương mại điện tử thuộc đối tượng khấu trừ, nộ | Còn hiệu lực | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=46 |
| 89/2026/TT-BTC: Thông tư số 89/2026/TT-BTC Quy định chi tiết một số điều của Luật Quản lý thuế và Nghị địn | 2026-06-30 | Điều 33. Khai thuế, nộp thay số thuế đã khấu trừ của chủ quản nền tảng thương mại điện tử, | Còn hiệu lực | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/89/2026/TT-BTC?dieu=33 |
| 90/2026/TT-BTC: Thông tư số 90/2026/TT-BTC Quy định về đăng ký thuế | 2026-06-30 | Điều 4. Đối tượng đăng ký thuế | Chưa khẳng định được | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/90/2026/TT-BTC?dieu=4 |
| 73/2026/ND-CP: Nghị định 73/2026/NĐ-CP Quy định chi tiết và hướng dẫn thi hành một số điều của Luật Ngân  | 2026-03-10 | Điều 39. Trách nhiệm của cơ quan nhà nước trong việc kiểm tra, giám sát thực hiện công kha | Còn hiệu lực | Nhiệm vụ, trách nhiệm và quyền hạn của các cơ quan | https://tainguyenluat.com/doc/73/2026/ND-CP?dieu=39 |
| 18/2026/TT-BTC: Thông tư 18/2026/TT-BTC Quy định về hồ sơ, thủ tục quản lý thuế đối với hộ kinh doanh, cá  | 2026-03-05 | Điều 9. Hiệu lực thi hành | Hết hiệu lực một phần | Khai thuế, nộp thay số thuế đã khấu trừ của chủ qu | https://tainguyenluat.com/doc/18/2026/TT-BTC?dieu=9 |
| 48/2025/TT-BKHCN: Thông tư số 48/2025/TT-BKHCN Hướng dẫn về quản lý và sử dụng tài nguyên Internet | 2025-12-25 | Điều 19. Trình tự, thủ tục giải quyết khiếu nại | Còn hiệu lực | Trình tự, thủ tục giải quyết khiếu nại | https://tainguyenluat.com/doc/48/2025/TT-BKHCN?dieu=19 |
| 320/2025/ND-CP: Nghị định số 320/2025/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2025-12-15 | Điều 3. Thu nhập chịu thuế | Hết hiệu lực một phần | Khai thuế, nộp thay số thuế đã khấu trừ của chủ qu | https://tainguyenluat.com/doc/320/2025/ND-CP?dieu=3 |
| 108/2025/QH15: Luật Quản lý thuế số 108/2025/QH15 | 2025-12-10 | Điều 13. Khai thuế, khoản thu khác; tính thuế, khoản thu khác; khấu trừ thuế đối với hộ ki | Còn hiệu lực | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/108/2025/QH15?dieu=13 |
| 127/2025/QH15: LUẬT THI HÀNH ÁN HÌNH SỰ SỐ 127/2025/QH15 | 2025-12-10 | Điều 166. Trình tự, thủ tục giải quyết khiếu nại lần đầu trong thi hành án hình sự | Hết hiệu lực một phần | Trình tự, thủ tục giải quyết khiếu nại | https://tainguyenluat.com/doc/127/2025/QH15?dieu=166 |

Đạt khi: Mỗi mục công khai tra được đều có trang / đoạn tương ứng trên sản phẩm (dẫn URL hoặc ảnh chụp), đặt ở chỗ dễ thấy.
Chưa đạt khi: Có mục công khai mà sản phẩm chưa có.
Chưa xác định khi: Không có quyền xem sản phẩm thật hoặc chưa quét được trang chính sách.

Kết quả: ⬜ (chưa đánh giá)

## 3. Người dùng và người bán

### W6. Phải xác thực danh tính người bán trước khi cho đăng bán không; từ khi nào; xác thực kiểu gì?

Dữ kiện cần: `f_model`, `f_order`, `f_kyc`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử | 17 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=17 |
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử | 18 | Chưa khẳng định được | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=18 |
| 26/2023/QH15: Căn cước (tìm thấy qua truy vấn) | 32 | Còn hiệu lực | https://tainguyenluat.com/doc/26/2023/QH15?dieu=32 |
| 26/2023/QH15: Căn cước (tìm thấy qua truy vấn) | 40 | Còn hiệu lực | https://tainguyenluat.com/doc/26/2023/QH15?dieu=40 |
| 26/2023/QH15: Căn cước (tìm thấy qua truy vấn) | 35 | Còn hiệu lực | https://tainguyenluat.com/doc/26/2023/QH15?dieu=35 |
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử (tìm thấy qua truy vấn) | 12 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=12 |
| 116/2025/QH15: LUẬT AN NINH MẠNG SỐ 116/2025/QH15 (tìm thấy qua truy vấn) | 25 | Hết hiệu lực một phần | https://tainguyenluat.com/doc/116/2025/QH15?dieu=25 |
| 116/2025/QH15: LUẬT AN NINH MẠNG SỐ 116/2025/QH15 (tìm thấy qua truy vấn) | 41 | Hết hiệu lực một phần | https://tainguyenluat.com/doc/116/2025/QH15?dieu=41 |
| 116/2025/QH15: LUẬT AN NINH MẠNG SỐ 116/2025/QH15 (tìm thấy qua truy vấn) | 13 | Hết hiệu lực một phần | https://tainguyenluat.com/doc/116/2025/QH15?dieu=13 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 372/2026/ND-CP: Nghị định số 372/2026/NĐ-CP Quy định về hoạt động định danh, xác thực, truy xuất nguồn gốc | 2026-09-29 | Điều 27. Hình thức khai thác, sử dụng và chia sẻ thông tin, dữ liệu về | Chưa có hiệu lực | Kết nối, chia sẻ, khai thác, sử dụng thông tin tro | https://tainguyenluat.com/doc/372/2026/ND-CP?dieu=27 |
| 333/2026/ND-CP: Nghị định số 333/2026/NĐ-CP quy định chi tiết một số điều và biện pháp thi hành Luật An ni | 2026-08-19 | Điều 17. Biện pháp bảo đảm an ninh thông tin mạng | Chưa khẳng định được | Bảo đảm an ninh thông tin mạng | https://tainguyenluat.com/doc/333/2026/ND-CP?dieu=17 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2026-06-30 | Điều 46. Trách nhiệm của chủ quản nền tảng thương mại điện tử thuộc đối tượng khấu trừ, nộ | Còn hiệu lực | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=46 |
| 89/2026/TT-BTC: Thông tư số 89/2026/TT-BTC Quy định chi tiết một số điều của Luật Quản lý thuế và Nghị địn | 2026-06-30 | Điều 33. Khai thuế, nộp thay số thuế đã khấu trừ của chủ quản nền tảng thương mại điện tử, | Còn hiệu lực | Đặt hàng trên nền tảng thương mại điện tử có chức  | https://tainguyenluat.com/doc/89/2026/TT-BTC?dieu=33 |
| 12/2026/TTLT-BCA-BQP-TANDTC-VKSNDTC: Thông tư liên tịch số 12/2026/TTLT-BCA-BQP-TANDTC-VKSNDTC Quy định về phối hợp trong việc  | 2026-06-30 | Điều 13. Bảo đảm an toàn thông tin, an ninh mạng | Còn hiệu lực | Bảo đảm an ninh thông tin mạng | https://tainguyenluat.com/doc/12/2026/TTLT-BCA-BQP-TANDTC-VKSNDTC?dieu=13 |
| 117/2026/TT-BCA: Thông tư số 117/2026/TT-BCA Quy định chi tiết quy trình thu thập, cập nhật, điều chỉnh, tr | 2026-06-29 | Điều 13. Phương thức kết nối, chia sẻ thông tin giữa Cơ sở dữ liệu căn cước với cơ sở dữ l | Còn hiệu lực | Kết nối, chia sẻ, khai thác, sử dụng thông tin tro | https://tainguyenluat.com/doc/117/2026/TT-BCA?dieu=13 |
| 18/2026/NQ-CP: Nghị quyết về cắt giảm, phân cấp, đơn giản hóa thủ tục hành chính, điều kiện đầu tư kinh d | 2026-04-29 | Điều 1. Cơ quan, tổ chức, doanh nghiệp được cung cấp dịch vụ mạng xã hội theo các quy định | Còn hiệu lực | Trách nhiệm của doanh nghiệp cung cấp dịch vụ trên | https://tainguyenluat.com/doc/18/2026/NQ-CP?dieu=1 |
| 342/2025/ND-CP: Nghị định số 342/2025/NĐ-CP Quy định chi tiết một số điều của Luật Quảng cáo | 2025-12-26 | Điều 19. Thông báo thông tin liên hệ, lưu trữ thông tin hồ sơ hoạt động quảng cáo; chế độ  | Còn hiệu lực | Trách nhiệm của doanh nghiệp cung cấp dịch vụ trên | https://tainguyenluat.com/doc/342/2025/ND-CP?dieu=19 |
| 116/2025/QH15: LUẬT AN NINH MẠNG SỐ 116/2025/QH15 | 2025-12-10 | Điều 25. Bảo đảm an ninh thông tin mạng | Hết hiệu lực một phần | Bảo đảm an ninh thông tin mạng | https://tainguyenluat.com/doc/116/2025/QH15?dieu=25 |
| 126/2025/QH15: Luật Báo chí số 126/2025/QH15 | 2025-12-10 | Điều 30. Trách nhiệm của cơ quan báo chí khi mở kênh nội dung của cơ quan báo chí trên khô | Còn hiệu lực | Trách nhiệm của doanh nghiệp cung cấp dịch vụ trên | https://tainguyenluat.com/doc/126/2025/QH15?dieu=30 |

Đạt khi: Có cơ chế xác thực khớp phương thức mà Điều tra được chấp nhận, hoặc mốc áp dụng chưa tới và có kế hoạch.
Chưa đạt khi: Mốc áp dụng đã tới mà sản phẩm cho bán không xác thực; hoặc mốc chưa tới nhưng sản phẩm chưa có kế hoạch (xếp Chưa đạt, ghi 'chưa tới hạn' kèm ngày).
Chưa xác định khi: Mốc áp dụng chỉ thấy ở nguồn thứ cấp, không thấy trong văn bản kho. Ghi rõ nguồn.

Kết quả: ⬜ (chưa đánh giá)

### W7. Có kiểm duyệt, gỡ bỏ tin đăng hàng cấm / hàng giả / hàng vi phạm không; kịp thời hạn nào khi cơ quan yêu cầu?

Dữ kiện cần: `f_goods`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử | 6,17 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=6 |
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử | 21 | Chưa khẳng định được | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=21 |
| 78/2025/QH15: Luật sửa đổi, bổ sung một số điều của Luật Chất lượng sản phẩm, hàng hóa số 78/2025/QH15 (tìm thấy qua truy vấn) | 34b | Còn hiệu lực | https://tainguyenluat.com/doc/78/2025/QH15?dieu=34b |
| 88/2025/ND-CP: Nghị định số 88/2025/NĐ-CP Quy định chi tiết và hướng dẫn một số điều của Nghị quyết số 19 (tìm thấy qua truy vấn) | 13 | Hết hiệu lực một phần | https://tainguyenluat.com/doc/88/2025/ND-CP?dieu=13 |
| 24/2025/ND-CP: Nghị định số 24/2025/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 98/2020/NĐ-CP ngà (tìm thấy qua truy vấn) | 53a | Còn hiệu lực | https://tainguyenluat.com/doc/24/2025/ND-CP?dieu=53a |
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử (tìm thấy qua truy vấn) | 22 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=22 |
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử (tìm thấy qua truy vấn) | 17 | Chưa khẳng định được | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=17 |
| 01/VBHN-BCT: Văn bản hợp nhất số 01/VBHN-BCT Quy định xử phạt vi phạm hành chính trong hoạt động thương (tìm thấy qua truy vấn) | 84 | Còn hiệu lực | https://tainguyenluat.com/doc/01/VBHN-BCT?dieu=84 |
| 98/2020/ND-CP: Nghị định số 98/2020/NĐ-CP Quy định xử phạt vi phạm hành chính trong hoạt động thương mại, (tìm thấy qua truy vấn) | 65 | Hết hiệu lực một phần | https://tainguyenluat.com/doc/98/2020/ND-CP?dieu=65 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 314/2026/ND-CP: Nghị định số 314/2026/NĐ-CP quy định hoạt động của sàn dữ liệu | 2026-08-08 | Điều 31. Trách nhiệm của tổ chức kinh doanh dịch vụ sàn dữ liệu | Chưa khẳng định được | Trách nhiệm ngăn chặn, gỡ bỏ thông tin, tạm dừng h | https://tainguyenluat.com/doc/314/2026/ND-CP?dieu=31 |
| 34/2026/TT-BCT: Thông tư số 34/2026/TT-BCT Quy định về quản lý chất lượng sản phẩm, hàng hóa thuộc trách n | 2026-06-30 | Điều 7. Bảo đảm chất lượng sản phẩm, hàng hóa | Còn hiệu lực | Bảo đảm chất lượng hàng hóa kinh doanh trên nền tả | https://tainguyenluat.com/doc/34/2026/TT-BCT?dieu=7 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2026-06-30 | Điều 46. Trách nhiệm của chủ quản nền tảng thương mại điện tử thuộc đối tượng khấu trừ, nộ | Còn hiệu lực | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=46 |
| 109/2026/ND-CP: Nghị định 109/2026/NĐ-CP Quy định xử phạt vi phạm hành chính trong lĩnh vực bổ trợ tư pháp | 2026-04-01 | Điều 36. Hành vi vi phạm quy định về hoạt động của hòa giải viên thương mại | Còn hiệu lực | Hành vi vi phạm về bảo vệ thông tin cá nhân trong  | https://tainguyenluat.com/doc/109/2026/ND-CP?dieu=36 |
| 104/2026/ND-CP: Nghị định 104/2026/NĐ-CP Quy định việc lập dự toán, quản lý, sử dụng và quyết toán chi thư | 2026-03-31 | Điều 12. Lập dự toán, quản lý, sử dụng và quyết toán kinh phí thực hiện chuẩn bị, phê duyệ | Còn hiệu lực | Lập kế hoạch vốn đầu tư công hằng năm, quản lý, gi | https://tainguyenluat.com/doc/104/2026/ND-CP?dieu=12 |
| 85/2026/ND-CP: Nghị định 85/2026/NĐ-CP Về bảo hiểm hưu trí bổ sung | 2026-03-25 | Điều 42. Trách nhiệm của các tổ chức cung cấp dịch vụ liên quan tới việc thiết lập, hoạt đ | Còn hiệu lực | Trách nhiệm ngăn chặn, gỡ bỏ thông tin, tạm dừng h | https://tainguyenluat.com/doc/85/2026/ND-CP?dieu=42 |
| 73/2026/ND-CP: Nghị định 73/2026/NĐ-CP Quy định chi tiết và hướng dẫn thi hành một số điều của Luật Ngân  | 2026-03-10 | Điều 42. Lập kế hoạch đầu tư công trung hạn, lập dự toán, thanh toán, quyết toán ngân sách | Còn hiệu lực | Lập kế hoạch vốn đầu tư công hằng năm, quản lý, gi | https://tainguyenluat.com/doc/73/2026/ND-CP?dieu=42 |
| 37/2026/ND-CP: Nghị định số 37/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng dẫ | 2026-01-23 | Điều 70. Bảo đảm chất lượng hàng hóa kinh doanh trên nền tảng số phục vụ giao dịch điện tử | Hết hiệu lực một phần | Bảo đảm chất lượng hàng hóa kinh doanh trên nền tả | https://tainguyenluat.com/doc/37/2026/ND-CP?dieu=70 |
| 135/2025/QH15: Luật Xây dựng số 135/2025/QH15 | 2025-12-10 | Điều 79. Thanh toán, quyết toán vốn đầu tư dự án đầu tư xây dựng | Còn hiệu lực | Lập kế hoạch vốn đầu tư công hằng năm, quản lý, gi | https://tainguyenluat.com/doc/135/2025/QH15?dieu=79 |
| 126/2025/QH15: Luật Báo chí số 126/2025/QH15 | 2025-12-10 | Điều 35. Gỡ bỏ thông tin vi phạm, thu hồi sản phẩm báo chí in | Còn hiệu lực | Trách nhiệm ngăn chặn, gỡ bỏ thông tin, tạm dừng h | https://tainguyenluat.com/doc/126/2025/QH15?dieu=35 |

Đạt khi: Có quy trình (tự động hoặc người) khớp từng nghĩa vụ tra được, có cách gỡ khi cơ quan yêu cầu.
Chưa đạt khi: Cho đăng tự do không kiểm / không có cách gỡ, trong khi Điều tra được yêu cầu.
Chưa xác định khi: Nghĩa vụ phụ thuộc loại nền tảng hoặc quy mô mà Điều tra được nêu, chưa xác định được sản phẩm thuộc nhóm nào.

Kết quả: ⬜ (chưa đánh giá)

### W8. Phải lưu thông tin tin đăng và giao dịch bao lâu; có công cụ cho người bán tải dữ liệu không?

Dữ kiện cần: `f_order`, `f_retention`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử | 17 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=17 |
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử (tìm thấy qua truy vấn) | 16 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=16 |
| 113/2025/ND-CP: Nghị định số 113/2025/NĐ-CP Quy định chi tiết một số điều của Luật Lưu trữ (tìm thấy qua truy vấn) | 22 | Còn hiệu lực | https://tainguyenluat.com/doc/113/2025/ND-CP?dieu=22 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử | 2026-06-30 | Điều 18. Trách nhiệm của chủ quản nền tảng thương mại điện tử trung gian | Chưa khẳng định được | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=18 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2026-06-30 | Điều 46. Trách nhiệm của chủ quản nền tảng thương mại điện tử thuộc đối tượng khấu trừ, nộ | Còn hiệu lực | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=46 |
| 89/2026/TT-BTC: Thông tư số 89/2026/TT-BTC Quy định chi tiết một số điều của Luật Quản lý thuế và Nghị địn | 2026-06-30 | Điều 33. Khai thuế, nộp thay số thuế đã khấu trừ của chủ quản nền tảng thương mại điện tử, | Còn hiệu lực | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/89/2026/TT-BTC?dieu=33 |
| 56/2025/TT-BCA: Thông tư số 56/2025/TT-BCA Quy định lưu trữ số tài liệu hình thành phổ biến trong Công an  | 2025-07-01 | Điều 15. Kho Lưu trữ số tài liệu hình thành phổ biến trong Công an nhân dân | Còn hiệu lực | Chức năng hỗ trợ vận hành Kho lưu trữ số | https://tainguyenluat.com/doc/56/2025/TT-BCA?dieu=15 |
| 113/2025/ND-CP: Nghị định số 113/2025/NĐ-CP Quy định chi tiết một số điều của Luật Lưu trữ | 2025-06-03 | Điều 22. Chức năng hỗ trợ vận hành Kho lưu trữ số | Còn hiệu lực | Chức năng hỗ trợ vận hành Kho lưu trữ số | https://tainguyenluat.com/doc/113/2025/ND-CP?dieu=22 |
| 36/2024/QH15: Trật tự, an toàn giao thông đường bộ | 2024-06-27 | Điều 52. Bảo đảm trật tự, an toàn giao thông đường bộ đối với xe quá khổ giới hạn, xe quá  | Còn hiệu lực | Chức năng hỗ trợ vận hành Kho lưu trữ số | https://tainguyenluat.com/doc/36/2024/QH15?dieu=52 |
| 33/2024/QH15: Luật Lưu trữ số 33/2024/QH15 | 2024-06-21 | Điều 35. Kho lưu trữ số | Hết hiệu lực một phần | Chức năng hỗ trợ vận hành Kho lưu trữ số | https://tainguyenluat.com/doc/33/2024/QH15?dieu=35 |

Đạt khi: Thời gian lưu thực tế của hệ thống không ngắn hơn mức Điều tra được cho đúng loại tin / hợp đồng.
Chưa đạt khi: Có cơ chế tự xoá sớm hơn mức Điều tra được.
Chưa xác định khi: Chưa biết hệ thống lưu / xoá thế nào.

Kết quả: ⬜ (chưa đánh giá)

### W9. Người mua / người bán gửi phản ánh, khiếu nại ở đâu; nền tảng phải làm gì khi có tranh chấp?

Dữ kiện cần: `f_order`, `f_scale`, `f_complaint`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử | 7,18 | Chưa khẳng định được | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=7 |
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử | 17 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=17 |
| 116/2025/UBTVQH15: Nghị quyết số 116/2025/UBTVQH15 Quy định về việc tiếp công dân, tiếp nhận, phân loại, xử l (tìm thấy qua truy vấn) | 26 | Còn hiệu lực | https://tainguyenluat.com/doc/116/2025/UBTVQH15?dieu=26 |
| 116/2025/UBTVQH15: Nghị quyết số 116/2025/UBTVQH15 Quy định về việc tiếp công dân, tiếp nhận, phân loại, xử l (tìm thấy qua truy vấn) | 29 | Còn hiệu lực | https://tainguyenluat.com/doc/116/2025/UBTVQH15?dieu=29 |
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử (tìm thấy qua truy vấn) | 30 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=30 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2026-06-30 | Điều 46. Trách nhiệm của chủ quản nền tảng thương mại điện tử thuộc đối tượng khấu trừ, nộ | Còn hiệu lực | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=46 |
| 89/2026/TT-BTC: Thông tư số 89/2026/TT-BTC Quy định chi tiết một số điều của Luật Quản lý thuế và Nghị địn | 2026-06-30 | Điều 32. Hồ sơ kê khai và nộp thay số thuế đã khấu trừ của tổ chức kinh doanh tại Việt Nam | Còn hiệu lực | Trách nhiệm của pháp nhân theo ủy quyền tại Việt N | https://tainguyenluat.com/doc/89/2026/TT-BTC?dieu=32 |
| 116/2025/UBTVQH15: Nghị quyết số 116/2025/UBTVQH15 Quy định về việc tiếp công dân, tiếp nhận, phân loại, xử l | 2025-12-24 | Điều 26. Đoàn đại biểu Quốc hội giám sát việc giải quyết khiếu nại, tố cáo, kiến nghị, phả | Còn hiệu lực | Đoàn đại biểu Quốc hội giám sát việc giải quyết kh | https://tainguyenluat.com/doc/116/2025/UBTVQH15?dieu=26 |
| 273/2025/ND-CP: Nghị định số Số: 273/2025/NĐ-CP Quy định về tổ chức và hoạt động thanh tra Công an nhân dâ | 2025-08-16 | Điều 42. Giải quyết kiến nghị, phản ánh, khiếu nại, tố cáo | Còn hiệu lực | Đoàn đại biểu Quốc hội giám sát việc giải quyết kh | https://tainguyenluat.com/doc/273/2025/ND-CP?dieu=42 |
| 24/2025/ND-CP: Nghị định số 24/2025/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 98/2020/NĐ-CP ngà | 2025-02-21 | Điều 53a. Hành vi vi phạm trong giao dịch trên không gian mạng | Còn hiệu lực | Trách nhiệm của pháp nhân theo ủy quyền tại Việt N | https://tainguyenluat.com/doc/24/2025/ND-CP?dieu=53a |
| 334/2017/UBTVQH14: Nghị quyết số 334/2017/UBTVQH14 Ban hành Quy chế tổ chức thực hiện một số hoạt động giám s | 2017-01-11 | Điều 8. Tổ chức thực hiện giám sát của Ủy ban thường vụ Quốc hội đối với việc giải quyết k | Còn hiệu lực | Đoàn đại biểu Quốc hội giám sát việc giải quyết kh | https://tainguyenluat.com/doc/334/2017/UBTVQH14?dieu=8 |
| 49/2014/ND-CP: Nghị định số 49/2014/NĐ-CP Về giám sát, kiểm tra, thanh tra đối với doanh nghiệp nhà nước  | 2014-05-20 | Điều 18. Giám sát thông qua việc tiếp nhận, xem xét, giải quyết các kiến nghị, phản ánh, k | Còn hiệu lực | Đoàn đại biểu Quốc hội giám sát việc giải quyết kh | https://tainguyenluat.com/doc/49/2014/ND-CP?dieu=18 |
| 42/2013/QH13: Luật Tiếp công dân số 42/2013/QH13 | 2013-11-25 | Điều 27. Trách nhiệm thông báo cho Ban tiếp công dân, người tiếp công dân về việc giải quy | Còn hiệu lực | Đoàn đại biểu Quốc hội giám sát việc giải quyết kh | https://tainguyenluat.com/doc/42/2013/QH13?dieu=27 |

Đạt khi: Có kênh tiếp nhận công khai đúng hình thức tra được và có quy trình xử lý.
Chưa đạt khi: Không có kênh, hoặc chỉ có kênh mà Điều tra được không chấp nhận.
Chưa xác định khi: Nghĩa vụ gắn với loại nền tảng, chức năng hoặc quy mô cụ thể trong Điều tra được: chưa xác định sản phẩm có thuộc không.

Kết quả: ⬜ (chưa đánh giá)

### W10. Hàng đã qua sử dụng, hàng kinh doanh có điều kiện, nhãn hàng, an toàn sản phẩm: người bán và nền tảng phải công khai / bảo đảm gì?

Dữ kiện cần: `f_goods`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử | 21 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=21 |
| 37/2026/ND-CP: Nghị định số 37/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng dẫn thi hành Luật Chất | 41 | Hết hiệu lực một phần | https://tainguyenluat.com/doc/37/2026/ND-CP?dieu=41 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d (tìm thấy qua truy vấn) | 42 | Còn hiệu lực | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=42 |
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử (tìm thấy qua truy vấn) | 11 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=11 |
| 78/2025/QH15: Luật sửa đổi, bổ sung một số điều của Luật Chất lượng sản phẩm, hàng hóa số 78/2025/QH15 (tìm thấy qua truy vấn) | 34b | Còn hiệu lực | https://tainguyenluat.com/doc/78/2025/QH15?dieu=34b |
| 37/2026/ND-CP: Nghị định số 37/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng dẫ (tìm thấy qua truy vấn) | 70 | Hết hiệu lực một phần | https://tainguyenluat.com/doc/37/2026/ND-CP?dieu=70 |
| 156/VBHN-VPQH: Văn bản hợp nhất số 156/VBHN-VPQH hợp nhất Luật Chất lượng sản phẩm, hàng hóa. (tìm thấy qua truy vấn) | 34b | Chưa khẳng định được | https://tainguyenluat.com/doc/156/VBHN-VPQH?dieu=34b |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử | 2026-06-30 | Điều 26. Điều kiện về quản lý và vận hành nền tảng thương mại điện tử trung gian, mạng xã  | Chưa khẳng định được | Trách nhiệm của người bán trên nền tảng thương mại | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=26 |
| 34/2026/TT-BCT: Thông tư số 34/2026/TT-BCT Quy định về quản lý chất lượng sản phẩm, hàng hóa thuộc trách n | 2026-06-30 | Điều 6. Ghi nhãn hàng hóa | Còn hiệu lực | Trách nhiệm ghi nhãn hàng hóa | https://tainguyenluat.com/doc/34/2026/TT-BCT?dieu=6 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2026-06-30 | Điều 42. Trực tiếp khai thuế, tính thuế, nộp thuế của cá nhân không cư trú có hoạt động ki | Còn hiệu lực | Trực tiếp khai thuế, tính thuế, nộp thuế của cá nh | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=42 |
| 89/2026/TT-BTC: Thông tư số 89/2026/TT-BTC Quy định chi tiết một số điều của Luật Quản lý thuế và Nghị địn | 2026-06-30 | Điều 31. Khai, nộp thuế của nhà cung cấp nước ngoài; hồ sơ khai thuế của cá nhân không cư  | Còn hiệu lực | Trực tiếp khai thuế, tính thuế, nộp thuế của cá nh | https://tainguyenluat.com/doc/89/2026/TT-BTC?dieu=31 |
| 91/2026/TT-BTC: Thông tư số 91/2026/TT-BTC Quy định một số điều của Luật Quản lý thuế và Nghị định số 254/ | 2026-06-30 | Điều 25. Hiệu lực thi hành | Còn hiệu lực | Trực tiếp khai thuế, tính thuế, nộp thuế của cá nh | https://tainguyenluat.com/doc/91/2026/TT-BTC?dieu=25 |
| 169/2026/ND-CP: Nghị định số 169/2026/NĐ-CP Quy định xử phạt vi phạm hành chính trong lĩnh vực hải quan | 2026-05-15 | Điều 23. Vi phạm quy định về ghi nhãn hàng hóa nhập khẩu | Còn hiệu lực | Trách nhiệm ghi nhãn hàng hóa | https://tainguyenluat.com/doc/169/2026/ND-CP?dieu=23 |
| 17/2026/TT-BCT: Thông tư số 17/2026/TT-BCT Hướng dẫn thực hiện một số nội dung tiêu chí thuộc Bộ tiêu chí  | 2026-03-31 | Điều 10. Nội dung tiêu chí | Còn hiệu lực | Trách nhiệm của người bán trên nền tảng thương mại | https://tainguyenluat.com/doc/17/2026/TT-BCT?dieu=10 |
| 68/2026/ND-CP: Nghị định 68/2026/NĐ-CP Quy định về chính sách thuế và quản lý thuế đối với hộ kinh doanh, | 2026-03-05 | Điều 11. Khai thuế, khấu trừ thuế đối với hoạt động kinh doanh trên nền tảng thương mại đi | Hết hiệu lực một phần | Trực tiếp khai thuế, tính thuế, nộp thuế của cá nh | https://tainguyenluat.com/doc/68/2026/ND-CP?dieu=11 |
| 78/2025/QH15: Luật sửa đổi, bổ sung một số điều của Luật Chất lượng sản phẩm, hàng hóa số 78/2025/QH15 | 2025-06-18 | Điều 34b. Bảo đảm chất lượng hàng hóa kinh doanh trên nền tảng số phục vụ giao dịch điện t | Còn hiệu lực | Trực tiếp khai thuế, tính thuế, nộp thuế của cá nh | https://tainguyenluat.com/doc/78/2025/QH15?dieu=34b |
| 24/2025/ND-CP: Nghị định số 24/2025/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 98/2020/NĐ-CP ngà | 2025-02-21 | Điều 53a. Hành vi vi phạm trong giao dịch trên không gian mạng | Còn hiệu lực | Trách nhiệm của người bán trên nền tảng thương mại | https://tainguyenluat.com/doc/24/2025/ND-CP?dieu=53a |

Đạt khi: Có biểu mẫu tin đăng và điều khoản người bán khớp từng thông tin bắt buộc tra được cho nhóm hàng của sản phẩm.
Chưa đạt khi: Cho đăng nhóm hàng mà Điều tra được yêu cầu giấy tờ / thông tin riêng nhưng biểu mẫu không hỏi.
Chưa xác định khi: Kho không có quy định riêng về hàng đã qua sử dụng. Đừng bịa; ghi 'kho chưa có'.

Kết quả: ⬜ (chưa đánh giá)

## 4. Dữ liệu cá nhân

### W11. Mỗi lần thu dữ liệu có cơ sở hợp pháp chưa; nếu dựa vào đồng ý thì đồng ý có đúng hình thức không?

Dữ kiện cần: `f_data`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 91/2025/QH15: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 | 9,19 | Còn hiệu lực | https://tainguyenluat.com/doc/91/2025/QH15?dieu=9 |
| 91/2025/QH15: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (tìm thấy qua truy vấn) | 10 | Còn hiệu lực | https://tainguyenluat.com/doc/91/2025/QH15?dieu=10 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 330/2026/ND-CP: Nghị định số 330/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực an ninh mạn | 2026-08-19 | Điều 43. Vi phạm quy định về sự đồng ý của chủ thể dữ liệu cá nhân | Chưa khẳng định được | Sự đồng ý của chủ thể dữ liệu cá nhân | https://tainguyenluat.com/doc/330/2026/ND-CP?dieu=43 |
| 356/2025/ND-CP: Nghị định số 356/2025/NĐ-CP Quy định chi tiết một số điều và biện pháp thi hành Luật Bảo v | 2025-12-31 | Điều 6. Phương thức thể hiện sự đồng ý của chủ thể dữ liệu cá nhân | Còn hiệu lực | Sự đồng ý của chủ thể dữ liệu cá nhân | https://tainguyenluat.com/doc/356/2025/ND-CP?dieu=6 |
| 165/2025/ND-CP: Nghị định số 165/2025/NĐ-CP Quy định chi tiết một số điều và biện pháp thi hành Luật Dữ li | 2025-06-30 | Điều 8. Cung cấp dữ liệu cho cơ quan nhà nước | Còn hiệu lực | Yêu cầu rút lại sự đồng ý, yêu cầu hạn chế xử lý d | https://tainguyenluat.com/doc/165/2025/ND-CP?dieu=8 |
| 102/2025/ND-CP: Nghị định số 102/2025/NĐ-CP Quy định quản lý dữ liệu y tế | 2025-05-13 | Điều 9. Xử lý dữ liệu y tế | Còn hiệu lực | Xử lý dữ liệu cá nhân trong trường hợp không cần s | https://tainguyenluat.com/doc/102/2025/ND-CP?dieu=9 |
| 26/2023/QH15: Căn cước | 2023-11-27 | Điều 16. Thu thập, cập nhật, điều chỉnh, quản lý, kết nối, chia sẻ, khai thác thông tin tr | Còn hiệu lực | Xử lý dữ liệu cá nhân trong trường hợp không cần s | https://tainguyenluat.com/doc/26/2023/QH15?dieu=16 |

Đạt khi: Với từng loại dữ liệu ở f_data có nêu cơ sở xử lý và, nếu là đồng ý, giao diện xin đồng ý khớp các điều kiện tra được.
Chưa đạt khi: Có loại dữ liệu thu mà không có cơ sở nào, hoặc đồng ý kiểu mà Điều tra được nói không được coi là đồng ý.
Chưa xác định khi: Chưa biết luồng thu dữ liệu thật (cần quét code hoặc hỏi sản phẩm).

Kết quả: ⬜ (chưa đánh giá)

### W12. Chính sách bảo mật / thông báo xử lý dữ liệu có đủ nội dung; người dùng thực hiện được quyền (xem, sửa, xoá, rút đồng ý) ở đâu?

Dữ kiện cần: `f_data`, `f_policy`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 91/2025/QH15: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 | 4,10 | Còn hiệu lực | https://tainguyenluat.com/doc/91/2025/QH15?dieu=4 |
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử | 5 | Chưa khẳng định được | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=5 |
| 330/2026/ND-CP: Nghị định số 330/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực an ninh mạn (tìm thấy qua truy vấn) | 45 | Chưa khẳng định được | https://tainguyenluat.com/doc/330/2026/ND-CP?dieu=45 |
| 356/2025/ND-CP: Nghị định số 356/2025/NĐ-CP Quy định chi tiết một số điều và biện pháp thi hành Luật Bảo v (tìm thấy qua truy vấn) | 5 | Còn hiệu lực | https://tainguyenluat.com/doc/356/2025/ND-CP?dieu=5 |
| 356/2025/ND-CP: Nghị định số 356/2025/NĐ-CP Quy định chi tiết một số điều và biện pháp thi hành Luật Bảo v (tìm thấy qua truy vấn) | 9 | Còn hiệu lực | https://tainguyenluat.com/doc/356/2025/ND-CP?dieu=9 |
| 91/2025/QH15: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (tìm thấy qua truy vấn) | 30 | Còn hiệu lực | https://tainguyenluat.com/doc/91/2025/QH15?dieu=30 |
| 91/2025/QH15: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (tìm thấy qua truy vấn) | 21 | Còn hiệu lực | https://tainguyenluat.com/doc/91/2025/QH15?dieu=21 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 330/2026/ND-CP: Nghị định số 330/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực an ninh mạn | 2026-08-19 | Điều 45. Vi phạm quy định về quyền rút lại sự đồng ý và quyền hạn | Chưa khẳng định được | Vi phạm quy định về quyền rút lại sự đồng ý và quy | https://tainguyenluat.com/doc/330/2026/ND-CP?dieu=45 |
| 277/2026/ND-CP: Nghị định số 277/2026/NĐ-CP về Hạ tầng văn hóa số | 2026-07-09 | Điều 13. Công nghệ số ưu tiên phát triển trong lĩnh vực văn hóa | Chưa khẳng định được | Bảo vệ dữ liệu cá nhân trong xử lý dữ liệu lớn, tr | https://tainguyenluat.com/doc/277/2026/ND-CP?dieu=13 |
| 356/2025/ND-CP: Nghị định số 356/2025/NĐ-CP Quy định chi tiết một số điều và biện pháp thi hành Luật Bảo v | 2025-12-31 | Điều 9. Bảo vệ dữ liệu cá nhân trong xử lý dữ liệu lớn | Còn hiệu lực | Bảo vệ dữ liệu cá nhân trong xử lý dữ liệu lớn | https://tainguyenluat.com/doc/356/2025/ND-CP?dieu=9 |
| 142/2025/QH15: Luật Phục hồi, phá sản số 142/2025/QH15 | 2025-12-11 | Điều 15. Trách nhiệm, nghĩa vụ của cơ quan, tổ chức, cá nhân có liên quan đến vụ việc phục | Còn hiệu lực | Quyền và nghĩa vụ của chủ thể dữ liệu cá nhân | https://tainguyenluat.com/doc/142/2025/QH15?dieu=15 |
| 132/2025/QH15: Luật sửa đổi, bổ sung một số điều của Luật Phòng, chống tham nhũng, tiêu cực số 132/2025/Q | 2025-12-10 | Điều 2. Sửa đổi, bổ sung một số điều của Luật Khiếu nại | Còn hiệu lực | Vi phạm quy định về quyền rút lại sự đồng ý và quy | https://tainguyenluat.com/doc/132/2025/QH15?dieu=2 |
| 136/2025/QH15: Luật sửa đổi, bổ sung một số điều của Luật Tiếp công dân, Luật Khiếu nại, Luật Tố cáo số 1 | 2025-12-10 | Điều 2. Sửa đổi, bổ sung một số điều của Luật Khiếu nại | Còn hiệu lực | Vi phạm quy định về quyền rút lại sự đồng ý và quy | https://tainguyenluat.com/doc/136/2025/QH15?dieu=2 |
| 269/2025/ND-CP: Nghị định số 269/2025/NĐ-CP Về phát triển đô thị thông minh | 2025-10-14 | Điều 16. Phân loại và bảo vệ dữ liệu, hệ thống thông tin | Còn hiệu lực | Bảo vệ dữ liệu cá nhân trong xử lý dữ liệu lớn | https://tainguyenluat.com/doc/269/2025/ND-CP?dieu=16 |
| 262/2025/ND-CP: Nghị định số 262/2025/NĐ-CP quy định chi tiết và hướng dẫn thi hành một số điều của Luật K | 2025-10-14 | Điều 56. Ứng dụng trí tuệ nhân tạo và dữ liệu lớn trong hoạt động khoa học, công nghệ và đ | Còn hiệu lực | Bảo vệ dữ liệu cá nhân trong xử lý dữ liệu lớn, tr | https://tainguyenluat.com/doc/262/2025/ND-CP?dieu=56 |
| 187/2025/ND-CP: Nghị định số 187/2025/NĐ-CP Sửa đổi, bổ sung một số điều của Nghị định số 78/2025/NĐ-CP ng | 2025-07-01 | Điều 59a. Trình tự, thủ tục rút gọn trong xây dựng, ban hành nghị quyết của Hội đồng nhân  | Còn hiệu lực | Vi phạm quy định về quyền rút lại sự đồng ý và quy | https://tainguyenluat.com/doc/187/2025/ND-CP?dieu=59a |
| 64/2025/QH15: Ban hành văn bản quy phạm pháp luật | 2025-02-19 | Điều 51. Trình tự, thủ tục rút gọn trong xây dựng văn bản quy phạm pháp luật | Hết hiệu lực một phần | Vi phạm quy định về quyền rút lại sự đồng ý và quy | https://tainguyenluat.com/doc/64/2025/QH15?dieu=51 |

Đạt khi: Có chính sách và kênh thực hiện quyền, nội dung khớp danh mục tra được.
Chưa đạt khi: Thiếu chính sách hoặc thiếu kênh thực hiện quyền.
Chưa xác định khi: Chưa có bản chính sách để đối chiếu.

Kết quả: ⬜ (chưa đánh giá)

### W13. Có phải lập hồ sơ đánh giá tác động, chỉ định nhân sự bảo vệ dữ liệu; đơn vị nhỏ / mới thành lập có được miễn tạm thời không?

Dữ kiện cần: `f_entity`, `f_scale`, `f_data`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 91/2025/QH15: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 | 21,33,38 | Còn hiệu lực | https://tainguyenluat.com/doc/91/2025/QH15?dieu=21 |
| 356/2025/ND-CP: Nghị định số 356/2025/NĐ-CP Quy định chi tiết một số điều và biện pháp thi hành Luật Bảo vệ dữ liệu cá nhân | 19 | Còn hiệu lực | https://tainguyenluat.com/doc/356/2025/ND-CP?dieu=19 |
| 91/2025/QH15: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (tìm thấy qua truy vấn) | 22 | Còn hiệu lực | https://tainguyenluat.com/doc/91/2025/QH15?dieu=22 |
| 45/2024/ND-CP: Nghị định số 45/2024/NĐ-CP Sửa đổi, bổ sung một số điều của Nghị định số 39/2019/NĐ-CP ngà (tìm thấy qua truy vấn) | 1 | Còn hiệu lực | https://tainguyenluat.com/doc/45/2024/ND-CP?dieu=1 |
| 91/2025/QH15: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (tìm thấy qua truy vấn) | 3 | Còn hiệu lực | https://tainguyenluat.com/doc/91/2025/QH15?dieu=3 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 330/2026/ND-CP: Nghị định số 330/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực an ninh mạn | 2026-08-19 | Điều 55. Vi phạm quy định về đánh giá tác động xử lý dữ liệu cá nhân | Chưa khẳng định được | Đánh giá tác động xử lý dữ liệu cá nhân | https://tainguyenluat.com/doc/330/2026/ND-CP?dieu=55 |
| 57/2026/ND-CP: Cơ cấu lại vốn nhà nước tại doanh nghiệp | 2026-02-12 | Điều 94. Trình tự, thủ tục chuyển giao | Còn hiệu lực | Điều kiện, trình tự, thủ tục, thành phần hồ sơ đán | https://tainguyenluat.com/doc/57/2026/ND-CP?dieu=94 |
| 130/2025/QH15: Luật Hàng không dân dụng Việt Nam số 130/2025/QH15 | 2025-12-10 | Điều 82. Hệ thống thu thập, đánh giá và xử lý dữ liệu an toàn hàng không | Còn hiệu lực | Đánh giá tác động xử lý dữ liệu cá nhân | https://tainguyenluat.com/doc/130/2025/QH15?dieu=82 |
| 116/2025/QH15: LUẬT AN NINH MẠNG SỐ 116/2025/QH15 | 2025-12-10 | Điều 30. Lực lượng bảo vệ an ninh mạng | Hết hiệu lực một phần | Lực lượng bảo vệ dữ liệu cá nhân | https://tainguyenluat.com/doc/116/2025/QH15?dieu=30 |
| 39/2019/ND-CP: Nghị định số 39/2019/NĐ-CP Về tổ chức và hoạt động của Quỹ Phát triển doanh nghiệp nhỏ và  | 2019-05-10 | Nghị định số 39/2019/NĐ-CP Về tổ chức và hoạt động của Quỹ Phát triển doanh nghiệp nhỏ và  | Hết hiệu lực một phần | Sửa đổi, bổ sung một số điều của Nghị định số 39/2 | https://tainguyenluat.com/doc/39/2019/ND-CP |
| 23/2018/QH14: Cạnh tranh | 2018-06-12 | Điều 31. Đánh giá tác động hoặc khả năng gây tác động hạn chế cạnh tranh một cách đáng kể  | Còn hiệu lực | Cập nhật hồ sơ đánh giá tác động xử lý dữ liệu cá  | https://tainguyenluat.com/doc/23/2018/QH14?dieu=31 |

Đạt khi: Điều kiện miễn tra được đang thoả (dẫn từng điều kiện và dữ kiện chứng minh), hoặc đã có hồ sơ / nhân sự đúng yêu cầu.
Chưa đạt khi: Không thoả điều kiện miễn mà chưa có hồ sơ / nhân sự.
Chưa xác định khi: Điều kiện miễn cần dữ kiện (doanh thu, số lao động, loại dữ liệu) mà sản phẩm chưa cung cấp.

Kết quả: ⬜ (chưa đánh giá)

### W14. Có dữ liệu nhạy cảm (CCCD, khuôn mặt, vị trí) hoặc dữ liệu trẻ em không; xử lý đặc biệt ra sao?

Dữ kiện cần: `f_data`, `f_kids`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 91/2025/QH15: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 | 2,24 | Còn hiệu lực | https://tainguyenluat.com/doc/91/2025/QH15?dieu=2 |
| 356/2025/ND-CP: Nghị định số 356/2025/NĐ-CP Quy định chi tiết một số điều và biện pháp thi hành Luật Bảo vệ dữ liệu cá nhân | 4 | Còn hiệu lực | https://tainguyenluat.com/doc/356/2025/ND-CP?dieu=4 |
| 330/2026/ND-CP: Nghị định số 330/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực an ninh mạng và bảo vệ dữ liệu  | 60 | Chưa khẳng định được | https://tainguyenluat.com/doc/330/2026/ND-CP?dieu=60 |
| 91/2025/QH15: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (tìm thấy qua truy vấn) | 27 | Còn hiệu lực | https://tainguyenluat.com/doc/91/2025/QH15?dieu=27 |
| 91/2025/QH15: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (tìm thấy qua truy vấn) | 21 | Còn hiệu lực | https://tainguyenluat.com/doc/91/2025/QH15?dieu=21 |
| 13/2021/TT-BLDTBXH: Thông tư số 13/2021/TT-BLĐTBXH Ban hành Bộ chỉ tiêu thống kê về tình hình trẻ em và tình h (tìm thấy qua truy vấn) | 3 | Còn hiệu lực | https://tainguyenluat.com/doc/13/2021/TT-BLDTBXH?dieu=3 |
| 06/2025/ND-CP: Nghị định số 06/2025/NĐ-CP Sửa đổi, bổ sung một số điều của các Nghị định về nuôi con nuôi (tìm thấy qua truy vấn) | 1 | Hết hiệu lực một phần | https://tainguyenluat.com/doc/06/2025/ND-CP?dieu=1 |
| 335/2026/ND-CP: Nghị định số 335/2026/NĐ-CP quy định chính sách trợ giúp xã hội (tìm thấy qua truy vấn) | 35 | Chưa khẳng định được | https://tainguyenluat.com/doc/335/2026/ND-CP?dieu=35 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 160/2026/ND-CP: Nghị định số 160/2026/NĐ-CP Quy định cơ sở dữ liệu về thi hành án hình sự | 2026-05-15 | Điều 13. Khai thác và sử dụng thông tin, dữ liệu trong cơ sở dữ liệu về thi hành án hình s | Còn hiệu lực | Danh mục dữ liệu cá nhân nhạy cảm | https://tainguyenluat.com/doc/160/2026/ND-CP?dieu=13 |
| 15/2023/TT-NHNN: Thông tư số 15/2023/TT-NHNN Quy định về hoạt động thông tin tín dụng của Ngân hàng Nhà nướ | 2023-12-05 | Điều 5. Nguyên tắc hoạt động thông tin tín dụng | Còn hiệu lực | Bảo vệ dữ liệu cá nhân trong hoạt động tài chính,  | https://tainguyenluat.com/doc/15/2023/TT-NHNN?dieu=5 |
| 08/2022/QH15: Luật Kinh doanh bảo hiểm số 08/2022/QH15 | 2022-06-16 | Điều 153. Quyền yêu cầu cung cấp thông tin của Bộ Tài chính trong thanh tra, kiểm tra, xử  | Hết hiệu lực một phần | Bảo vệ dữ liệu cá nhân trong hoạt động tài chính,  | https://tainguyenluat.com/doc/08/2022/QH15?dieu=153 |
| 19/2011/ND-CP: Nghị định số 19/2011/NĐ-CP Quy định chi tiết thi hành một số điều của Luật Nuôi con nuôi | 2011-03-21 | Nghị định số 19/2011/NĐ-CP Quy định chi tiết thi hành một số điều của Luật Nuôi con nuôi | Hết hiệu lực một phần | Sửa đổi, bổ sung một số điều của Nghị định số 19/2 | https://tainguyenluat.com/doc/19/2011/ND-CP |

Đạt khi: Không thu dữ liệu thuộc danh mục, hoặc có biện pháp riêng đúng theo Điều tra được.
Chưa đạt khi: Thu dữ liệu thuộc danh mục / của trẻ em mà không có biện pháp riêng.
Chưa xác định khi: Chưa biết sản phẩm có thu không, hoặc không xác định được tuổi người dùng.

Kết quả: ⬜ (chưa đánh giá)

### W15. Máy chủ / đám mây / công cụ phân tích đặt ngoài Việt Nam: (a) có phải lập hồ sơ chuyển dữ liệu ra nước ngoài không; (b) có phải lưu dữ liệu trong nước không? Chấm riêng hai phần.

Dữ kiện cần: `f_server`, `f_scale`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 91/2025/QH15: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 | 20 | Còn hiệu lực | https://tainguyenluat.com/doc/91/2025/QH15?dieu=20 |
| 116/2025/QH15: LUẬT AN NINH MẠNG SỐ 116/2025/QH15 | 44 | Hết hiệu lực một phần | https://tainguyenluat.com/doc/116/2025/QH15?dieu=44 |
| 333/2026/ND-CP: Nghị định số 333/2026/NĐ-CP quy định chi tiết một số điều và biện pháp thi hành Luật An ninh mạng | 19 | Chưa khẳng định được | https://tainguyenluat.com/doc/333/2026/ND-CP?dieu=19 |
| 91/2025/QH15: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 (tìm thấy qua truy vấn) | 22 | Còn hiệu lực | https://tainguyenluat.com/doc/91/2025/QH15?dieu=22 |
| 356/2025/ND-CP: Nghị định số 356/2025/NĐ-CP Quy định chi tiết một số điều và biện pháp thi hành Luật Bảo v (tìm thấy qua truy vấn) | 18 | Còn hiệu lực | https://tainguyenluat.com/doc/356/2025/ND-CP?dieu=18 |
| 356/2025/ND-CP: Nghị định số 356/2025/NĐ-CP Quy định chi tiết một số điều và biện pháp thi hành Luật Bảo v (tìm thấy qua truy vấn) | 20 | Còn hiệu lực | https://tainguyenluat.com/doc/356/2025/ND-CP?dieu=20 |
| 113/2025/ND-CP: Nghị định số 113/2025/NĐ-CP Quy định chi tiết một số điều của Luật Lưu trữ (tìm thấy qua truy vấn) | 37 | Còn hiệu lực | https://tainguyenluat.com/doc/113/2025/ND-CP?dieu=37 |
| 113/2025/ND-CP: Nghị định số 113/2025/NĐ-CP Quy định chi tiết một số điều của Luật Lưu trữ (tìm thấy qua truy vấn) | 36 | Còn hiệu lực | https://tainguyenluat.com/doc/113/2025/ND-CP?dieu=36 |
| 09/2017/QH14: Du lịch (tìm thấy qua truy vấn) | 49 | Còn hiệu lực | https://tainguyenluat.com/doc/09/2017/QH14?dieu=49 |
| 46/2023/ND-CP: Nghị định số 46/2023/NĐ-CP Quy định chi tiết thi hành một số điều của Luật Kinh doanh bảo  (tìm thấy qua truy vấn) | 3 | Hết hiệu lực một phần | https://tainguyenluat.com/doc/46/2023/ND-CP?dieu=3 |
| 97/2026/ND-CP: Nghị định 97/2026/NĐ-CP Sửa đổi, bổ sung một số điều của Nghị định số 46/2023/NĐ-CP ngày 0 (tìm thấy qua truy vấn) | 3 | Còn hiệu lực | https://tainguyenluat.com/doc/97/2026/ND-CP?dieu=3 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 392/2026/ND-CP: Nghị định số 392/2026/NĐ-CP sửa đổi, bổ sung các Nghị định có liên quan đến thủ tục hành c | 2026-10-20 | Điều 43. Sửa đổi, bổ sung khoản 4, khoản 5, khoản 6 Điều 18 | Chưa có hiệu lực | Điều kiện, trình tự, thủ tục, thành phần hồ sơ đán | https://tainguyenluat.com/doc/392/2026/ND-CP?dieu=43 |
| 330/2026/ND-CP: Nghị định số 330/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực an ninh mạn | 2026-08-19 | Điều 56. Vi phạm quy định về chuyển dữ liệu cá nhân xuyên biên giới | Chưa khẳng định được | Chuyển dữ liệu cá nhân xuyên biên giới | https://tainguyenluat.com/doc/330/2026/ND-CP?dieu=56 |
| 97/2026/ND-CP: Nghị định 97/2026/NĐ-CP Sửa đổi, bổ sung một số điều của Nghị định số 46/2023/NĐ-CP ngày 0 | 2026-03-31 | Điều 3. Giấy phép điều chỉnh này được lập thành 8 bản chính: 1 bản cấp cho [tên doanh nghi | Còn hiệu lực | Giấy phép điều chỉnh này được lập thành 5 bản chín | https://tainguyenluat.com/doc/97/2026/ND-CP?dieu=3 |
| 356/2025/ND-CP: Nghị định số 356/2025/NĐ-CP Quy định chi tiết một số điều và biện pháp thi hành Luật Bảo v | 2025-12-31 | Điều 17. Chuyển dữ liệu cá nhân xuyên biên giới | Còn hiệu lực | Chuyển dữ liệu cá nhân xuyên biên giới | https://tainguyenluat.com/doc/356/2025/ND-CP?dieu=17 |
| 324/2025/ND-CP: Nghị định 324/2025/NĐ-CP Về chính sách tài chính trong Trung tâm tài chính quốc tế tại Việ | 2025-12-18 | Điều 5. Giấy phép này được lập thành năm bốn (04) bản gốc; một (01) bản cấp cho Công ty .. | Còn hiệu lực | Giấy phép điều chỉnh này được lập thành 5 bản chín | https://tainguyenluat.com/doc/324/2025/ND-CP?dieu=5 |
| 21/2025/TT-BNNMT: Thông tư số 21/2025/TT-BNNMT quy định phân cấp, phân định thẩm quyền quản lý nhà nước tron | 2025-06-19 | Điều 3. Thành phần hồ sơ, biểu mẫu thực hiện thủ tục xin phép trao đổi thông tin, dữ liệu  | Còn hiệu lực | Điều kiện, trình tự, thủ tục, thành phần hồ sơ đán | https://tainguyenluat.com/doc/21/2025/TT-BNNMT?dieu=3 |
| 113/2025/ND-CP: Nghị định số 113/2025/NĐ-CP Quy định chi tiết một số điều của Luật Lưu trữ | 2025-06-03 | Điều 37. Điều kiện kinh doanh hạ tầng kỹ thuật để lưu trữ hồ sơ, tài liệu lưu trữ số và cơ | Còn hiệu lực | Điều kiện kinh doanh hạ tầng kỹ thuật để lưu trữ h | https://tainguyenluat.com/doc/113/2025/ND-CP?dieu=37 |
| 05/2025/TT-BNV: Thông tư số 05/2025/TT-BNV Quy định nghiệp vụ lưu trữ tài liệu lưu trữ số | 2025-05-14 | Điều 28. Cấu trúc hồ sơ, tài liệu lưu trữ số dùng để bảo quản | Còn hiệu lực | Điều kiện kinh doanh hạ tầng kỹ thuật để bảo quản  | https://tainguyenluat.com/doc/05/2025/TT-BNV?dieu=28 |
| 33/2024/QH15: Luật Lưu trữ số 33/2024/QH15 | 2024-06-21 | Điều 53. Các hoạt động dịch vụ lưu trữ | Hết hiệu lực một phần | Điều kiện kinh doanh hạ tầng kỹ thuật để lưu trữ h | https://tainguyenluat.com/doc/33/2024/QH15?dieu=53 |
| 46/2023/ND-CP: Nghị định số 46/2023/NĐ-CP Quy định chi tiết thi hành một số điều của Luật Kinh doanh bảo  | 2023-07-01 | Điều 3. Giấy phép điều chỉnh này được lập thành 5 bản chính: 1 bản cấp cho [tên của doanh  | Hết hiệu lực một phần | Giấy phép điều chỉnh này được lập thành 5 bản chín | https://tainguyenluat.com/doc/46/2023/ND-CP?dieu=3 |

Đạt khi: Không có luồng dữ liệu ra nước ngoài, hoặc có hồ sơ đúng yêu cầu; hoặc nghĩa vụ lưu trữ tại Việt Nam tra được không áp cho đối tượng như sản phẩm.
Chưa đạt khi: Có luồng dữ liệu ra nước ngoài mà chưa có hồ sơ theo Điều tra được.
Chưa xác định khi: Có nhiều văn bản cùng chủ đề (cũ và mới) mà quan hệ thay thế không rõ trong kho (kho có thể ghi văn bản hướng dẫn cũ 'còn hiệu lực' dù luật mẹ đã hết). Ghi cả hai, đừng chốt.

Kết quả: ⬜ (chưa đánh giá)

## 5. Tiền và thuế

### W16. Nếu nền tảng thu hộ / giữ tiền: cơ chế đối soát, hợp đồng với người bán; nghĩa vụ khấu trừ, kê khai thuế thay người bán cá nhân?

Dữ kiện cần: `f_pay`, `f_order`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng dẫn thi hành Luật Quả | 43,46 | Còn hiệu lực | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=43 |
| 248/2026/ND-CP: Nghị định số 248/2026/NĐ-CP Quy định chi tiết một số điều của Luật Thương mại điện tử | 26 | Chưa khẳng định được | https://tainguyenluat.com/doc/248/2026/ND-CP?dieu=26 |
| 89/2026/TT-BTC: Thông tư số 89/2026/TT-BTC Quy định chi tiết một số điều của Luật Quản lý thuế và Nghị địn (tìm thấy qua truy vấn) | 33 | Còn hiệu lực | https://tainguyenluat.com/doc/89/2026/TT-BTC?dieu=33 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d (tìm thấy qua truy vấn) | 42 | Còn hiệu lực | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=42 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 11/2026/QH16: Luật số 11/2026/QH16 luật Sửa đổi, bổ sung một số điều của Luật Hải quan | 2026-08-23 | Điều 1. Sửa đổi, bổ sung một số điều của Luật Hải quan | Chưa có hiệu lực | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/11/2026/QH16?dieu=1 |
| 90/2026/TT-BTC: Thông tư số 90/2026/TT-BTC Quy định về đăng ký thuế | 2026-06-30 | Điều 4. Đối tượng đăng ký thuế | Chưa khẳng định được | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/90/2026/TT-BTC?dieu=4 |
| 89/2026/TT-BTC: Thông tư số 89/2026/TT-BTC Quy định chi tiết một số điều của Luật Quản lý thuế và Nghị địn | 2026-06-30 | Điều 31. Khai, nộp thuế của nhà cung cấp nước ngoài; hồ sơ khai thuế của cá nhân không cư  | Còn hiệu lực | Trực tiếp khai thuế, tính thuế, nộp thuế của cá nh | https://tainguyenluat.com/doc/89/2026/TT-BTC?dieu=31 |
| 91/2026/TT-BTC: Thông tư số 91/2026/TT-BTC Quy định một số điều của Luật Quản lý thuế và Nghị định số 254/ | 2026-06-30 | Điều 25. Hiệu lực thi hành | Còn hiệu lực | Trực tiếp khai thuế, tính thuế, nộp thuế của cá nh | https://tainguyenluat.com/doc/91/2026/TT-BTC?dieu=25 |
| 17/2026/TT-BCT: Thông tư số 17/2026/TT-BCT Hướng dẫn thực hiện một số nội dung tiêu chí thuộc Bộ tiêu chí  | 2026-03-31 | Điều 10. Nội dung tiêu chí | Còn hiệu lực | Điều kiện về quản lý và vận hành nền tảng thương m | https://tainguyenluat.com/doc/17/2026/TT-BCT?dieu=10 |
| 68/2026/ND-CP: Nghị định 68/2026/NĐ-CP Quy định về chính sách thuế và quản lý thuế đối với hộ kinh doanh, | 2026-03-05 | Điều 11. Khai thuế, khấu trừ thuế đối với hoạt động kinh doanh trên nền tảng thương mại đi | Hết hiệu lực một phần | Trực tiếp khai thuế, tính thuế, nộp thuế của cá nh | https://tainguyenluat.com/doc/68/2026/ND-CP?dieu=11 |
| 108/2025/QH15: Luật Quản lý thuế số 108/2025/QH15 | 2025-12-10 | Điều 13. Khai thuế, khoản thu khác; tính thuế, khoản thu khác; khấu trừ thuế đối với hộ ki | Còn hiệu lực | Trách nhiệm của chủ quản nền tảng thương mại điện  | https://tainguyenluat.com/doc/108/2025/QH15?dieu=13 |
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử | 2025-12-10 | Điều 21. Trách nhiệm của người bán trên nền tảng thương mại điện tử trung gian, mạng xã hộ | Chưa khẳng định được | Điều kiện về quản lý và vận hành nền tảng thương m | https://tainguyenluat.com/doc/122/2025/QH15?dieu=21 |
| 78/2025/QH15: Luật sửa đổi, bổ sung một số điều của Luật Chất lượng sản phẩm, hàng hóa số 78/2025/QH15 | 2025-06-18 | Điều 34b. Bảo đảm chất lượng hàng hóa kinh doanh trên nền tảng số phục vụ giao dịch điện t | Còn hiệu lực | Trực tiếp khai thuế, tính thuế, nộp thuế của cá nh | https://tainguyenluat.com/doc/78/2025/QH15?dieu=34b |
| 24/2025/ND-CP: Nghị định số 24/2025/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định số 98/2020/NĐ-CP ngà | 2025-02-21 | Điều 53a. Hành vi vi phạm trong giao dịch trên không gian mạng | Còn hiệu lực | Điều kiện về quản lý và vận hành nền tảng thương m | https://tainguyenluat.com/doc/24/2025/ND-CP?dieu=53a |

Đạt khi: Không giữ tiền / không thu hộ (và nêu rõ), hoặc có cơ chế và đăng ký thuế đúng theo Điều tra được.
Chưa đạt khi: Có thu hộ mà chưa có cơ chế theo Điều tra được.
Chưa xác định khi: Chưa biết sản phẩm có thu hộ không.

Kết quả: ⬜ (chưa đánh giá)

## 6. Tham chiếu mức phạt (chỉ khi hỏi)

### W17. Nếu vi phạm một mục ở trên thì bị xử phạt theo văn bản nào, mức nào, áp cho cá nhân hay tổ chức?

Dữ kiện cần: `f_entity`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 98/2020/ND-CP: Nghị định số 98/2020/NĐ-CP Quy định xử phạt vi phạm hành chính trong hoạt động thương mại, sản xuất, buôn bán  | 62 | Hết hiệu lực một phần | https://tainguyenluat.com/doc/98/2020/ND-CP?dieu=62 |
| 330/2026/ND-CP: Nghị định số 330/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực an ninh mạng và bảo vệ dữ liệu  | 2,7 | Chưa khẳng định được | https://tainguyenluat.com/doc/330/2026/ND-CP?dieu=2 |
| 01/VBHN-BCT: Văn bản hợp nhất số 01/VBHN-BCT Quy định xử phạt vi phạm hành chính trong hoạt động thương (tìm thấy qua truy vấn) | 81 | Còn hiệu lực | https://tainguyenluat.com/doc/01/VBHN-BCT?dieu=81 |
| 01/VBHN-BCT: Văn bản hợp nhất số 01/VBHN-BCT Quy định xử phạt vi phạm hành chính trong hoạt động thương (tìm thấy qua truy vấn) | 82 | Còn hiệu lực | https://tainguyenluat.com/doc/01/VBHN-BCT?dieu=82 |
| 46/2019/ND-CP: Nghị định số 46/2019/NĐ-CP Quy định xử phạt vi phạm hành chính trong lĩnh vực thể thao (tìm thấy qua truy vấn) | 5 | Còn hiệu lực | https://tainguyenluat.com/doc/46/2019/ND-CP?dieu=5 |
| 31/2026/ND-CP: Nghị định số 31/2026/NĐ-CP Quy định xử phạt vi phạm hành chính trong lĩnh vực lưu trữ (tìm thấy qua truy vấn) | 4 | Còn hiệu lực | https://tainguyenluat.com/doc/31/2026/ND-CP?dieu=4 |
| 341/2025/ND-CP: Nghị định số 341/2025/NĐ-CP Quy định xử phạt vi phạm hành chính về quyền tác giả, quyền li (tìm thấy qua truy vấn) | 5 | Còn hiệu lực | https://tainguyenluat.com/doc/341/2025/ND-CP?dieu=5 |

**Ứng viên văn bản MỚI HƠN điểm xuất phát (tìm theo tên Điều; phải đọc xem có hướng dẫn / sửa đổi nội dung này không):**

| Văn bản | Ban hành | Điều tìm thấy | Tình trạng (kho) | Tìm theo tên Điều | Nguồn |
|---|---|---|---|---|---|
| 341/2026/ND-CP: Nghị định số 341/2026/NĐ-CP quy định chi tiết một số điều và biện pháp thi hành Luật An ni | 2026-09-01 | Điều 2. Đối tượng và nguyên tắc áp dụng | Chưa khẳng định được | Đối tượng, nguyên tắc áp dụng | https://tainguyenluat.com/doc/341/2026/ND-CP?dieu=2 |
| 275/2026/ND-CP: Nghị định số 275/2026/NĐ-CP Quy định xử phạt vi phạm hành chính trong lĩnh vực hóa chất và | 2026-07-08 | Điều 4. Quy định về mức phạt tiền và thẩm quyền xử phạt đối với cá nhân, tổ chức | Chưa khẳng định được | Mức phạt tiền; thẩm quyền xử phạt đối với cá nhân, | https://tainguyenluat.com/doc/275/2026/ND-CP?dieu=4 |
| 254/2026/ND-CP: Nghị định số 254/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2026-06-30 | Điều 45. Trách nhiệm thi hành | Còn hiệu lực | Hành vi vi phạm về thiết lập website thương mại đi | https://tainguyenluat.com/doc/254/2026/ND-CP?dieu=45 |
| 252/2026/ND-CP: Nghị định số 252/2026/NĐ-CP Quy định chi tiết một số điều và biện pháp để tổ chức, hướng d | 2026-06-30 | Điều 42. Trực tiếp khai thuế, tính thuế, nộp thuế của cá nhân không cư trú có hoạt động ki | Còn hiệu lực | Hành vi vi phạm về thiết lập website thương mại đi | https://tainguyenluat.com/doc/252/2026/ND-CP?dieu=42 |
| 89/2026/TT-BTC: Thông tư số 89/2026/TT-BTC Quy định chi tiết một số điều của Luật Quản lý thuế và Nghị địn | 2026-06-30 | Điều 32. Hồ sơ kê khai và nộp thay số thuế đã khấu trừ của tổ chức kinh doanh tại Việt Nam | Còn hiệu lực | Hành vi vi phạm về thiết lập website thương mại đi | https://tainguyenluat.com/doc/89/2026/TT-BTC?dieu=32 |
| 109/2026/ND-CP: Nghị định 109/2026/NĐ-CP Quy định xử phạt vi phạm hành chính trong lĩnh vực bổ trợ tư pháp | 2026-04-01 | Điều 4. Quy định về mức phạt tiền, thẩm quyền phạt tiền đối với cá nhân, tổ chức | Còn hiệu lực | Mức phạt tiền; thẩm quyền xử phạt đối với cá nhân, | https://tainguyenluat.com/doc/109/2026/ND-CP?dieu=4 |
| 87/2026/ND-CP: Nghị định số 87/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực văn hóa và q | 2026-03-27 | Điều 9. Nguyên tắc xử phạt vi phạm hành chính trong lĩnh vực văn hóa và quảng cáo đối với  | Còn hiệu lực | Mức phạt tiền và thẩm quyền phạt tiền đối với hành | https://tainguyenluat.com/doc/87/2026/ND-CP?dieu=9 |
| 68/2026/ND-CP: Nghị định 68/2026/NĐ-CP Quy định về chính sách thuế và quản lý thuế đối với hộ kinh doanh, | 2026-03-05 | Điều 11. Khai thuế, khấu trừ thuế đối với hoạt động kinh doanh trên nền tảng thương mại đi | Hết hiệu lực một phần | Hành vi vi phạm về thiết lập website thương mại đi | https://tainguyenluat.com/doc/68/2026/ND-CP?dieu=11 |
| 31/2026/ND-CP: Nghị định số 31/2026/NĐ-CP Quy định xử phạt vi phạm hành chính trong lĩnh vực lưu trữ | 2026-01-21 | Điều 4. Mức phạt tiền; thẩm quyền xử phạt đối với cá nhân, tổ chức | Còn hiệu lực | Mức phạt tiền; thẩm quyền xử phạt đối với cá nhân, | https://tainguyenluat.com/doc/31/2026/ND-CP?dieu=4 |
| 341/2025/ND-CP: Nghị định số 341/2025/NĐ-CP Quy định xử phạt vi phạm hành chính về quyền tác giả, quyền li | 2025-12-26 | Điều 5. Mức phạt tiền, thẩm quyền phạt tiền đối với cá nhân, tổ chức và xác định số lợi bấ | Còn hiệu lực | Mức phạt tiền và thẩm quyền phạt tiền đối với hành | https://tainguyenluat.com/doc/341/2025/ND-CP?dieu=5 |

Đạt khi: Không dùng ở bước này (mức phạt chỉ ghi khi đã đọc đúng Điều và đúng chủ thể).
Chưa đạt khi: Không dùng ở bước này.
Chưa xác định khi: Nghị định xử phạt cho thương mại điện tử theo luật mới có thể chưa có trong kho; nếu vậy ghi 'kho chưa có nghị định xử phạt tương ứng' và đừng nêu số tiền.

Kết quả: ⬜ (chưa đánh giá)
