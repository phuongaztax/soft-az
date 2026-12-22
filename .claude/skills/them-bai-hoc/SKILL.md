---
name: them-bai-hoc
description: Use when thêm, soạn hoặc sửa bài học, câu trắc nghiệm, slide, video trong mục Kiến thức của trang AZ App Studio (lessonsExtra, LESSONS_BASE trong js/app.js).
---

# Thêm bài học vào mục Kiến thức

Thêm một object vào mảng `lessonsExtra` trong `js/app.js`, giữa `/* BAI_HOC_START */` và `/* BAI_HOC_END */`. Giữ nguyên hai dòng đánh dấu. `LESSONS_BASE` nằm trên một dòng rất dài: chỉ mở khi cần sửa bài 1–4.

## Mẫu

```js
const lessonsExtra = [
  {
    id: 'excel-sang-web',            // không trùng; không đổi sau khi đăng (dùng để lưu tiến độ người học)
    n: 5,                            // số bài kế tiếp
    title: 'Khi nào nên chuyển Excel thành web app',
    tag: 'Web app',
    desc: 'Dấu hiệu file Excel đã quá tải và cách chuẩn bị dữ liệu.',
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
| `video`, `poster` | `assets/video/bai-N.mp4`, `bai-N-poster.jpg` | Ẩn bước Video. Chỉ thêm video có tiếng |
| `slides` | Mảng ảnh `assets/slides/baiN/01.jpg`… | Tự dựng slide từ `recap` và `tips` |
| `pdf`, `pptx` | Đi cùng nhau: `assets/tai-lieu/Bai-N.pdf`, `.pptx` | Ẩn nút tải |
| `cover`, `readings[].img` | Ảnh trong `assets/img/` | Tự chọn ảnh có sẵn |

Bốn bài hiện có dùng 6 ý `recap`, 2–3 `tips`, 8 câu `quiz`: giữ mức tương đương.

## Nội dung

- Tiếng Việt dễ hiểu cho người không rành công nghệ, giải thích thuật ngữ ở lần đầu dùng.
- Mở từng link trong `sources` để chắc link sống và đúng nội dung.
- Đổi vị trí đáp án đúng giữa các câu.

## Hoàn tất

1. Sửa ngày trong `capNhat`.
2. Chạy `node scripts/kiem-tra.js`, sửa đến khi báo Đạt.
3. Mở trang, bấm qua đủ các bước của bài mới và làm hết trắc nghiệm.
