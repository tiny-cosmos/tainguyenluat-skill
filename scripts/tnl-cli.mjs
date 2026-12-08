#!/usr/bin/env node
// CLI mỏng: node scripts/tnl-cli.mjs search "<câu hỏi>" [số kết quả] | fetch <khoá> [dieu]
import { search, fetchDoc, norm, statusClass } from './tnl.mjs';
const [cmd, a, b] = process.argv.slice(2);
if (cmd === 'search' && a) {
  const r = await search(a, Number(b) || 5);
  if (r.http !== 200) { console.error('HTTP', r.http, r.error || ''); process.exitCode = 1; }
  for (const x of r.results || []) {
    console.log(`${x.key} | ${norm(x.article || x.dieu).slice(0, 100)} | ${x.status}${x.replaced_by ? ' -> thay bởi ' + [].concat(x.replaced_by).join(',') : ''}${x.partial_by ? ' (một phần bởi ' + [].concat(x.partial_by).join(',') + ')' : ''} | ${x.url}`);
    if (x.status_note) console.log('   ghi chú hiệu lực:', norm(x.status_note));
  }
  if (!r.results?.length) console.log('(không có kết quả)', r.next ? norm(r.next) : '');
} else if (cmd === 'fetch' && a) {
  const r = await fetchDoc(a, b);
  if (r.http !== 200) { console.error('HTTP', r.http, r.error || ''); process.exitCode = 1; }
  else { console.log(`# ${r.number} | ${r.status} [${statusClass(r.status)}] | hiệu lực từ ${r.effective || '?'} | ${r.url}${r.replaced_by ? ' | thay bởi ' + [].concat(r.replaced_by).join(',') : ''}`); if (r.status_note) console.log('# ghi chú:', norm(r.status_note)); console.log(r.content); }
} else { console.error('Dùng: node scripts/tnl-cli.mjs search "<câu hỏi>" [n] | fetch <khoá> [dieu]'); process.exitCode = 2; }
