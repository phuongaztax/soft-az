# AZ App Studio – Website giới thiệu dịch vụ làm web app

Trang web tĩnh (HTML + CSS + JavaScript thuần), không cần cài đặt thư viện hay build.

## Mở trong VS Code
1. Giải nén thư mục `az-app-studio`, rồi trong VS Code chọn **File → Open Folder…** và chọn thư mục này.
2. Cài tiện ích **Live Server** (của Ritwick Dey) nếu chưa có.
3. Bấm chuột phải vào `index.html` → **Open with Live Server**. Trang mở trên trình duyệt và tự tải lại khi bạn sửa file.

> Nên mở bằng Live Server thay vì bấm đúp vào file, để trang và tải file hoạt động đúng.

## Cấu trúc thư mục
```
index.html          Khuôn mẫu trang: chữ, màu, bố cục (nằm trong <template id="tpl">)
js/app.js           Dữ liệu và xử lý trang chính: dự án, dịch vụ, hỏi đáp
kien-thuc.html      Trang Kiến thức (giao diện ở css/kien-thuc.css, xử lý ở js/kien-thuc.js)
js/bai-hoc.js       Nội dung các bài học, trắc nghiệm, bốn chặng và lộ trình
js/config.js        Số Zalo, nơi nhận form
js/runtime.js       Bộ hiển thị nhỏ (không cần sửa)
assets/img/         Ảnh minh họa
assets/slides/      Ảnh từng trang slide của 4 bài học
assets/tai-lieu/    File PDF và PowerPoint cho người học tải về
```

## Sửa nội dung thường gặp
- **Chữ, tiêu đề, số điện thoại, bảng giá:** tìm trong `index.html` (Ctrl+F), ví dụ tìm `Liên hệ` (giá) hoặc `0941 228 567`.
- **Danh sách dự án:** `js/app.js`, mảng `projects`. Dự án có link thêm `live: true, url: '...'`.
- **Câu hỏi thường gặp:** `js/app.js`, mảng `faqData`.
- **Bài học trong mục Kiến thức:** `js/bai-hoc.js`, mảng `LESSONS_BASE` (4 bài có slide ảnh).
  Thêm bài mới vào mảng `lessonsExtra` (giữa `/* BAI_HOC_START */` và `/* BAI_HOC_END */`) và đặt vào một chặng trong `CHANG`.

## Cú pháp khuôn mẫu trong index.html
- `{{ten}}` chèn giá trị từ `renderVals()` trong `js/app.js`.
- `<sc-for list="{{danhSach}}" as="x">…</sc-for>` lặp danh sách.
- `<sc-if value="{{dieuKien}}">…</sc-if>` chỉ hiện khi điều kiện đúng.
- `onClick="{{hamXuLy}}"` gắn sự kiện bấm.

## Đưa lên mạng
Trang chạy trên VPS, trong container nginx `softaz-web` (`/opt/softaz`), Caddy lo HTTPS.
- Đăng bản mới: `sh deploy/dang.sh` (cần file `deploy/may-chu.local`, mẫu ghi ở đầu script).
- Quay lại bản trước, chạy trên VPS: `cd /opt/softaz/www && mv site site.loi && mv site.cu site`.
- Cấu hình máy chủ: `deploy/docker-compose.yml`, `deploy/nginx.conf`.

## Lưu ý
- Form "Gửi yêu cầu tư vấn" chép sẵn nội dung và mở Zalo để khách dán gửi. Muốn tự lưu vào Google Sheet: làm theo `tools/google-sheet-form.gs` rồi điền `formEndpoint` trong `js/config.js`.
- Trước khi đăng, chạy `node scripts/kiem-tra.js` để kiểm tra lỗi (cần Node.js).
- Tên miền `https://soft-az.online/` được ghi trong `index.html`, `robots.txt`, `sitemap.xml`; đổi tên miền thì sửa cả ba.
- Tiến độ học (bài đã xong, điểm) được lưu trên trình duyệt của từng người học (localStorage).
- Phông chữ Be Vietnam Pro và JetBrains Mono tải từ Google Fonts nên cần Internet.
