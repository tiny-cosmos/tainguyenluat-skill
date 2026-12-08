# Changelog

## 0.2.0 - 2026-12-08

- Đổi `start` thành `seed` (gợi ý có ngày, không phải kiến thức nền); thêm `seed_note`, cờ `--no-seed`.
- Runner tự dò văn bản hướng dẫn / sửa đổi mới theo tiêu đề Điều; thêm truy vấn theo câu chữ nghĩa vụ.
- Bảng thủ tục: mỗi dòng có `recheck_query`, `checked_on`, `note`; thêm cột "Tra lại".
- SKILL.md mục 4b: luôn tìm văn bản hướng dẫn mới nhất.

## 0.1.0 (2026-12-08)

Bản đầu tiên.

- `SKILL.md`: lõi "tra kho thật, kiểm hiệu lực, trích Điều kèm link", bảng xử lý từng nhãn tình trạng hiệu lực.
- Workflow dạng dữ liệu: `website-audit` (17 bước: phân loại nền tảng, pháp nhân và đăng ký, người bán, dữ liệu cá nhân, lưu trữ dữ liệu, thuế) và `solo-business` (9 bước: hình thức, đăng ký, thuế, kế toán, bán online, lao động, thay đổi / chấm dứt).
- `scripts/run-workflow.mjs`: chạy workflow, gom bằng chứng (số hiệu, Điều, hiệu lực, link, trích đoạn) vào `evidence.md` / `evidence.json`. `scripts/tnl.mjs` (client, bộ nhớ đệm, tự chờ khi bị giới hạn lượt), `scripts/tnl-cli.mjs`.
- Bảng thủ tục: 24 dòng (đăng ký, thuế, kế toán, thương mại điện tử, lao động, bảo hiểm, an toàn lao động), mỗi dòng có căn cứ kèm đoạn trích nguyên văn; `scripts/verify-procedures.mjs` kiểm lại với kho; `scripts/render-procedures.mjs` dựng `procedures/BANG-THU-TUC.md`.
- Mẫu báo cáo, ví dụ chạy thật `website-audit` từ đầu đến cuối (`examples/website-audit/`).
- Mẫu issue: báo sai dữ liệu, đề nghị workflow.
