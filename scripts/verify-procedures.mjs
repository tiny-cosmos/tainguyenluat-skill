#!/usr/bin/env node
// Kiểm bảng thủ tục: mỗi dòng phải có căn cứ [{key, dieu, evidence}]; evidence là đoạn chữ NGUYÊN VĂN có trong Điều đó ở kho.
// In kèm tình trạng hiệu lực hiện tại của từng văn bản căn cứ (để thấy ngay khi luật đổi).
// Dùng: node scripts/verify-procedures.mjs procedures/*.json   (thoát 1 nếu có căn cứ không kiểm được)
import { readFileSync } from 'node:fs';
import { fetchDoc, norm } from './tnl.mjs';

let bad = 0, rows = 0;
for (const f of process.argv.slice(2)) {
  const data = JSON.parse(readFileSync(f, 'utf8'));
  for (const p of data.procedures || []) {
    rows++;
    if (!p.basis?.length) { console.log(`✗ ${p.id}: không có căn cứ`); bad++; continue; }
    for (const b of p.basis) {
      const r = await fetchDoc(b.key, b.dieu);
      const ok = r.http === 200 && b.evidence && norm(r.content).includes(norm(b.evidence));
      console.log(`${ok ? '✓' : '✗'} ${p.id} ← ${b.key} Điều ${b.dieu} | ${r.http === 200 ? r.status : 'HTTP ' + r.http}${ok ? '' : ' | evidence không có trong văn bản'}`);
      if (!ok) bad++;
    }
  }
}
console.log(`\n${rows} dòng, ${bad} căn cứ lỗi`);
process.exitCode = bad ? 1 : 0;
