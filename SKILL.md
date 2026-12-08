---
name: tainguyenluat
description: "Tra cứu pháp luật Việt Nam từ kho thật tainguyenluat.com (~179k văn bản, toàn văn từng Điều, tình trạng hiệu lực, quan hệ thay thế/sửa đổi) và chạy quy trình rà soát có checklist: audit pháp lý website/app (thương mại điện tử, dữ liệu cá nhân, lưu trữ dữ liệu), thủ tục cho hộ kinh doanh / doanh nghiệp một người (đăng ký, thuế, kế toán, lao động). Dùng khi người dùng hỏi một quy định, số hiệu, Điều luật, văn bản còn hay hết hiệu lực; khi cần rà tuân thủ cho sản phẩm hoặc cơ sở kinh doanh; khi cần bảng thủ tục có căn cứ. Không nhúng kết luận pháp lý cứng: căn cứ luôn lấy từ kho lúc chạy. Look up Vietnamese law with validity status and run compliance workflows (website audit, solo-business procedures) against the live tainguyenluat.com corpus."
---

# tainguyenluat: tra luật thật, kiểm hiệu lực, rà soát có checklist

Kho công khai, miễn phí, không cần khoá: https://tainguyenluat.com. Skill này KHÔNG chứa điều luật. Nó chứa cách tra kho, quy tắc đọc tình trạng hiệu lực, và các quy trình rà soát chỉ nói "kiểm gì, tra ở đâu, khi nào xếp Đạt / Chưa đạt / Chưa xác định". Mọi số hiệu, Điều, thời hạn, mức phạt trong câu trả lời phải đọc từ kho trong chính lượt chạy này.

## 1. Cách gọi kho

Ưu tiên MCP nếu đã cài (`https://tainguyenluat.com/mcp`): công cụ `search(query, count?)` trả `id` dạng `<khoá>#<Điều>`; `fetch(id, dieu?)` trả toàn văn markdown. Không có MCP thì dùng HTTP, qua script có sẵn (Node >= 18, không cần cài gói):

```bash
node scripts/tnl-cli.mjs search "thời hiệu khởi kiện hợp đồng" 5
node scripts/tnl-cli.mjs fetch <khoá> 9          # đúng Điều 9 (khoá lấy từ kết quả search)
node scripts/tnl-cli.mjs fetch <khoá> "14,41"    # nhiều Điều
```

Hoặc `POST /api/search`, `POST /api/fetch`, `GET /doc/<khoá>.md?dieu=N`: xem `references/api.md`. Giới hạn 60 lượt/phút/IP; quá thì HTTP 429 kèm `retry_after`. Windows: đừng gõ chữ có dấu vào `curl -d`, dùng script hoặc `--data-binary @file`.

Đọc đúng Điều cần, đừng tải cả bộ luật. Văn bản dài trả mục lục kèm `next`, rồi gọi lại với `dieu`.

## 2. Đọc tình trạng hiệu lực (bắt buộc)

Mỗi kết quả có `status`. Xử lý như sau (chi tiết ở `references/api.md`):

| `status` trong kho | Được nói gì |
|---|---|
| Còn hiệu lực | "Kho ghi còn hiệu lực" |
| Hết hiệu lực toàn bộ | Không dùng làm căn cứ; tìm văn bản thay (`replaced_by`) |
| Hết hiệu lực một phần | Dùng được, nhưng phải kiểm Điều đang dẫn có bị ảnh hưởng không (`partial_by`); nếu không kiểm được thì ghi rõ |
| Chưa có hiệu lực | Nêu ngày hiệu lực; không áp cho việc đang làm trước ngày đó |
| Chưa thấy văn bản làm hết hiệu lực / Chưa xác định | KHÔNG khẳng định còn hay hết. Ghi đúng cụm của kho, nêu ngày hiệu lực kho có, khuyên đối chiếu Công báo / vbpl.vn |

Văn bản gốc trong kho thường CHƯA gộp văn bản sửa đổi. Điều gì có thể bị sửa (ngưỡng, thời hạn, tên cơ quan) thì tìm thêm văn bản sửa đổi, đọc cả hai, và ghi cả hai vào căn cứ.

## 3. Quy tắc trả lời

1. Mọi khẳng định pháp lý kèm: số hiệu, Điều (khoản / điểm nếu có), tình trạng hiệu lực kho ghi, link `https://tainguyenluat.com/doc/<khoá>?dieu=N` (lấy từ trường `url`).
2. Chỉ ghi điều đã đọc toàn văn Điều. Tra không ra, kho không có văn bản, Điều không rõ: ghi "kho chưa có" hoặc "Chưa xác định", KHÔNG điền từ trí nhớ. Không suy "không thấy quy định thì được phép".
3. Mức phạt: chỉ nêu khi đã đọc đúng Điều quy định hành vi đó và đúng chủ thể (cá nhân, hộ kinh doanh, tổ chức có thể khác nhau). Không tính cộng dồn, không suy từ mức trần.
4. Phân biệt rõ: văn bản đã ban hành nhưng chưa có hiệu lực; dự thảo (kho không có dự thảo); câu hỏi dữ kiện (sản phẩm làm gì thật) với câu hỏi luật.
5. Không phải tư vấn pháp lý. Việc quan trọng: đối chiếu bản gốc (vbpl.vn, Công báo) và hỏi luật sư. Từ chối giúp lách luật, trốn thuế, che giấu tài sản.

## 4. Quy trình rà soát (workflow)

Workflow là dữ liệu: `workflows/*.json`. Mỗi bước có: việc cần kiểm, dữ kiện cần hỏi (`ask`), truy vấn tra (`queries`), văn bản gợi ý mở trước (`seed`, ghi từ lần chạy mẫu có ngày, KHÔNG phải kiến thức nền và không phải kết luận; bỏ qua được bằng `--no-seed`), tiêu chí Đạt / Chưa đạt / Chưa xác định.

| Người dùng muốn | Workflow |
|---|---|
| Rà pháp lý website / app / nền tảng (thương mại điện tử, dữ liệu cá nhân, lưu trữ dữ liệu, xác thực người bán...) | `workflows/website-audit.json` |
| Mở / vận hành hộ kinh doanh hoặc doanh nghiệp một người (đăng ký, thuế, kế toán, lao động) | `workflows/solo-business.json` |

Cách chạy:

1. **Dữ kiện.** Đọc mục `facts` của workflow. Quét code / nội dung thực tế nếu có thể; còn thiếu thì hỏi người dùng gọn (tối đa 5 câu một lượt, nhóm câu theo ảnh hưởng). Không hỏi cái đọc được từ code. Lưu thành `facts.json`.
2. **Gom bằng chứng.** `node scripts/run-workflow.mjs workflows/website-audit.json --facts facts.json --out out/`. Script gọi search / fetch theo từng bước, ghi `out/evidence.md` + `evidence.json` (số hiệu, Điều, tình trạng, link, trích đoạn) và danh sách cảnh báo hiệu lực. Chưa có kết luận nào ở bước này.
3. **Đọc và chấm.** Với mỗi bước: đọc toàn văn Điều trong `seed` và kết quả truy vấn (`node scripts/tnl-cli.mjs fetch ...` khi cần đọc thêm), rút nghĩa vụ cụ thể, đối chiếu với dữ kiện, xếp Đạt / Chưa đạt / Chưa xác định / Không áp dụng theo tiêu chí của bước. Mỗi dòng Đạt hoặc Chưa đạt cần ít nhất một căn cứ đã đọc. Thiếu căn cứ hoặc thiếu dữ kiện: "Chưa xác định", ghi dữ kiện còn thiếu.
4. **Báo cáo.** Theo mẫu `references/audit-report-template.md`: tóm tắt đếm, 2-3 việc nên làm trước (theo phụ thuộc: cái nào chặn cái nào), bảng audit có cột căn cứ, danh sách "kho còn thiếu / đáng ngờ", giới hạn. Ví dụ đầy đủ: `examples/website-audit/audit-report.md`.
5. **Báo kho thiếu.** Văn bản không có trong kho, tình trạng đáng ngờ, văn bản gốc chưa gộp sửa đổi: ghi vào báo cáo; người dùng có thể mở issue theo mẫu "Báo sai dữ liệu" của repo.

Khi người dùng chỉ hỏi một việc nhỏ trong workflow, không chạy cả quy trình: chạy đúng bước liên quan.

## 4b. Luôn tìm văn bản hướng dẫn / sửa đổi MỚI NHẤT (bắt buộc ở mỗi bước)

Đã có lần một agent viết theo trí nhớ bỏ sót nghị định hướng dẫn mới ban hành, dù kho có sẵn. Quy tắc:

1. Không bao giờ lấy số hiệu từ trí nhớ hay từ `seed` mà không tra lại. Seed chỉ để khỏi bắt đầu từ số không.
2. Với mỗi luật / nghị định dùng làm căn cứ: tìm xem đã có nghị định, thông tư HƯỚNG DẪN và văn bản SỬA ĐỔI chưa. Chạy ít nhất 3 cách hỏi: (a) theo ý của nghĩa vụ; (b) theo đúng cách văn bản hướng dẫn hay viết ("quy định chi tiết ...", "hướng dẫn ...", tên Điều của luật mẹ); (c) kèm năm hiện tại. Tìm theo tên văn bản thường KHÔNG ra, tìm theo nội dung nghĩa vụ mới ra.
3. Đọc phần "Ứng viên văn bản MỚI HƠN" trong `evidence.md` (runner dò theo tên Điều): văn bản nào ban hành sau căn cứ mà cùng chủ đề thì mở ra đọc; chỉ bỏ qua khi đã đọc và thấy không liên quan.
4. Văn bản mới hơn cùng chủ đề đã tìm thấy: dùng nó làm căn cứ chính, ghi văn bản cũ là nền; nếu hai văn bản có vẻ mâu thuẫn mà kho không nói quan hệ, ghi cả hai và đánh "Chưa xác định".
5. Không tìm thấy văn bản hướng dẫn: ghi "chưa thấy văn bản hướng dẫn trong kho (đã thử <các truy vấn>)", không khẳng định "chưa có".

## 5. Bảng thủ tục

`procedures/BANG-THU-TUC.md` (sinh từ `procedures/*.json`): tên thủ tục, ai làm, khi nào, nộp ở đâu, căn cứ. Số hiệu trong bảng là KẾT QUẢ TRA ngày ghi (không phải kiến thức nền); mỗi dòng có `recheck_query` để tra lại. Luật đổi: trước khi dùng, chạy `node scripts/verify-procedures.mjs procedures/*.json` (kiểm đoạn trích căn cứ còn nguyên trong kho, in tình trạng hiệu lực hiện tại). Dòng nào lệch hoặc căn cứ hết hiệu lực thì tra lại bằng `search`, đừng dùng nguyên dòng cũ. Thủ tục không có trong bảng: tra bằng `search` rồi trả lời theo quy tắc mục 3; đừng "đoán cho giống".

## 6. Thêm workflow / dòng thủ tục

Xem `CONTRIBUTING.md`. Nguyên tắc: checklist không nhúng kết luận pháp lý; dòng thủ tục nào cũng phải có `evidence` (đoạn nguyên văn trong Điều) để script kiểm được.
