# Bằng chứng tra kho: Rà pháp lý một website / ứng dụng (lấy tình huống: nền tảng đăng tin trao đổi đồ cũ, chạy beta miễn phí)

Workflow `website-audit` v0.1.0, chạy 2026-12-08 02:29 UTC trên https://tainguyenluat.com.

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

Đạt khi: Có cơ chế xác thực khớp phương thức mà Điều tra được chấp nhận, hoặc mốc áp dụng chưa tới và có kế hoạch.
Chưa đạt khi: Mốc áp dụng đã tới mà sản phẩm cho bán không xác thực; hoặc mốc chưa tới nhưng sản phẩm chưa có kế hoạch (xếp Chưa đạt, ghi 'chưa tới hạn' kèm ngày).
Chưa xác định khi: Mốc áp dụng chỉ thấy ở nguồn thứ cấp, không thấy trong văn bản kho. Ghi rõ.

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

Đạt khi: Có quy trình (tự động hoặc người) khớp từng nghĩa vụ tra được, có cách gỡ khi cơ quan yêu cầu.
Chưa đạt khi: Cho đăng tự do không kiểm / không có cách gỡ, trong khi Điều tra được yêu cầu.
Chưa xác định khi: Nghĩa vụ phụ thuộc loại nền tảng hoặc quy mô (ví dụ 'nền tảng số lớn') chưa xác định được.

Kết quả: ⬜ (chưa đánh giá)

### W8. Phải lưu thông tin tin đăng và giao dịch bao lâu; có công cụ cho người bán tải dữ liệu không?

Dữ kiện cần: `f_order`, `f_retention`

| Văn bản | Điều | Tình trạng (kho) | Nguồn |
|---|---|---|---|
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử | 17 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=17 |
| 122/2025/QH15: Luật số 122/2025/QH15 Luật Thương mại điện tử (tìm thấy qua truy vấn) | 16 | Chưa khẳng định được | https://tainguyenluat.com/doc/122/2025/QH15?dieu=16 |
| 113/2025/ND-CP: Nghị định số 113/2025/NĐ-CP Quy định chi tiết một số điều của Luật Lưu trữ (tìm thấy qua truy vấn) | 22 | Còn hiệu lực | https://tainguyenluat.com/doc/113/2025/ND-CP?dieu=22 |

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

Đạt khi: Có kênh tiếp nhận công khai đúng hình thức tra được và có quy trình xử lý.
Chưa đạt khi: Không có kênh, hoặc chỉ có kênh mà Điều tra được không chấp nhận.
Chưa xác định khi: Nghĩa vụ (hệ thống trực tuyến, người giám sát) gắn với 'nền tảng số lớn' hoặc có chức năng đặt hàng: chưa xác định sản phẩm có thuộc không.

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

Đạt khi: Không có luồng dữ liệu ra nước ngoài, hoặc có hồ sơ đúng yêu cầu; hoặc nghĩa vụ lưu trữ tại Việt Nam tra được không áp cho đối tượng như sản phẩm.
Chưa đạt khi: Có luồng dữ liệu ra nước ngoài mà chưa có hồ sơ theo Điều tra được.
Chưa xác định khi: Quan hệ giữa nghị định cũ về lưu trữ dữ liệu và luật mới chưa rõ trong kho (kho có thể vẫn ghi nghị định cũ 'còn hiệu lực' dù luật mẹ đã hết). Ghi cả hai, đừng chốt.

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

Đạt khi: Không dùng ở bước này (mức phạt chỉ ghi khi đã đọc đúng Điều và đúng chủ thể).
Chưa đạt khi: Không dùng ở bước này.
Chưa xác định khi: Nghị định xử phạt cho thương mại điện tử theo luật mới có thể chưa có trong kho; nếu vậy ghi 'kho chưa có nghị định xử phạt tương ứng' và đừng nêu số tiền.

Kết quả: ⬜ (chưa đánh giá)
