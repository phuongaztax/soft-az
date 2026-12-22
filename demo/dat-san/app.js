/* Demo quản lý sân cầu lông: lịch theo ngày, đặt, thu cọc, thu đủ, hủy, doanh thu 7 ngày. */
const SAN = ['Sân 1', 'Sân 2', 'Sân 3', 'Sân 4', 'Sân 5', 'Sân 6'], MO = 6, DONG = 22, TT = { cho: 'Chưa cọc', coc: 'Đã cọc 50%', du: 'Đã trả đủ' };
const ngay = (n) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
const tenNgay = (d, n) => (n === 0 ? 'Hôm nay' : n === 1 ? 'Ngày mai' : ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'][d.getDay()]) + ' ' + d.getDate() + '/' + (d.getMonth() + 1);
const cuoiTuan = (iso) => [0, 6].includes(new Date(iso + 'T12:00:00').getDay()), gia1 = (iso, h) => cuoiTuan(iso) || h >= 17 ? 120000 : 70000;
const K = kho('datsan', () => {
  const T = ['Nhóm anh Tuấn', 'Chị Hoa', 'CLB Sao Mai', 'Anh Phúc', 'Nhóm văn phòng', 'Bạn Linh', 'Anh Khoa', 'Lớp nhập môn'], dat = []; let id = 1;
  for (let n = 0; n < 7; n++) for (let s = 0; s < 6; s++) { [6 + (s * 2 + n) % 5, 17 + (s + n) % 3].forEach((h, k) => { if ((s + n * 2 + k) % 4 === 3) return; dat.push({ id: id, ngay: ngayISO(ngay(n)), san: s, gio: h, dai: 1 + (s + k) % 2, ten: T[(id * 3) % 8], sdt: '0900 000 ' + String(100 + id), tt: ['cho', 'coc', 'du'][(id + n) % 3] }); id++; }); }
  return { dat, id, xem: 0 };
}, true);
const S = K.s, tien = (d) => { let t = 0; for (let h = d.gio; h < d.gio + d.dai; h++) t += gia1(d.ngay, h); return t; }, daThu = (d) => d.tt === 'du' ? tien(d) : d.tt === 'coc' ? tien(d) / 2 : 0;
const taiO = (iso, s, h) => S.dat.find((d) => d.ngay === iso && d.san === s && h >= d.gio && h < d.gio + d.dai);
function lich(p) {
  const iso = ngayISO(ngay(S.xem)), ds = S.dat.filter((d) => d.ngay === iso); let h = '';
  for (let g = MO; g < DONG; g++) h += `<tr><th scope="row">${g}:00</th>${SAN.map((n, s) => { const d = taiO(iso, s, g); if (!d) return `<td><button type="button" class="r" data-s="${s}" data-g="${g}" aria-label="Đặt ${n} lúc ${g} giờ">${gia1(iso, g) / 1000}k</button></td>`; if (d.gio !== g) return ''; return `<td rowspan="${d.dai}"><button type="button" class="${d.tt}" style="min-height:${d.dai * 55 - 9}px" data-id="${d.id}" aria-label="${esc(d.ten)}, ${n}, ${g} giờ, ${TT[d.tt]}">${esc(d.ten)}</button></td>`; }).join('')}</tr>`;
  p.innerHTML = `<div class="ngay">${[0, 1, 2, 3, 4, 5, 6].map((n) => `<button type="button" data-n="${n}" aria-pressed="${n === S.xem}">${tenNgay(ngay(n), n)}</button>`).join('')}</div><div class="chu"><span><i class="cho"></i>Chưa cọc</span><span><i class="coc"></i>Đã cọc</span><span><i class="du"></i>Đã trả đủ</span><span>${ds.length} lượt đặt, đã thu ${vnd(ds.reduce((t, d) => t + daThu(d), 0))}</span></div><div class="cuon"><table class="luoi"><thead><tr><th>Giờ</th>${SAN.map((n) => `<th>${n}</th>`).join('')}</tr></thead><tbody>${h}</tbody></table></div><p style="margin-top:12px">Bấm ô trống để đặt sân. Bấm ô có tên để thu tiền hoặc hủy.</p>`;
  p.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.n) { S.xem = +b.dataset.n; app.ve(); } else if (b.dataset.id) xem(+b.dataset.id); else dat(iso, +b.dataset.s, +b.dataset.g); };
}
function dat(iso, s, g) {
  let max = 0; while (max < 3 && g + max < DONG && !taiO(iso, s, g + max)) max++;
  const H = $('#hop'); H.innerHTML = `<form method="dialog"><h2>${SAN[s]}, từ ${g}:00</h2><label>Tên khách<input class="o" name="ten" required maxlength="40"></label><label>Số điện thoại<input class="o" name="sdt" type="tel" required maxlength="15"></label><label>Chơi mấy giờ<select class="o" name="dai">${Array.from({ length: max }, (_, i) => `<option value="${i + 1}">${i + 1} giờ</option>`).join('')}</select></label><p style="font-size:20px;font-weight:700" id="tt" aria-live="polite"></p><div class="hang"><button class="nut">Đặt sân</button><button type="button" class="nut phu" data-dong>Đóng</button></div></form>`;
  H.onclick = null; const f = $('form', H), t = () => { $('#tt').textContent = 'Tổng ' + vnd(tien({ ngay: iso, gio: g, dai: +f.elements.dai.value })); }; t(); f.elements.dai.onchange = t;
  f.onsubmit = () => { const x = f.elements; S.dat.push({ id: S.id++, ngay: iso, san: s, gio: g, dai: +x.dai.value, ten: x.ten.value.trim() || 'Khách', sdt: x.sdt.value.trim(), tt: 'cho' }); app.ve(); bao('Đã đặt ' + SAN[s]); };
  $('[data-dong]', H).onclick = () => H.close(); H.showModal();
}
function xem(id) {
  const d = S.dat.find((x) => x.id === id), H = $('#hop'), t = tien(d);
  H.innerHTML = `<div class="cot"><h2>${esc(d.ten)}</h2><dl><dt>Sân</dt><dd>${SAN[d.san]}</dd><dt>Giờ</dt><dd>${d.gio}:00 đến ${d.gio + d.dai}:00</dd><dt>Điện thoại</dt><dd>${esc(d.sdt)}</dd><dt>Tiền sân</dt><dd>${vnd(t)}</dd><dt>Đã thu</dt><dd>${vnd(daThu(d))}</dd></dl><div class="hang">${d.tt === 'cho' ? `<button class="nut" data-v="coc">Thu cọc ${vnd(t / 2)}</button>` : ''}${d.tt !== 'du' ? `<button class="nut" data-v="du">Thu đủ ${vnd(t - daThu(d))}</button>` : ''}<button class="nut xoa" data-v="huy">Hủy đặt sân</button><button class="nut phu" data-v="">Đóng</button></div></div>`;
  H.onclick = (e) => { const v = e.target.dataset.v; if (v === undefined) return; H.onclick = null; H.close(); if (v === 'huy') { S.dat.splice(S.dat.indexOf(d), 1); bao('Đã hủy lượt của ' + d.ten); } else if (v) { d.tt = v; bao(v === 'du' ? 'Đã thu đủ tiền' : 'Đã thu cọc'); } app.ve(); }; H.showModal();
}
function doanhThu(p) {
  p.onclick = null; const r = [0, 1, 2, 3, 4, 5, 6].map((n) => { const ds = S.dat.filter((d) => d.ngay === ngayISO(ngay(n))); return [tenNgay(ngay(n), n), ds.length, ds.reduce((t, d) => t + d.dai, 0), ds.reduce((t, d) => t + tien(d), 0), ds.reduce((t, d) => t + daThu(d), 0)]; }), c = (i) => r.reduce((t, x) => t + x[i], 0);
  p.innerHTML = `<dl class="tong"><div><dt>Tiền sân 7 ngày tới</dt><dd>${vnd(c(3))}</dd></div><div><dt>Đã thu</dt><dd>${vnd(c(4))}</dd></div><div><dt>Còn phải thu</dt><dd>${vnd(c(3) - c(4))}</dd></div><div><dt>Giờ sân có khách</dt><dd>${Math.round(c(2) / (7 * 6 * (DONG - MO)) * 100)}%</dd></div></dl><div class="cuon"><table><thead><tr><th>Ngày</th><th class="so">Lượt đặt</th><th class="so">Giờ sân</th><th class="so">Tiền sân</th><th class="so">Đã thu</th><th class="so">Còn thu</th></tr></thead><tbody>${r.map((x) => `<tr><td>${x[0]}</td><td class="so">${x[1]}</td><td class="so">${x[2]}</td><td class="so">${so(x[3])}</td><td class="so">${so(x[4])}</td><td class="so">${so(x[3] - x[4])}</td></tr>`).join('')}</tbody></table></div>`;
}
const app = khung('Sân cầu lông', { lich: ['Lịch sân', lich], dt: ['Doanh thu', doanhThu] }, K, 'lich');
