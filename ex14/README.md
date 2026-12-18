# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Giới thiệu
Trang web giới thiệu **6 kỳ quan thiên nhiên Việt Nam** dạng lưới thẻ 3 cột × 2 hàng, kết xuất tự động từ mảng dữ liệu đối tượng JavaScript. Thiết kế gồm dải tiêu đề nền xanh lá `#2E7D32` chữ vàng `#FFEB3B`, đoạn dẫn nhập in nghiêng màu `#1b5e20` và 6 thẻ có ảnh cao `150px` (`object-fit: cover`) kèm viền dưới `#2E7D32`.

## Cấu trúc thư mục
```text
ex14/
├── index.html          # Giao diện HTML5 ngữ nghĩa
├── css/
│   └── style.css       # Biến :root, lưới CSS Grid 3 cột và responsive
├── js/
│   └── script.js       # Mảng dữ liệu 6 kỳ quan và kết xuất DOM
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Đảm bảo 6 tệp ảnh đúng tên nằm trong thư mục `ex14/images/`.
3. Mở tệp `ex14/index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích **Live Server** trong VS Code.

## Công nghệ sử dụng
- HTML5 (Semantic tags: `<header>`, `<main>`, `<section>`, `<article>`)
- CSS3 (CSS Variables, CSS Grid, Media Queries)
- JavaScript (ES6+, Array `forEach`, DOM manipulation với `DocumentFragment`)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
