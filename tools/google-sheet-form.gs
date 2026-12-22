/*
 * Lưu yêu cầu tư vấn từ web vào Google Sheet.
 * 1. Tạo một Google Sheet, chọn Tiện ích mở rộng > Apps Script, dán toàn bộ file này vào.
 * 2. Triển khai > Tùy chọn triển khai mới > Ứng dụng web.
 *    Thực thi với tư cách: Tôi. Người có quyền truy cập: Bất kỳ ai.
 * 3. Chép link kết thúc bằng /exec, dán vào formEndpoint trong js/config.js.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var d = JSON.parse(e.postData.contents);
    if (!d.ten || !d.dienThoai) throw new Error('Thiếu thông tin');
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(['Thời gian', 'Họ tên', 'Điện thoại / Zalo', 'Nhu cầu']);
    sheet.appendRow([new Date(), clean(d.ten), clean(d.dienThoai), clean(d.nhuCau)]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false });
  } finally {
    lock.releaseLock();
  }
}
// Dấu nháy đầu ô: giữ số 0 đầu số điện thoại và chặn công thức do người lạ nhập
function clean(v) { return "'" + String(v || '').slice(0, 2000); }
function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
