// Client mỏng cho API công khai tainguyenluat.com (không cần khoá). Node >= 18, không phụ thuộc gói nào.
// Có sẵn: chờ giữa các lượt (giới hạn 60 lượt/phút/IP), tự thử lại khi 429, bộ nhớ đệm trên đĩa (mặc định 1 ngày).
import { mkdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const BASE = process.env.TNL_BASE || 'https://tainguyenluat.com';
const GAP_MS = Number(process.env.TNL_GAP_MS || 1200);
const TTL_MS = Number(process.env.TNL_CACHE_TTL_MS || 24 * 3600 * 1000);
const CACHE = process.env.TNL_CACHE_DIR || join(dirname(fileURLToPath(import.meta.url)), '..', '.cache');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let last = 0;

async function post(path, body) {
  const id = createHash('sha1').update(path + JSON.stringify(body)).digest('hex');
  const file = join(CACHE, id + '.json');
  if (process.env.TNL_NO_CACHE !== '1' && existsSync(file) && Date.now() - statSync(file).mtimeMs < TTL_MS) {
    return JSON.parse(readFileSync(file, 'utf8'));
  }
  for (let attempt = 0; attempt < 6; attempt++) {
    const wait = last + GAP_MS - Date.now();
    if (wait > 0) await sleep(wait);
    last = Date.now();
    const r = await fetch(BASE + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.status === 429) { await sleep(((j.retry_after || 5) + 1) * 1000); continue; }
    const out = { http: r.status, ...j };
    if (r.status === 200 || r.status === 404) { mkdirSync(CACHE, { recursive: true }); writeFileSync(file, JSON.stringify(out)); }
    return out;
  }
  return { http: 429, error: 'rate_limited' };
}

/** Tìm Điều theo ý / tên / số hiệu. Trả { http, results: [...] }. */
export const search = (query, count = 5) => post('/api/search', { query, count });
/** Đọc văn bản theo khoá (vd "91/2025/QH15", "356/2025/ND-CP"), tuỳ chọn dieu ("9", "4-6", "4,5,10"). */
export const fetchDoc = (key, dieu) => post('/api/fetch', dieu ? { key, dieu: String(dieu) } : { key });

export const docUrl = (key, dieu) => `${BASE}/doc/${key}${dieu ? `?dieu=${encodeURIComponent(String(dieu).split(/[,-]/)[0])}` : ''}`;
/** Gấp khoảng trắng để so chuỗi (toàn văn PDF hay xuống dòng giữa câu). */
export const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();
/** Gom nhãn hiệu lực của kho: con | het | mot-phan | chua-co | ngung | can-kiem (các nguồn ghi khác nhau) | chua-xac-dinh (gồm "Chưa thấy văn bản làm hết hiệu lực": chưa được khẳng định). */
export function statusClass(s) {
  if (/^Còn hiệu lực$/.test(s)) return 'con';
  if (/Hết hiệu lực toàn bộ|Không còn phù hợp/.test(s)) return 'het';
  if (/Hết hiệu lực một phần/.test(s)) return 'mot-phan';
  if (/Chưa có hiệu lực/.test(s)) return 'chua-co';
  if (/Ngưng hiệu lực/.test(s)) return 'ngung';
  if (/Cần kiểm/.test(s)) return 'can-kiem';
  return 'chua-xac-dinh';
}
