# AZ App Studio – soft-az.online

Trang tĩnh gồm trang chính giới thiệu dịch vụ (`index.html`) và trang Kiến thức (`kien-thuc.html`, 12 bài học). HTML + JavaScript thuần, không build, không thư viện. Nội dung bằng tiếng Việt.

## Lệnh
- Kiểm tra (chạy sau mỗi lần sửa): `node scripts/kiem-tra.js`
- Xem thử: `python -m http.server 5500`, mở http://localhost:5500
- Đăng lên VPS: `sh deploy/dang.sh`. Máy chủ dùng chung với dự án khác: không đụng container khác, sửa `/opt/caddy/Caddyfile` phải sao lưu, validate rồi mới reload.

## Muốn sửa gì thì mở file nào
| Việc | File |
|---|---|
| Chữ, màu, bố cục, bảng giá, thẻ SEO | `index.html` |
| Dự án (`projects`), hỏi đáp (`faqData`), dịch vụ (`services`), xử lý form (`guiYeuCau`) | `js/app.js` |
| Danh sách mẫu landing page (`MAU_LP`) | `js/app.js` |
| Trang mẫu landing page | `mau/<id>/index.html`, dùng chung `mau/chung.css`, `mau/chung.js` |
| Web app dùng thử (`DEMO_APP`) | danh sách ở `js/app.js`, mã nguồn `demo/<id>/app.js`, dùng chung `demo/chung.js`, `demo/chung.css` |
| Bài học, chặng, lộ trình | `js/bai-hoc.js`, dùng skill `them-bai-hoc` |
| Giao diện trang Kiến thức | `kien-thuc.html`, `css/kien-thuc.css`, xử lý ở `js/kien-thuc.js` |
| Số Zalo, nơi nhận form | `js/config.js` |
| Lưu form vào Google Sheet | `tools/google-sheet-form.gs` |
| Bộ hiển thị khuôn mẫu | `js/runtime.js` (hạn chế sửa) |

Số điện thoại hiển thị trên trang nằm trong `index.html` (nhiều chỗ, gồm cả JSON-LD), đổi số thì sửa cả ở đó và `js/config.js`.

## Khuôn mẫu
Giao diện nằm trong `<template id="tpl">`, giá trị lấy từ `renderVals()` trong `js/app.js` (trang chính) hoặc `js/kien-thuc.js` (trang Kiến thức).
- `{{ten}}` hoặc `{{x.ten}}`: chỉ là đường dẫn tới giá trị, **không viết được biểu thức**. Cần tính toán thì tính trong `renderVals()`.
- `<sc-for list="{{ds}}" as="x">`, `<sc-if value="{{dk}}">` (không có else), `onClick="{{ham}}"`.
- Đổi trạng thái bằng `this.setState({...})`, trang tự vẽ lại.
- Thuộc tính nhận `false` hoặc `null` sẽ bị bỏ (trừ `aria-*`).
- Trang Kiến thức dùng class và file CSS riêng. Trang chính: style viết inline; `<style>` ở đầu trang chỉ chứa animation và chỉnh cho điện thoại.

## Quy tắc
- `js/bai-hoc.js` có một dòng dài hơn 27.000 ký tự (`LESSONS_BASE`): tìm bằng grep, đừng đọc cả file.
- Trang Kiến thức: mỗi bài có địa chỉ `kien-thuc.html#<id>`, không đổi `id` sau khi đăng. Giá, hạn mức, phiên bản trong bài hay thay đổi: tra tài liệu chính thức rồi mới sửa, ghi rõ tháng.
- Không tự đặt giá, thời hạn hay cam kết với khách. Thiếu thông tin thì hỏi chủ trang.
- Trang công khai: không để khóa bí mật trong mã.
- Trang trong `mau/` dùng tên, giá, số điện thoại ví dụ, có `noindex` và thanh "Trang mẫu". Không thêm đánh giá khách hàng hay số liệu bịa. Mỗi mẫu có phong cách riêng, không dùng chung màu và phông.
- Thư mục `mau/` được đăng riêng lên Vercel (dự án `az-landing-mau`). Sửa mẫu xong phải đăng lại: `cd mau && vercel deploy --prod`. Thêm mẫu thì thêm vào `MAU_LP` kèm ảnh chụp 800x600.
- Ảnh trang mẫu do Codex tạo (`1.jpg`, `2.jpg`… trong từng thư mục).
- `demo/` đăng riêng lên Vercel (dự án `az-webapp-demo`): `cd demo && vercel deploy --prod`. Là bản rút gọn viết mới, chỉ dùng localStorage và dữ liệu giả. Không chép mã hay dữ liệu từ phần mềm thật (Payroll, CoffeePOS…) vào đây.
