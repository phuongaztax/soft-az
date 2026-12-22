/* Form trong trang mẫu chỉ để xem thử, không gửi dữ liệu đi đâu. */
document.querySelectorAll('form').forEach(function (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    f.querySelector('[role=status]').textContent = 'Đây là trang mẫu nên thông tin chưa được gửi. Ở trang thật, yêu cầu sẽ về Zalo hoặc Google Sheet của bạn.';
  });
});
