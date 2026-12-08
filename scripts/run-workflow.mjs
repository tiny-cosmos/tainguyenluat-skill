#!/usr/bin/env node
// Chạy một workflow: với mỗi bước, gọi /api/search theo "queries" và /api/fetch theo "start", gom bằng chứng
// (số hiệu, Điều, tình trạng hiệu lực, link, trích đoạn) thành evidence.json + evidence.md.
// KHÔNG kết luận: cột "Kết quả" để trống cho người / agent đọc toàn văn rồi điền.
//
// Dùng: node scripts/run-workflow.mjs workflows/website-audit.json [--facts facts.json] [--out out/] [--hits 3] [--excerpt 700]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { search, fetchDoc, docUrl, norm, statusClass } from './tnl.mjs';

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const wfPath = args.find((a) => a.endsWith('.json') && !args[args.indexOf(a) - 1]?.startsWith('--'));
if (!wfPath) { console.error('Dùng: node scripts/run-workflow.mjs <workflow.json> [--facts f.json] [--out dir] [--hits 3] [--excerpt 700]'); process.exit(2); }
const wf = JSON.parse(readFileSync(wfPath, 'utf8'));
const facts = flag('facts') ? JSON.parse(readFileSync(flag('facts'), 'utf8')) : {};
const outDir = flag('out', 'out');
const HITS = Number(flag('hits', 3));
const EXCERPT = Number(flag('excerpt', 700));
mkdirSync(outDir, { recursive: true });

const LABEL = { con: 'Còn hiệu lực', het: 'HẾT HIỆU LỰC', 'mot-phan': 'Hết hiệu lực một phần', 'chua-co': 'Chưa có hiệu lực', ngung: 'Tạm ngưng hiệu lực', 'can-kiem': 'Các nguồn ghi khác nhau', 'chua-xac-dinh': 'Chưa khẳng định được' };
const evidence = { workflow: wf.id, version: wf.version, ran_at: new Date().toISOString(), facts, steps: [] };
const warnings = [];
const docWarn = new Map();

const dieuOf = (a) => (/^Điều\s+(\d+[a-zđ]?)/i.exec(a || '') || [])[1] || '';
const excerptOf = (content) => {
  const t = String(content || ''); const i = t.indexOf('### Điều');
  return norm(i >= 0 ? t.slice(i) : t).slice(0, EXCERPT);
};

for (const st of wf.steps) {
  const rec = { id: st.id, group: st.group, check: st.check, ask: st.ask || [], hits: [], start: [], criteria: { pass: st.pass, fail: st.fail, unknown: st.unknown }, procedures: st.procedures || [] };
  for (const q of st.queries || []) {
    const r = await search(q, HITS);
    for (const x of r.results || []) {
      rec.hits.push({ query: q, key: x.key, dieu: dieuOf(x.article || x.dieu), heading: norm(x.article || x.dieu).slice(0, 110), doc: norm(x.doc_title || x.title).slice(0, 90), status: x.status, cls: statusClass(x.status), replaced_by: x.replaced_by || null, partial_by: x.partial_by || null, url: x.url });
    }
    if (!r.results?.length) rec.hits.push({ query: q, none: true });
  }
  for (const s of st.start || []) {
    const r = await fetchDoc(s.key, s.dieu);
    if (r.http !== 200) { rec.start.push({ key: s.key, dieu: s.dieu, missing: true, http: r.http }); warnings.push(`${st.id}: kho chưa có / không mở được ${s.key} (HTTP ${r.http})`); continue; }
    const cls = statusClass(r.status);
    const item = { key: s.key, dieu: s.dieu, title: norm(r.title).slice(0, 110), status: r.status, cls, status_note: r.status_note || null, effective: r.effective || null, issued: r.issued || null, replaced_by: r.replaced_by || null, partial_by: r.partial_by || null, url: docUrl(s.key, s.dieu), excerpt: excerptOf(r.content), mode: r.mode, articles_found: r.articles_found || null };
    rec.start.push(item);
    const note = { het: `đã HẾT HIỆU LỰC toàn bộ${r.replaced_by ? ` (thay bởi ${[].concat(r.replaced_by).join(', ')})` : ''}; đừng dùng làm căn cứ, tìm văn bản thay`, 'chua-xac-dinh': `kho ghi "${r.status}": chưa khẳng định được còn hay hết hiệu lực (hiệu lực từ ${r.effective || '?'})`, 'mot-phan': `"Hết hiệu lực một phần"${r.partial_by ? ` bởi ${[].concat(r.partial_by).join(', ')}` : ''}; kiểm Điều đang dùng có bị ảnh hưởng không`, 'chua-co': `CHƯA CÓ HIỆU LỰC (hiệu lực từ ${r.effective || '?'})`, ngung: 'đang TẠM NGƯNG hiệu lực', 'can-kiem': 'các nguồn dữ liệu ghi tình trạng khác nhau; đối chiếu Công báo' }[cls];
    if (note) { const w = docWarn.get(s.key) || { note, steps: [] }; w.steps.push(st.id); docWarn.set(s.key, w); }
    if (s.dieu && r.articles_found && !String(s.dieu).split(',').every((d) => d.includes('-') || r.articles_found.includes(d.trim()))) warnings.push(`${st.id}: ${s.key} không tách được đủ Điều "${s.dieu}" (tìm thấy: ${r.articles_found.join(', ')})`);
  }
  evidence.steps.push(rec);
  process.stderr.write(`${st.id} xong\n`);
}
for (const [k, w] of docWarn) warnings.push(`${k}: ${w.note} (dùng ở ${[...new Set(w.steps)].join(', ')})`);
evidence.warnings = warnings;
writeFileSync(join(outDir, 'evidence.json'), JSON.stringify(evidence, null, 2));

// ---- evidence.md
const link = (h) => h.url || '';
const lines = [];
lines.push(`# Bằng chứng tra kho: ${wf.title}`, '', `Workflow \`${wf.id}\` v${wf.version}, chạy ${evidence.ran_at.slice(0, 16).replace('T', ' ')} UTC trên ${process.env.TNL_BASE || 'https://tainguyenluat.com'}.`, '');
lines.push('> Đây là đầu ra THÔ của máy: chưa có kết luận. Cột "Kết quả" để trống cho người / agent đọc toàn văn từng Điều rồi điền. Tình trạng hiệu lực lấy từ kho; "Chưa khẳng định được" nghĩa là kho chưa chắc, đừng nói còn hiệu lực.', '');
if (Object.keys(facts).length) { lines.push('## Dữ kiện sản phẩm', ''); for (const [k, v] of Object.entries(facts)) lines.push(`- \`${k}\`: ${v}`); lines.push(''); }
if (warnings.length) { lines.push('## Cảnh báo về văn bản', ''); for (const w of warnings) lines.push(`- ${w}`); lines.push(''); }
let group = '';
for (const s of evidence.steps) {
  if (s.group !== group) { group = s.group; lines.push(`## ${group}`, ''); }
  lines.push(`### ${s.id}. ${s.check}`, '');
  const missingFacts = s.ask.filter((f) => !(f in facts));
  if (s.ask.length) lines.push(`Dữ kiện cần: ${s.ask.map((f) => `\`${f}\`${f in facts ? '' : ' (chưa có)'}`).join(', ')}`, '');
  lines.push('| Văn bản | Điều | Tình trạng (kho) | Nguồn |', '|---|---|---|---|');
  for (const x of s.start) lines.push(x.missing ? `| ${x.key} | ${x.dieu} | KHO CHƯA CÓ | |` : `| ${x.key}: ${x.title.replace(/\|/g, '/')} | ${x.dieu} | ${LABEL[x.cls] || x.status}${x.replaced_by ? `; thay bởi ${[].concat(x.replaced_by).join(', ')}` : ''} | ${x.url} |`);
  const seen = new Set();
  for (const h of s.hits) {
    if (h.none) { lines.push(`| (truy vấn không ra kết quả: "${h.query}") | | | |`); continue; }
    const id = h.key + '#' + h.dieu; if (seen.has(id) || s.start.some((x) => x.key === h.key && String(x.dieu).split(/[,-]/).includes(h.dieu))) continue; seen.add(id);
    lines.push(`| ${h.key}: ${h.doc.replace(/\|/g, '/')} (tìm thấy qua truy vấn) | ${h.dieu || h.heading.slice(0, 30)} | ${LABEL[h.cls] || h.status} | ${link(h)} |`);
  }
  lines.push('', `Đạt khi: ${s.criteria.pass}`, `Chưa đạt khi: ${s.criteria.fail}`, `Chưa xác định khi: ${s.criteria.unknown}`, '', 'Kết quả: ⬜ (chưa đánh giá)', '');
}
writeFileSync(join(outDir, 'evidence.md'), lines.join('\n'));
console.log(`Xong: ${evidence.steps.length} bước, ${warnings.length} cảnh báo → ${join(outDir, 'evidence.md')}, ${join(outDir, 'evidence.json')}`);
