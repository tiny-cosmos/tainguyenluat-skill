# Đóng góp

Hai thứ đóng góp được nhiều nhất: **báo sai dữ liệu** (mở issue theo mẫu) và **thêm workflow / dòng thủ tục có căn cứ**.

## Nguyên tắc

1. **Không nhúng kết luận pháp lý** vào workflow. Workflow chỉ nói kiểm gì, hỏi dữ kiện gì, tra truy vấn nào, và tiêu chí Đạt / Chưa đạt / Chưa xác định. Số Điều, thời hạn, nghĩa vụ phải đọc từ kho lúc chạy. `seed` (văn bản gợi ý mở trước) phải ghi ngày tra và không phải kiến thức nền; workflow phải chạy được cả khi bỏ hết seed (`--no-seed`).
2. **Mọi dòng thủ tục phải có căn cứ đã đọc toàn văn Điều trong kho**, kèm `evidence` là đoạn nguyên văn (8-25 từ liền nhau) để `scripts/verify-procedures.mjs` kiểm được. Tra không ra thì không thêm; ghi vào `skipped` kèm lý do.
3. Văn bản căn cứ có nhãn "Chưa thấy văn bản làm hết hiệu lực" hoặc "Hết hiệu lực một phần" vẫn dùng được nhưng phải ghi vào `note` đúng điều đó. Văn bản "Hết hiệu lực toàn bộ" không làm căn cứ chính.
4. Lời thường, ngắn, không chép dài nguyên văn. Mức phạt chỉ ghi khi đã đọc đúng Điều phạt và nêu chủ thể (cá nhân / hộ kinh doanh / tổ chức).
5. Không chép nội dung từ repo khác (kể cả repo giấy phép cho phép). Học cấu trúc, tự viết lại, ghi nguồn ý tưởng.

## Thêm một bước workflow

Trong `workflows/<id>.json`, mục `steps`:

```json
{
  "id": "W99", "group": "nhóm", "check": "Việc cần kiểm (một câu hỏi)",
  "ask": ["f_model"],                       // id các dữ kiện (mục facts) cần có
  "queries": ["câu truy vấn gửi /api/search"],
  "seed": [{ "key": "<khoá>", "dieu": "14" }],   // gợi ý có ngày, KHÔNG phải căn cứ chốt
  "procedures": ["<mã dòng>"],                  // tuỳ chọn: mã dòng trong bảng thủ tục
  "pass": "khi nào Đạt", "fail": "khi nào Chưa đạt", "unknown": "khi nào Chưa xác định"
}
```

Chạy thử: `node scripts/run-workflow.mjs workflows/<id>.json --out /tmp/out` rồi đọc `evidence.md`: bước nào hiện "KHO CHƯA CÓ" thì đó là khoảng trống của kho (hãy ghi vào issue).

## Thêm một dòng thủ tục

Trong `procedures/<nhóm>.json`, mỗi dòng: `id, group, name, who, when, where, note, basis[{key, dieu, evidence}]`. Sau đó:

```bash
node scripts/verify-procedures.mjs procedures/<nhóm>.json   # phải 0 lỗi
node scripts/render-procedures.mjs
```

Nhớ thêm tên file mới vào `package.json` (script `verify`) và `.github/workflows/verify.yml`.
