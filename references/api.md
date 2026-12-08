# Hợp đồng API tainguyenluat.com (tóm tắt cho skill)

Nguồn đầy đủ: https://tainguyenluat.com/llms.txt và https://tainguyenluat.com/ket-noi-ai. JSON thô, không có model AI bên trong, không cần khoá. Giới hạn 60 lượt/phút/IP (quá thì HTTP 429 `{"error":"rate_limited","retry_after":N}`; `scripts/tnl.mjs` tự chờ và thử lại, kèm bộ nhớ đệm đĩa 24 giờ trong `.cache/`).

## Cổng gọi

| Cách | Dùng khi |
|---|---|
| MCP `https://tainguyenluat.com/mcp` (công cụ `search`, `fetch`; Streamable HTTP, không xác thực) | Agent đã cài MCP (Claude, ChatGPT, Cursor, Claude Code) |
| `POST /api/search`, `POST /api/fetch` | Script, CI, agent không có MCP |
| `GET /doc/<khoá>.md?dieu=N` | Đọc nhanh một văn bản / Điều dạng markdown |

## search

`POST /api/search {"query": "...", "count": 5}` (count tối đa 20). Gõ câu hỏi tự nhiên, tên văn bản, hoặc số hiệu ("Điều <N> <loại> <số/năm/ký hiệu>"); không dấu cũng được. Mỗi kết quả là MỘT Điều:

`{key, number, doc_title, doc_type, article, dieu, issued, effective, status, status_note?, replaced_by?, partial_by?, summary, url}`

- `key`: khoá văn bản dạng `<số>/<năm>/QH15`, `<số>/<năm>/ND-CP` (không dấu; ND, TT, QH, NQ...).
- `url`: luôn đưa cho người dùng.
- `summary` cắt ở 700 ký tự: muốn đủ thì `fetch`.
- Không có kết quả: có thể có `next` gợi ý đổi từ khoá hoặc tra bằng số hiệu.
- Xếp hạng không hoàn hảo: truy vấn về khái niệm đôi khi không ra Điều gốc (đã gặp ngày 08/12/2026: một Điều gốc của luật không ra khi hỏi bằng ý, ra khi mở mục lục văn bản; một nghị định hướng dẫn mới chỉ ra khi hỏi bằng đúng cách văn bản diễn đạt nghĩa vụ, không ra khi hỏi bằng tên văn bản). Khi nghi ngờ, `fetch` văn bản không kèm `dieu` để lấy mục lục rồi chọn Điều.

## fetch

`POST /api/fetch {"key": "<khoá>", "dieu": "9"}` (hoặc `"url"` của tainguyenluat.com / thuvienphapluat.vn / vbpl.vn).

- `dieu`: `"9"`, `"4-6"`, `"4,5,10-12"`. `"12"` không gồm `12a`; khoảng `4-6` gồm `5a`. Tối đa 60.000 ký tự một lần.
- `mode`: `full` (toàn văn ngắn), `toc` (văn bản dài: mục lục + `next`), `articles` (đúng các Điều đã xin; `articles_found` cho biết Điều nào tách được).
- Trường: `key, number, title, doc_type, issued, effective, status, status_note, url, mode, total_chars, content (markdown), replaced_by?, partial_by?`.
- 404 `{"error":"not_found"}`: kho không có văn bản (hoặc không có toàn văn). Ghi "kho chưa có", đừng suy diễn.

## Các nhãn `status` và cách xử lý

| Nhãn | Ý nghĩa với agent |
|---|---|
| Còn hiệu lực | Dùng, ghi "kho ghi còn hiệu lực" |
| Hết hiệu lực toàn bộ, Không còn phù hợp | Không dùng làm căn cứ. `replaced_by` (nếu có) là văn bản thay |
| Hết hiệu lực một phần | Dùng được nhưng phải kiểm Điều đang dẫn có bị bỏ / thay không. `partial_by` có thể trống: khi đó kho không nói phần nào; ghi rõ là chưa kiểm được |
| Ngưng hiệu lực | Tạm ngưng áp dụng |
| Chưa có hiệu lực | Ban hành rồi, chưa tới ngày; nêu `effective` |
| Cần kiểm | Các nguồn dữ liệu ghi khác nhau; đối chiếu Công báo |
| Chưa xác định, Chưa thấy văn bản làm hết hiệu lực | `status_note` thường nói "đừng khẳng định còn hay hết". Văn bản mới ban hành (2026) hay rơi vào nhóm này. Nêu `effective`, ghi đúng cụm của kho, không viết "còn hiệu lực" |

## Bẫy đã gặp khi dùng kho (quan sát ngày 2026-12-08; có thể đã đổi)

1. Văn bản gốc thường chưa gộp văn bản sửa đổi (ví dụ nghị định A sửa ngưỡng trong nghị định B, nhưng toàn văn B trong kho vẫn ghi ngưỡng cũ). Với nội dung dễ bị sửa (ngưỡng doanh thu, thời hạn, tên cơ quan sau sáp nhập đơn vị hành chính) hãy tìm thêm văn bản sửa đổi và đọc cả hai.
2. Cùng số hiệu có thể có nhiều dòng (văn bản hợp nhất, văn bản địa phương); kho chọn một dòng cho mỗi khoá. Văn bản hợp nhất (VBHN) hay thiếu.
3. Kho có thể ghi nghị định hướng dẫn "Còn hiệu lực" trong khi luật mẹ đã hết hiệu lực. Ghi cả hai, đừng chốt.
4. PDF Công báo có thể để lại dòng "CÔNG BÁO/Số ... Ngày ..." giữa Điều; bỏ qua khi trích.
5. Windows: `curl -d` làm hỏng chữ có dấu; dùng `scripts/tnl-cli.mjs` hoặc `--data-binary @file`.
