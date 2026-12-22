---
name: them-bai-hoc
description: Use when thêm, soạn hoặc sửa bài học, câu trắc nghiệm, slide, lộ trình trong trang Kiến thức của AZ App Studio (lessonsExtra, LESSONS_BASE, CHANG trong js/bai-hoc.js).
---

# Thêm bài học vào trang Kiến thức

Thêm một object vào mảng `lessonsExtra` trong `js/bai-hoc.js`, giữa `/* BAI_HOC_START */` và `/* BAI_HOC_END */`. Giữ nguyên hai dòng đánh dấu. `LESSONS_BASE` nằm trên một dòng rất dài: chỉ mở khi cần sửa bài 1–4.

Sau đó, cũng trong file này: đặt `id` vào một chặng của `CHANG`, thêm tên ngắn và tóm tắt vào `TEN_NGAN`, thêm vào `LO_TRINH` nếu bài hợp lộ trình nào. Bài thiếu trong `CHANG` sẽ không hiện ra.

## Mẫu

```js
const lessonsExtra = [
  // …các bài đang có, giữ nguyên…
  {
    id: 'excel-sang-web',            // không trùng; không đổi sau khi đăng (dùng để lưu tiến độ người học)
    n: 13,                           // số bài kế tiếp
    title: 'Khi nào nên chuyển Excel thành web app',
    tag: 'Web app',
    desc: 'Dấu hiệu file Excel đã quá tải và cách chuẩn bị dữ liệu.',
    soDo: [{ t: 'File Excel', d: 'Mỗi người giữ một bản' }, { t: 'Web app', d: 'Mọi người dùng chung' }],   // 3–4 chặng nối nhau
    phan: [                          // nội dung chính, 4–6 phần
      { h: 'Tiêu đề phần', p: ['Đoạn văn, `mã` và **in đậm**.'] },
      { h: 'Các bước', ds: ['Bước một.', 'Bước hai.'], ma: 'đoạn mã (tùy chọn)', p2: ['Đoạn sau cùng (tùy chọn).'] }
    ],
    thu: [{ ten: 'Tên nút', lenh: 'lệnh để chép', kq: 'kết quả minh họa, chạy thử thật nếu được' }],
    recap: ['Nhiều người cùng sửa một file dễ làm sai lệch số liệu.'],
    tips: [{ title: 'Chuẩn hóa tên cột', body: 'Mỗi cột chỉ chứa một loại dữ liệu.', code: '' }],
    quiz: [{
      q: 'Dấu hiệu nào cho thấy nên chuyển sang web app?',
      o: ['File có màu', 'Nhiều người cần nhập cùng lúc', 'File có 1 sheet', 'Dùng phông chữ lạ'],
      a: 1,                          // vị trí đáp án đúng, TÍNH TỪ 0
      why: 'Web app cho nhiều người nhập cùng lúc vào một nguồn dữ liệu.'
    }],
    sources: [{ t: 'MDN: Learn web development', d: 'Tài liệu nền tảng về web.', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development' }],
    readings: [{ tag: 'Web app', title: 'Tên bài đọc', sum: 'Tóm tắt một câu.', body: ['Đoạn 1.', 'Đoạn 2.'] }]
  }
];
```

## Trường tùy chọn

| Trường | Khi có | Khi bỏ trống |
|---|---|---|
| `slides` | Mảng ảnh `assets/slides/baiN/01.jpg`… | Ẩn phần Slide; khi đó bắt buộc có `phan` |
| `soDo`, `thu` | Sơ đồ đầu bài; lệnh hay dùng | Ẩn phần đó |
| `pdf`, `pptx` | Đi cùng nhau: `assets/tai-lieu/Bai-N.pdf`, `.pptx` | Ẩn nút tải |

Các bài hiện có dùng 6 ý `recap`, 2–3 `tips`, 8 câu `quiz`: giữ mức tương đương.

## Nội dung

- Tiếng Việt dễ hiểu cho người không rành công nghệ, giải thích thuật ngữ ở lần đầu dùng.
- Mở từng link trong `sources` để chắc link sống và đúng nội dung.
- Giá, hạn mức gói miễn phí, số phiên bản: lấy từ tài liệu chính thức và ghi rõ tháng.
- Đổi vị trí đáp án đúng giữa các câu.

## Hoàn tất

1. Sửa ngày trong `capNhat`.
2. Chạy `node scripts/kiem-tra.js`, sửa đến khi báo Đạt.
3. Mở trang, `kien-thuc.html#<id>`, xem ở cỡ máy tính và điện thoại, bấm thử các lệnh và làm hết trắc nghiệm.
4. Sửa số bài và tên bài trong `<meta name="description">`, `og:description` và `<noscript>` của `kien-thuc.html`.
