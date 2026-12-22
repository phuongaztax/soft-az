/* Tiện ích chung. Dữ liệu chỉ nằm trong localStorage của người xem, không gửi đi đâu. */
const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const so = (n) => (Math.round(n) || 0).toLocaleString('vi-VN'), vnd = (n) => so(n) + 'đ';
const ngayISO = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const homNay = () => ngayISO(new Date());
// Kho dữ liệu: theoNgay = true thì sang ngày mới sẽ tạo lại dữ liệu mẫu
function kho(ten, mau, theoNgay) {
  const khoa = 'azdemo.' + ten; let s = null;
  try { s = JSON.parse(localStorage.getItem(khoa)); } catch (e) { s = null; }
  if (!s || (theoNgay && s.ngay !== homNay())) s = { ngay: homNay(), ...mau() };
  return { s, luu() { try { localStorage.setItem(khoa, JSON.stringify(this.s)); } catch (e) {} }, lamLai() { try { localStorage.removeItem(khoa); } catch (e) {} location.reload(); } };
}
let henBao; function bao(t) { const b = $('#bao'); b.textContent = t; b.classList.add('hien'); clearTimeout(henBao); henBao = setTimeout(() => b.classList.remove('hien'), 2600); }
function khung(ten, trang, k, macDinh) {
  document.body.insertAdjacentHTML('afterbegin', `<div class="tm"><span>Bản dùng thử, dữ liệu ví dụ. Những gì bạn nhập chỉ lưu trên trình duyệt này.</span><button type="button" id="lamlai">Làm lại từ đầu</button><a href="https://zalo.me/0941228567" target="_blank" rel="noopener">Làm bản tương tự cho tôi</a></div>
<header class="dau"><h1>${ten}</h1><nav aria-label="Màn hình">${Object.entries(trang).map(([id, t]) => `<button type="button" data-trang="${id}">${t[0]}</button>`).join('')}</nav></header>`);
  document.body.insertAdjacentHTML('beforeend', '<div id="bao" role="status"></div>');
  let cur = macDinh;
  const ve = () => { $$('[data-trang]').forEach((b) => b.dataset.trang === cur ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); trang[cur][1]($('main')); k.luu(); };
  $('nav').onclick = (e) => { const b = e.target.closest('[data-trang]'); if (b) { cur = b.dataset.trang; ve(); } };
  $('#lamlai').onclick = () => k.lamLai();
  ve(); return { ve, mo(id) { cur = id; ve(); } };
}
