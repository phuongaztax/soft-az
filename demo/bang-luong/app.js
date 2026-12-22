/* Demo bảng lương rút gọn. Tham số áp dụng từ 07/2026; công thức đơn giản hóa để dùng thử. */
const LUAT = { banThan: 15500000, phuThuoc: 6200000, tranBH: 20 * 2530000, nld: 10.5, dn: 23.5, bac: [[1e7, 5], [3e7, 10], [6e7, 20], [1e8, 30], [Infinity, 35]] };
const CONG = 26;
const K = kho('luong', () => ({ nv: [
  { ten: 'Nguyễn Văn An', vt: 'Giám đốc', luong: 30000000, pc: 3000000, cong: 26, tc: 0, ung: 0, pt: 2 },
  { ten: 'Trần Thị Bình', vt: 'Kế toán', luong: 15000000, pc: 1000000, cong: 26, tc: 8, ung: 2000000, pt: 1 },
  { ten: 'Lê Văn Cường', vt: 'Kinh doanh', luong: 22000000, pc: 2000000, cong: 25, tc: 0, ung: 0, pt: 0 },
  { ten: 'Phạm Thị Dung', vt: 'Thợ may', luong: 9000000, pc: 500000, cong: 26, tc: 20, ung: 1000000, pt: 1 },
  { ten: 'Hoàng Minh Đức', vt: 'Kho', luong: 8500000, pc: 500000, cong: 24, tc: 12, ung: 0, pt: 0 }], chon: 0 }));
const NV = K.s.nv;
function thue(tn) { let t = 0, duoi = 0; for (const [tran, ts] of LUAT.bac) { if (tn <= duoi) break; t += (Math.min(tn, tran) - duoi) * ts / 100; duoi = tran; } return Math.round(t); }
function tinh(e) {
  const theoCong = Math.round(e.luong * e.cong / CONG), tangCa = Math.round(e.luong / CONG / 8 * 1.5 * e.tc);
  const nenBH = Math.min(e.luong, LUAT.tranBH), bh = Math.round(nenBH * LUAT.nld / 100), dn = Math.round(nenBH * LUAT.dn / 100);
  const tnct = Math.max(0, theoCong + e.pc - bh - LUAT.banThan - LUAT.phuThuoc * e.pt), tncn = thue(tnct), gop = theoCong + e.pc + tangCa;
  return { theoCong, tangCa, gop, bh, dn, tnct, tncn, thuc: gop - bh - tncn - e.ung };
}
const cong = (f) => NV.reduce((t, e) => t + tinh(e)[f], 0);
const COT = [['luong', 'Lương tháng', 5e8], ['pc', 'Phụ cấp', 1e8], ['cong', 'Ngày công', 31], ['tc', 'Giờ tăng ca', 60], ['ung', 'Tạm ứng', 5e8]];
const GHI = '<p class="ghi">Bản dùng thử tính đơn giản: 26 công, tăng ca 150% và không tính thuế, phụ cấp chịu thuế, bảo hiểm 10,5% trên lương tháng. Bản làm riêng sẽ theo hợp đồng, ca đêm, ngày lễ và quy chế của công ty bạn.</p>';
function bang(m) {
  m.innerHTML = `<div class="tren"><h2>Bảng lương tháng này</h2><div class="hang"><button class="nut" id="tn">Thêm nhân viên</button><button class="nut phu" id="xuat">Tải file Excel (CSV)</button></div></div><dl class="tong" id="tg"></dl>
<div class="cuon"><table><thead><tr><th>Nhân viên</th>${COT.map((c) => `<th class="so">${c[1]}</th>`).join('')}<th class="so">Tổng thu nhập</th><th class="so">Bảo hiểm</th><th class="so">Thuế TNCN</th><th class="so">Thực nhận</th><th></th></tr></thead><tbody>${NV.map((e, i) => `<tr data-i="${i}"><th scope="row">${esc(e.ten)}<small>${esc(e.vt)}</small></th>${COT.map(([k, n, max]) => `<td class="so"><input class="o${max < 100 ? ' n' : ''}" inputmode="numeric" data-k="${k}" data-max="${max}" value="${so(e[k])}" aria-label="${n} của ${esc(e.ten)}"></td>`).join('')}<td class="so" data-r="gop"></td><td class="so" data-r="bh"></td><td class="so" data-r="tncn"></td><td class="so thuc" data-r="thuc"></td><td><button class="nut xoa" data-xoa aria-label="Xóa ${esc(e.ten)}">Xóa</button></td></tr>`).join('') || '<tr><td colspan="11" class="trong">Chưa có nhân viên. Bấm "Thêm nhân viên" để bắt đầu.</td></tr>'}</tbody></table></div>${GHI}`;
  const so2 = () => { $$('tr[data-i]', m).forEach((r) => { const t = tinh(NV[r.dataset.i]); $$('[data-r]', r).forEach((c) => { c.textContent = so(t[c.dataset.r]); }); }); $('#tg').innerHTML = `<div><dt>Tổng thực nhận</dt><dd>${vnd(cong('thuc'))}</dd></div><div><dt>Bảo hiểm và công đoàn công ty đóng</dt><dd>${vnd(cong('dn'))}</dd></div><div><dt>Thuế TNCN phải nộp</dt><dd>${vnd(cong('tncn'))}</dd></div>`; };
  so2();
  const doc = (o) => Math.min(+o.dataset.max, parseInt(o.value.replace(/\D/g, '') || '0', 10));
  m.oninput = (e) => { const o = e.target; if (!o.dataset.k) return; NV[o.closest('tr').dataset.i][o.dataset.k] = doc(o); so2(); K.luu(); };
  m.onchange = (e) => { if (e.target.dataset.k) e.target.value = so(doc(e.target)); };
  m.onclick = (e) => { if (e.target.dataset.xoa !== undefined) { const x = NV.splice(e.target.closest('tr').dataset.i, 1)[0]; K.s.chon = 0; app.ve(); bao('Đã xóa ' + x.ten); } };
  $('#tn').onclick = () => $('#them').showModal(); $('#xuat').onclick = xuat;
}
function xuat() {
  const o = (v) => typeof v === 'number' ? v : '"' + (/^[=+\-@\t\r]/.test(v) ? "'" : '') + String(v).replace(/"/g, '""') + '"';
  const d = [['Họ tên', 'Vị trí', ...COT.map((c) => c[1]), 'Tổng thu nhập', 'Bảo hiểm', 'Thuế TNCN', 'Thực nhận'], ...NV.map((e) => { const t = tinh(e); return [e.ten, e.vt, ...COT.map((c) => e[c[0]]), t.gop, t.bh, t.tncn, t.thuc]; })];
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + d.map((r) => r.map(o).join(',')).join('\r\n')], { type: 'text/csv' })); a.download = 'bang-luong-mau.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); bao('Đã tải bảng lương');
}
function phieu(m) {
  m.oninput = m.onchange = m.onclick = null; const e = NV[K.s.chon]; if (!e) { m.innerHTML = '<p class="trong">Chưa có nhân viên để in phiếu.</p>'; return; }
  const t = tinh(e), d = [['Lương theo ' + e.cong + ' công', t.theoCong], ['Phụ cấp', e.pc], ['Tăng ca ' + e.tc + ' giờ', t.tangCa], ['Bảo hiểm (10,5%)', -t.bh], ['Thuế TNCN', -t.tncn], ['Đã tạm ứng', -e.ung]];
  m.innerHTML = `<div class="tren khongin"><label>Nhân viên <select class="o" id="ai">${NV.map((x, i) => `<option value="${i}"${i === K.s.chon ? ' selected' : ''}>${esc(x.ten)}</option>`).join('')}</select></label><button class="nut" id="in">In phiếu lương</button></div><article class="phieu"><h2>Phiếu lương: ${esc(e.ten)}</h2><p>${esc(e.vt)}, ${e.pt} người phụ thuộc</p><dl>${d.map(([n, v]) => `<dt>${n}</dt><dd class="so">${so(v)}</dd>`).join('')}<dt class="cuoi">Thực nhận</dt><dd class="so cuoi">${vnd(t.thuc)}</dd></dl><p class="ghi">Thu nhập tính thuế: ${vnd(t.tnct)}, sau khi trừ bảo hiểm và giảm trừ gia cảnh.</p></article>`;
  $('#ai').onchange = (x) => { K.s.chon = +x.target.value; app.ve(); }; $('#in').onclick = () => print();
}
$('#dong').onclick = () => $('#them').close();
$('#them form').onsubmit = (e) => { const f = e.target.elements; NV.push({ ten: f.ten.value.trim() || 'Nhân viên mới', vt: f.vt.value.trim(), luong: +f.luong.value, pc: 0, cong: CONG, tc: 0, ung: 0, pt: +f.pt.value }); e.target.reset(); app.mo('bang'); bao('Đã thêm nhân viên'); };
const app = khung('Bảng lương', { bang: ['Bảng lương', bang], phieu: ['Phiếu lương', phieu] }, K, 'bang');
