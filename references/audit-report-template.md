# Mẫu báo cáo audit

Dùng cho đầu ra của mọi workflow. Ví dụ đã điền: `examples/website-audit/audit-report.md`.

````markdown
# Báo cáo rà pháp lý: <tên sản phẩm / cơ sở> (<ngày>)

> Báo cáo do AI tạo bằng workflow `<id>` v<phiên bản> ngày <ngày>. Căn cứ lấy từ kho tainguyenluat.com lúc chạy. Không phải tư vấn pháp lý: cần đối chiếu bản gốc (vbpl.vn, Công báo) và hỏi người có chứng chỉ hành nghề.

## Tóm tắt

| Kết quả | Số bước | Các bước |
|---|---|---|
| Đạt | n | ... |
| Chưa đạt | n | ... (ghi "chưa tới hạn" nếu mốc chưa tới) |
| Chưa xác định | n | ... |
| Không áp dụng | n | ... |

2-3 việc nên làm trước, theo thứ tự phụ thuộc (cái nào chặn cái nào), mỗi việc một câu.

Lưu ý hiệu lực: liệt kê văn bản căn cứ có status "Chưa thấy văn bản làm hết hiệu lực" / "Hết hiệu lực một phần" và cách đã xử lý.

## Bảng audit

| # | Việc cần kiểm | Kết quả | Căn cứ (số hiệu, Điều, tình trạng, link) | Việc cần làm |
|---|---|---|---|---|

## Điều kho còn thiếu hoặc đáng ngờ

- Văn bản kho chưa có; tình trạng đáng ngờ; văn bản gốc chưa gộp sửa đổi.

## Giới hạn

Chỉ phản ánh dữ kiện đã cung cấp và các Điều ghi ở cột căn cứ. Điều nào ghi "chưa đọc" thì chưa được kiểm.
````

## Quy tắc điền

1. Bốn kết quả, không thêm nhãn khác: **Đạt**, **Chưa đạt**, **Chưa xác định**, **Không áp dụng**. "Chưa đạt, chưa tới hạn" vẫn là Chưa đạt, ghi mốc ngày.
2. Đạt và Chưa đạt: cần ít nhất một căn cứ đã đọc toàn văn Điều (ghi số hiệu, Điều, khoản / điểm, tình trạng kho, link). Không căn cứ ⇒ Chưa xác định.
3. Căn cứ có tình trạng "Chưa thấy văn bản làm hết hiệu lực" hoặc "Hết hiệu lực một phần": vẫn dùng được nhưng ghi rõ trong cột căn cứ hoặc phần "Lưu ý hiệu lực".
4. Mức phạt: chỉ ghi khi đã đọc đúng Điều và đúng chủ thể; mặc định không ghi.
5. Mỗi dòng Chưa đạt kèm một việc cụ thể làm được; mỗi dòng Chưa xác định kèm dữ kiện hoặc căn cứ còn thiếu.
6. Điều chưa đọc kỹ thì viết "chưa đọc kỹ trong lần chạy này" thay vì bỏ qua.
