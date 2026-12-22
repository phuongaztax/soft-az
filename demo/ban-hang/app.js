/* Demo bán hàng quán cà phê: bán tại quầy, màn hình pha chế, doanh thu trong ngày. */
const NHOM = { 'Cà phê': '#E7C9A5', 'Trà': '#BFE0C8', 'Đá xay': '#F4C6CF', 'Bánh': '#F6DE9A' }, SIZE_L = 6000;
const MON = [['Cà phê sữa đá', 25000, 'Cà phê'], ['Đen đá', 22000, 'Cà phê'], ['Bạc xỉu', 28000, 'Cà phê'], ['Cà phê muối', 35000, 'Cà phê'], ['Trà đào cam sả', 39000, 'Trà'], ['Trà tắc', 20000, 'Trà'], ['Trà vải', 35000, 'Trà'], ['Matcha đá xay', 49000, 'Đá xay'], ['Socola đá xay', 49000, 'Đá xay'], ['Bánh mì que', 15000, 'Bánh'], ['Bánh flan', 18000, 'Bánh'], ['Tiramisu', 39000, 'Bánh']];
const K = kho('banhang', () => {
  const don = []; const n = new Date(), phut = n.getHours() * 60 + n.getMinutes();
  const gio = [74, 61, 52, 40, 27, 14, 8, 3].map((t) => { const p = Math.max(0, phut - t); return String(Math.floor(p / 60)).padStart(2, '0') + ':' + String(p % 60).padStart(2, '0'); });
  gio.forEach((g, i) => { const m = [{ m: (i * 5) % 12, l: i % 3 === 0 && MON[(i * 5) % 12][2] !== 'Bánh', sl: 1 + (i % 2) }]; if (i % 2) m.push({ m: (i * 3 + 1) % 12, l: false, sl: 1 }); don.push({ so: i + 1, gio: g, mon: m, tt: i < 5 ? 'xong' : i === 5 ? 'pha' : 'cho', tra: i % 3 ? 'Tiền mặt' : 'Chuyển khoản' }); });
  return { don, gio: [], loc: 'Tất cả' };
}, true);
const S = K.s, gia = (d) => MON[d.m][1] + (d.l ? SIZE_L : 0), tien = (ds) => ds.reduce((t, d) => t + gia(d) * d.sl, 0), ten = (d) => MON[d.m][0] + (d.l ? ' (L)' : '');
function them(m, l) { const x = S.gio.find((d) => d.m === m && d.l === l); if (x) x.sl++; else S.gio.push({ m, l, sl: 1 }); }
function ban(p) {
  p.innerHTML = `<div class="ban"><div><div class="loc">${['Tất cả', ...Object.keys(NHOM)].map((n) => `<button type="button" data-loc="${n}" aria-pressed="${n === S.loc}">${n}</button>`).join('')}</div><div class="mon">${MON.map((m, i) => S.loc === 'Tất cả' || m[2] === S.loc ? `<button type="button" data-mon="${i}" style="background:${NHOM[m[2]]}">${m[0]}<span>${so(m[1])}</span></button>` : '').join('')}</div></div>
<aside class="gio" id="gio"><h2>Đơn mới</h2>${S.gio.length ? `<ul>${S.gio.map((d, i) => `<li><b>${ten(d)}</b><b class="so">${so(gia(d) * d.sl)}</b><div class="sl" data-i="${i}"><button type="button" data-v="-1" aria-label="Bớt ${ten(d)}">−</button><span>${d.sl}</span><button type="button" data-v="1" aria-label="Thêm ${ten(d)}">+</button></div>${MON[d.m][2] === 'Bánh' ? '' : `<div class="sl" data-i="${i}"><button type="button" data-size style="padding:0 12px">${d.l ? 'Đổi về M' : 'Đổi size L'}</button></div>`}</li>`).join('')}</ul><div class="t"><span>Tổng cộng</span><b>${vnd(tien(S.gio))}</b></div><div style="display:grid;gap:10px"><button class="nut" id="tm">Thu tiền mặt</button><button class="nut phu" id="ck">Khách đã chuyển khoản</button></div>` : '<p class="trong">Bấm vào món để thêm vào đơn.</p>'}</aside></div>${S.gio.length ? `<a class="xemdon" href="#gio">Xem đơn: ${S.gio.reduce((t, d) => t + d.sl, 0)} món, ${vnd(tien(S.gio))}</a>` : ''}`;
  p.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return; const i = b.closest('[data-i]')?.dataset.i;
    if (b.dataset.loc) S.loc = b.dataset.loc; else if (b.dataset.mon) them(+b.dataset.mon, false);
    else if (b.dataset.v) { S.gio[i].sl += +b.dataset.v; if (S.gio[i].sl < 1) S.gio.splice(i, 1); }
    else if (b.dataset.size !== undefined) { const d = S.gio.splice(i, 1)[0], x = S.gio.find((y) => y.m === d.m && y.l === !d.l); if (x) x.sl += d.sl; else S.gio.splice(i, 0, { ...d, l: !d.l }); }
    else if (b.id === 'ck') return chot('Chuyển khoản'); else if (b.id === 'tm') return moThu(); else return;
    app.ve();
  };
}
function moThu() {
  const t = tien(S.gio), o = $('#dua'); $('#can').textContent = 'Cần thu ' + vnd(t); o.value = '';
  const ds = [...new Set([t, ...[5e4, 1e5, 2e5, 5e5].map((x) => Math.ceil(t / x) * x)])].slice(0, 4);
  $('#nhanh').innerHTML = ds.map((x) => `<button type="button" class="nut phu" data-t="${x}">${so(x)}</button>`).join('');
  const tinh = () => { const d = +o.value - t; $('#xong').disabled = !o.value || d < 0; $('#thoi').textContent = !o.value ? '' : d < 0 ? 'Còn thiếu ' + vnd(-d) : 'Thối lại ' + vnd(d); };
  o.oninput = tinh; $('#nhanh').onclick = (e) => { if (e.target.dataset.t) { o.value = e.target.dataset.t; tinh(); } }; tinh(); $('#thu').showModal();
}
function chot(tra) { const n = new Date(); S.don.push({ so: S.don.length + 1, gio: String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0'), mon: S.gio.splice(0), tt: 'cho', tra }); app.ve(); bao('Đơn ' + S.don.length + ' đã chuyển sang quầy pha'); }
$('#thu form').onsubmit = () => chot('Tiền mặt'); $('#dong').onclick = () => $('#thu').close();
function pha(p) {
  const cot = [['cho', 'Chờ pha', '#D9822B', 'Bắt đầu pha', 'pha'], ['pha', 'Đang pha', '#2F6FC4', 'Pha xong', 'xong'], ['xong', 'Đã xong', '#0E7C66']];
  p.innerHTML = `<div class="pha">${cot.map(([id, n, c, nut, sau]) => { let ds = S.don.filter((d) => d.tt === id); const tg = ds.length; if (id === 'xong') ds = ds.slice(-4).reverse(); return `<section><h2>${n}: ${tg}</h2>${ds.map((d) => `<article class="phieu" style="--c:${c}"><h3>Đơn ${d.so}, ${d.gio}</h3><ul>${d.mon.map((m) => `<li>${m.sl} × ${ten(m)}</li>`).join('')}</ul>${nut ? `<button class="nut" data-so="${d.so}" data-sau="${sau}">${nut}</button>` : ''}</article>`).join('') || '<p>Không có đơn nào.</p>'}</section>`; }).join('')}</div>`;
  p.onclick = (e) => { const b = e.target.closest('[data-so]'); if (b) { S.don.find((d) => d.so === +b.dataset.so).tt = b.dataset.sau; app.ve(); } };
}
function doanhThu(p) {
  p.onclick = null; const tg = S.don.reduce((t, d) => t + tien(d.mon), 0), tm = S.don.filter((d) => d.tra === 'Tiền mặt').reduce((t, d) => t + tien(d.mon), 0), x = {};
  S.don.forEach((d) => d.mon.forEach((m) => { const o = x[m.m] ??= [0, 0]; o[0] += m.sl; o[1] += gia(m) * m.sl; }));
  p.innerHTML = `<dl class="tong"><div><dt>Doanh thu hôm nay</dt><dd>${vnd(tg)}</dd></div><div><dt>Số đơn</dt><dd>${S.don.length}</dd></div><div><dt>Tiền mặt trong két</dt><dd>${vnd(tm)}</dd></div><div><dt>Chuyển khoản</dt><dd>${vnd(tg - tm)}</dd></div></dl><div class="bc"><section><h2>Món bán được</h2><div class="cuon"><table><thead><tr><th>Món</th><th class="so">Số lượng</th><th class="so">Tiền</th></tr></thead><tbody>${Object.entries(x).sort((a, b) => b[1][1] - a[1][1]).map(([m, o]) => `<tr><td>${MON[m][0]}</td><td class="so">${o[0]}</td><td class="so">${so(o[1])}</td></tr>`).join('')}</tbody></table></div></section><section><h2>Đơn gần nhất</h2><div class="cuon"><table><thead><tr><th>Đơn</th><th>Giờ</th><th>Trả bằng</th><th class="so">Tiền</th></tr></thead><tbody>${S.don.slice(-10).reverse().map((d) => `<tr><td>${d.so}</td><td>${d.gio}</td><td>${d.tra}</td><td class="so">${so(tien(d.mon))}</td></tr>`).join('')}</tbody></table></div></section></div>`;
}
const app = khung('Quán cà phê', { ban: ['Bán hàng', ban], pha: ['Quầy pha', pha], dt: ['Doanh thu', doanhThu] }, K, 'ban');
