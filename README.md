# tainguyenluat-skill

Skill cho AI agent: **tra luật Việt Nam từ kho thật, kiểm tình trạng hiệu lực, và rà soát bằng checklist có căn cứ**. Dùng với [tainguyenluat.com](https://tainguyenluat.com) (~179 nghìn văn bản, toàn văn từng Điều, quan hệ thay thế / sửa đổi, miễn phí, không cần tài khoản).

Khác với các skill pháp lý khác, skill này **không nhúng điều luật vào file**. Điều luật dễ cũ; kho thì cập nhật hằng ngày. Skill chỉ chứa:

1. **Cách tra và cách đọc hiệu lực**: bảng xử lý từng nhãn ("Còn hiệu lực", "Hết hiệu lực một phần", "Chưa thấy văn bản làm hết hiệu lực"...). Văn bản mới ban hành thường chưa chắc hiệu lực; skill bắt agent nói đúng như vậy thay vì khẳng định.
2. **Workflow rà soát** dạng dữ liệu (`workflows/*.json`): từng bước nói kiểm gì, hỏi sản phẩm dữ kiện nào, tra truy vấn nào, khi nào xếp Đạt / Chưa đạt / Chưa xác định. Kết luận lấy từ kho lúc chạy, không viết sẵn.
3. **Bảng thủ tục** (`procedures/`): ai làm, khi nào, nộp ở đâu, căn cứ. Số hiệu trong bảng là kết quả tra có ghi ngày (không phải kiến thức nền), mỗi dòng kèm truy vấn tra lại và đoạn trích nguyên văn từ Điều căn cứ; một script kiểm lại với kho (chạy hằng tuần trong CI).

> Không phải tư vấn pháp lý. Xem [DISCLAIMER.md](DISCLAIMER.md).

## Cài

**Claude Code (skill):**

```bash
git clone https://github.com/tiny-cosmos/tainguyenluat-skill ~/.claude/skills/tainguyenluat
```

Windows PowerShell: `git clone https://github.com/tiny-cosmos/tainguyenluat-skill $env:USERPROFILE\.claude\skills\tainguyenluat`. Cài riêng cho một dự án thì đổi thành `.claude/skills/tainguyenluat` trong dự án.

**Kết nối kho qua MCP** (khuyên dùng kèm skill, hoặc dùng riêng). Địa chỉ: `https://tainguyenluat.com/mcp`, không xác thực, công cụ `search` và `fetch`.

| Công cụ | Cách làm |
|---|---|
| Claude Code | `claude mcp add --transport http tainguyenluat https://tainguyenluat.com/mcp` (thêm `--scope user` để dùng ở mọi thư mục) |
| Claude (web, ứng dụng) | Customize > Connectors > Add custom connector, dán địa chỉ, chọn "No sign-in" |
| ChatGPT | Plugins / Connectors, thêm máy chủ MCP tuỳ chỉnh, dán địa chỉ, chọn không xác thực (tên menu đổi theo gói; có thể cần bật chế độ nhà phát triển) |
| Cursor | Thêm `{"mcpServers":{"tainguyenluat":{"url":"https://tainguyenluat.com/mcp"}}}` vào `~/.cursor/mcp.json`, khởi động lại Cursor |

Hướng dẫn gốc và giới hạn (60 lượt/phút/IP): https://tainguyenluat.com/ket-noi-ai.

**Không có skill, chỉ có MCP** (Claude, ChatGPT, Cursor...): vẫn hỏi được ("Điều 14 Luật Thương mại điện tử 2025 nói gì, còn hiệu lực không?"). Muốn chạy workflow: dán nội dung [SKILL.md](SKILL.md) vào hướng dẫn dự án (`CLAUDE.md`, `AGENTS.md`, Cursor rules...) và để thư mục `workflows/` trong dự án.

**Không có MCP:** các script dưới đây dùng HTTP trực tiếp, chỉ cần Node >= 18, không cài gói nào.

## Hỏi thử

- "Rà pháp lý cho sản phẩm này: nền tảng đăng tin trao đổi đồ cũ, beta miễn phí. Có phải lập công ty, thông báo Bộ Công Thương, xác thực tài khoản, lưu dữ liệu ở Việt Nam không?" (workflow `website-audit`)
- "Tôi bán hàng online, sắp thuê nhân viên đầu tiên. Cần làm những thủ tục gì, hạn nào?" (workflow `solo-business`)
- "Nghị định 13/2023 còn hiệu lực không?" (tra thẳng, kèm văn bản thay thế)
- "Ngưỡng doanh thu hộ kinh doanh không phải nộp thuế hiện là bao nhiêu? Dẫn Điều." (tra, đọc cả văn bản sửa đổi)

## Workflow

| Workflow | Dành cho | Bước |
|---|---|---|
| [`website-audit`](workflows/website-audit.json) | Rà website / ứng dụng / nền tảng: loại nền tảng thương mại điện tử, pháp nhân và đăng ký, người bán, kiểm duyệt, lưu trữ, dữ liệu cá nhân, chuyển dữ liệu ra nước ngoài, thuế | 17 |
| [`solo-business`](workflows/solo-business.json) | Hộ kinh doanh / doanh nghiệp một người: hình thức, đăng ký, thuế, kế toán, bán online, lao động và bảo hiểm, thay đổi / chấm dứt | 9 |

```bash
# 1. dữ kiện (hỏi người dùng hoặc quét code), lưu facts.json: xem examples/website-audit/facts.json
# 2. gom bằng chứng từ kho (chưa có kết luận)
node scripts/run-workflow.mjs workflows/website-audit.json --facts facts.json --out out/
# (thêm --no-seed để bỏ mọi văn bản gợi ý ghi sẵn, chỉ chạy bằng truy vấn)
# 3. agent đọc toàn văn từng Điều trong out/evidence.md, chấm từng bước, viết báo cáo theo references/audit-report-template.md
```

Kết quả mẫu chạy thật từ đầu đến cuối (sản phẩm giả định, ngày 08/12/2026; luật đổi nên phải tra lại, đừng dùng như kết luận): [`examples/website-audit/`](examples/website-audit/): `facts.json` (đầu vào), `run/evidence.md` (bằng chứng thô từ kho), [`audit-report.md`](examples/website-audit/audit-report.md) (báo cáo: 1 Đạt, 8 Chưa đạt, 7 Chưa xác định, 1 Không áp dụng, kèm căn cứ và link từng Điều).

Mỗi bước trả một trong bốn kết quả: **Đạt**, **Chưa đạt**, **Chưa xác định**, **Không áp dụng**. Không có căn cứ đã đọc thì chỉ được "Chưa xác định": skill thà nói chưa biết còn hơn điền từ trí nhớ.

## Bảng thủ tục

[`procedures/BANG-THU-TUC.md`](procedures/BANG-THU-TUC.md): 24 thủ tục (đăng ký, thuế, kế toán, thương mại điện tử, lao động, bảo hiểm, an toàn lao động). Nguồn là [`procedures/*.json`](procedures); mỗi dòng có `basis: [{key, dieu, evidence}]`.

```bash
node scripts/verify-procedures.mjs procedures/*.json   # kiểm evidence còn nguyên trong kho + in tình trạng hiệu lực hiện tại của từng căn cứ
node scripts/render-procedures.mjs                      # dựng lại BANG-THU-TUC.md
```

Thủ tục không có căn cứ tra được thì không đưa vào bảng; danh sách bỏ sót và lý do nằm ở mục `skipped` của từng file.

## Báo lỗi dữ liệu

Skill đọc kho, nên lỗi thường nằm ở kho hoặc ở một dòng thủ tục. Mở issue bằng mẫu **"Báo sai dữ liệu luật hoặc dòng thủ tục"**: số hiệu, Điều, lệnh tái hiện (`node scripts/tnl-cli.mjs fetch <khoá> <Điều>`), và link văn bản chính thức. Các loại hay gặp: tình trạng hiệu lực sai; kho thiếu văn bản; toàn văn chưa gộp văn bản sửa đổi; truy vấn không ra Điều đúng. Cũng có mẫu **"Đề nghị workflow hoặc thủ tục mới"**. Đừng đưa hồ sơ thật hay dữ liệu cá nhân vào issue.

## Tình trạng và giới hạn

- Phiên bản 0.1.0. Workflow `website-audit` đã chạy từ đầu đến cuối; `solo-business` mới chạy thử phần gom bằng chứng (chưa có báo cáo mẫu).
- Các văn bản mới ban hành (2026) trong kho thường mang nhãn "Chưa thấy văn bản làm hết hiệu lực" (chưa xác định được). Báo cáo ghi đúng như vậy và khuyên đối chiếu Công báo.
- Tìm văn bản hướng dẫn mới nhất là việc khó: kho tìm theo nội dung nghĩa vụ chứ không theo tên văn bản, nên đã có lần một nghị định hướng dẫn mới bị bỏ sót. Runner dò "ứng viên văn bản mới hơn" nhưng chưa bảo đảm bắt hết; xem SKILL.md mục 4b.
- Văn bản gốc trong kho thường chưa gộp văn bản sửa đổi; workflow nhắc đọc cả hai, nhưng việc tìm hết chuỗi sửa đổi vẫn phải làm tay.
- Xếp hạng tìm kiếm của kho chưa hoàn hảo (có khi không ra Điều gốc khi hỏi bằng ý); [`references/api.md`](references/api.md) ghi cách vòng qua.
- Chưa có dự thảo luật, chưa có điều ước, văn bản địa phương không đầy đủ.

## Ý tưởng và ghi công

Cấu trúc "checklist + căn cứ + báo cáo" học từ hai dự án cộng đồng: [vn-law-check](https://github.com/mhfed/vn-law-check) (MIT, rà website theo luật Việt Nam) và [opc-vn-business-law](https://github.com/diginno-net/opc-vn-business-law) (CC BY 4.0, cẩm nang cho doanh nghiệp một người). Repo này **không chép nội dung** của hai dự án đó: điểm khác là không nhúng kết luận pháp lý, mà tra kho lúc chạy và nói rõ tình trạng hiệu lực. Cảm ơn tác giả đã mở nguồn; nếu bạn thấy repo này giống nội dung của họ ở chỗ nào, xin mở issue để sửa hoặc ghi công.

## Giấy phép

[MIT](LICENSE) cho phần skill. Văn bản pháp luật là văn bản công khai của Nhà nước, không thuộc phạm vi bản quyền và không được cấp phép lại ở đây. Dữ liệu và dịch vụ tainguyenluat.com theo điều kiện của chính trang đó (miễn phí; xin dẫn link nguồn khi trả lời người dùng).
