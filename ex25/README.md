# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)

## Giới thiệu
Trang chủ giới thiệu các điểm đến du lịch của **CSE.TLU Travel**, xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** với thanh điều hướng co giãn dạng Drawer (`lg:navbar-expand`), khối Hero bằng tiện ích, lưới 12 cột (`row g-7` + `md:col-4`) và 3 thẻ Card đồng chiều cao.

## Cấu trúc thư mục
```text
├── index.html                  # Giao diện Bootstrap 6 (Navbar Drawer, Hero, Grid 12 cột)
├── css/
│   └── style.css               # Định dạng chiều cao và object-fit cho .card-img-top
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
├── .gitignore                  # Loại trừ tệp rác hệ điều hành / IDE
└── README.md                   # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Sao chép 3 tệp ảnh (`1-vinh-ha-long.jpg`, `3-thac-ban-gioc.jpg`, `4-fansipan.jpg`) vào thư mục `images/`.
3. Mở tệp `index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích **Live Server** trong VS Code (cần kết nối mạng để tải Bootstrap 6 CDN và chạy script `type="module"`).

## Công nghệ sử dụng
- HTML5 (Semantic tags: `<nav>`, `<dialog>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- Bootstrap `6.0.0-alpha.2` (CDN CSS & JS module)
- CSS3 (`height: 180px; object-fit: cover;`)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
