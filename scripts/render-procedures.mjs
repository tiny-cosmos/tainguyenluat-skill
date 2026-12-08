#!/usr/bin/env node
// Dựng procedures/BANG-THU-TUC.md từ procedures/*.json (mỗi dòng đã có căn cứ). Dùng: node scripts/render-procedures.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'procedures');
const files = readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
const cell = (s) => String(s || '').replace(/\|/g, '/').replace(/\s*\n\s*/g, ' ');
const out = ['# Bảng thủ tục', '', 'Sinh tự động từ `procedures/*.json` bằng `node scripts/render-procedures.mjs`. Mỗi dòng có căn cứ đã đọc toàn văn Điều trong kho tainguyenluat.com vào ngày ghi ở từng nhóm; **chạy `node scripts/verify-procedures.mjs procedures/*.json` trước khi dùng** (luật đổi thường xuyên, script in lại tình trạng hiệu lực từng căn cứ). Số hiệu và Điều trong bảng là KẾT QUẢ TRA ngày ghi ở từng nhóm, không phải kiến thức nền: cột "Tra lại" là truy vấn để tra lại hiệu lực và tìm văn bản hướng dẫn / sửa đổi mới hơn trước khi dùng. Không phải tư vấn pháp lý. Cột "Lưu ý" ghi điều kiện, ngoại lệ và chỗ kho chưa chắc.', ''];
for (const f of files) {
  const d = JSON.parse(readFileSync(join(dir, f), 'utf8'));
  out.push(`## Nhóm \`${d.scope}\` (kiểm ngày ${d.verified_on})`, '');
  let group = '';
  for (const p of d.procedures) {
    if (p.group !== group) { group = p.group; out.push('', `### ${group}`, '', '| Mã | Thủ tục | Ai | Khi nào | Nộp ở đâu | Căn cứ (tra ngày ghi ở nhóm) | Tra lại | Lưu ý |', '|---|---|---|---|---|---|---|---|'); }
    const seen = new Set();
    const basis = p.basis.filter((b) => { const k = b.key + '#' + b.dieu; if (seen.has(k)) return false; seen.add(k); return true; })
      .map((b) => `[${b.key} Đ${b.dieu}](https://tainguyenluat.com/doc/${b.key}?dieu=${encodeURIComponent(String(b.dieu).split(/[,-]/)[0])})`).join('<br>');
    out.push(`| ${p.id} | ${cell(p.name)} | ${cell(p.who)} | ${cell(p.when)} | ${cell(p.where)} | ${basis} | ${cell(p.recheck_query)} | ${cell(p.note)} |`);
  }
  if (d.skipped?.length) { out.push('', '**Chưa đưa vào bảng (chưa tra được căn cứ hoặc ngoài phạm vi):**', ''); for (const s of d.skipped) out.push(`- ${s.topic}: ${s.reason}`); }
  out.push('');
}
writeFileSync(join(dir, 'BANG-THU-TUC.md'), out.join('\n'));
console.log('Đã ghi procedures/BANG-THU-TUC.md');
