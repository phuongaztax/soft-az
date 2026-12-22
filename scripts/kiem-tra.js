/* Kiểm tra trang trước khi đăng: node scripts/kiem-tra.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const errs = [], err = (m) => errs.push(m);
const html = read('index.html'), app = read('js/app.js'), bai = read('js/bai-hoc.js'), kt = read('kien-thuc.html');

for (const f of fs.readdirSync(path.join(root, 'js')).filter((x) => x.endsWith('.js'))) {
  try { new vm.Script(read('js/' + f), { filename: f }); } catch (e) { err('Lỗi cú pháp js/' + f + ': ' + e.message); }
}
for (const [f, s] of [['index.html', html], ['js/app.js', app], ['js/bai-hoc.js', bai], ['kien-thuc.html', kt]]) {
  for (const m of s.match(/\[(GIÁ|SỐ [A-ZÀ-Ỹ]+|TÊN [A-ZÀ-Ỹ]+|LINK)\]/g) || []) err(f + ' còn chữ mẫu ' + m);
  for (const m of new Set(s.match(/(?:assets|js|css|mau)\/[\w./-]+\.\w+/g) || [])) if (!fs.existsSync(path.join(root, m))) err(f + ' gọi file không tồn tại: ' + m);
}

for (const goc of ['mau', 'demo']) for (const d of fs.readdirSync(path.join(root, goc), { withFileTypes: true }).filter((x) => x.isDirectory() && !x.name.startsWith('.'))) {
  const f = goc + '/' + d.name + '/index.html', s = read(f);
  if (!app.includes("id: '" + d.name + "'")) err(f + ' chưa khai trong js/app.js');
  for (const m of s.matchAll(/(?:src|href)="(?!https?:|#|data:)([^"?#]+)/g)) if (!fs.existsSync(path.join(root, goc, d.name, m[1]))) err(f + ' gọi file không tồn tại: ' + m[1]);
}

let lessons = [], chang = [], ten = {}, lo = [];
try {
  ({ lessons, chang, ten, lo } = vm.runInNewContext(bai + ';({ lessons: LESSONS_BASE.concat(lessonsExtra), chang: CHANG, ten: TEN_NGAN, lo: LO_TRINH })'));
} catch (e) { err('Không đọc được danh sách bài học: ' + e.message); }
const ids = new Set(), nums = new Set();
lessons.forEach((l, i) => {
  const at = 'Bài ' + (l.n || i + 1) + ' (' + (l.id || 'thiếu id') + '): ';
  for (const k of ['id', 'n', 'title', 'tag', 'desc']) if (!l[k]) err(at + 'thiếu ' + k);
  if (ids.has(l.id)) err(at + 'trùng id'); ids.add(l.id);
  if (nums.has(l.n)) err(at + 'trùng số bài n'); nums.add(l.n);
  if (!(l.recap || []).length) err(at + 'thiếu recap');
  if (!(l.quiz || []).length) err(at + 'thiếu quiz');
  (l.quiz || []).forEach((q, k) => {
    if (!q.q || !q.why || !Array.isArray(q.o) || q.o.length < 2) err(at + 'câu ' + (k + 1) + ' thiếu q, o hoặc why');
    else if (!Number.isInteger(q.a) || q.a < 0 || q.a >= q.o.length) err(at + 'câu ' + (k + 1) + ' có đáp án a nằm ngoài danh sách (tính từ 0)');
  });
  (l.tips || []).forEach((t, k) => { if (!t.title || !t.body) err(at + 'mẹo ' + (k + 1) + ' thiếu title hoặc body'); });
  (l.sources || []).forEach((s, k) => { if (!s.t || !/^https:\/\//.test(s.url || '')) err(at + 'nguồn ' + (k + 1) + ' thiếu t hoặc url https'); });
  (l.readings || []).forEach((r, k) => { if (!r.title || !r.sum || !Array.isArray(r.body)) err(at + 'bài đọc ' + (k + 1) + ' thiếu title, sum hoặc body (mảng đoạn văn)'); });
  if (!(l.slides || []).length && !(l.phan || []).length) err(at + 'cần có slides hoặc phan (nội dung)');
  (l.phan || []).forEach((p, k) => { if (!p.h || !(p.p || p.ds)) err(at + 'phần ' + (k + 1) + ' thiếu h, p hoặc ds'); });
  (l.thu || []).forEach((t, k) => { if (!t.ten || !t.lenh || !t.kq) err(at + 'lệnh ' + (k + 1) + ' thiếu ten, lenh hoặc kq'); });
  if (!ten[l.id]) err(at + 'chưa có trong TEN_NGAN');
  const soLan = chang.flatMap((c) => c.bai).filter((x) => x === l.id).length;
  if (soLan !== 1) err(at + 'phải nằm trong đúng một chặng của CHANG (đang có ' + soLan + ')');
});
for (const g of [...chang, ...lo]) for (const id of g.bai) if (!ids.has(id)) err('CHANG/LO_TRINH "' + g.ten + '" trỏ tới bài không tồn tại: ' + id);

if (errs.length) { console.error(errs.map((e) => '✗ ' + e).join('\n')); process.exit(1); }
console.log('✓ Đạt: ' + lessons.length + ' bài học, không thiếu file, không còn chữ mẫu.');
