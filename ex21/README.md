# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Giới thiệu
Trang web xây dựng bố cục **cổng thông tin 4 vùng** (`banner`, `menu`, `main`, `qc`) bằng **`grid-template-areas`** thay thế hoàn toàn thẻ `<frameset>` lỗi thời, kèm quy tắc `@media` tự động gộp về 1 cột trên thiết bị di động.

## Cấu trúc thư mục
```text
ex21/
├── index.html          # Giao diện HTML5 ngữ nghĩa 4 vùng
├── css/
│   └── style.css       # Biến :root, grid-template-areas và responsive
├── images/
│   ├── LogoTT.gif      # Logo trên thanh banner
│   ├── Nen_banner.jpg  # Ảnh nền banner
│   ├── Qcao01.gif      # Ảnh quảng cáo 1
│   └── Qcao02.gif      # Ảnh quảng cáo 2
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Sao chép 4 tệp ảnh (`LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif`) của đề bài vào thư mục `ex21/images/`.
3. Mở tệp `ex21/index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích **Live Server** trong VS Code.

## Công nghệ sử dụng
- HTML5 (Semantic tags: `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`)
- CSS3 (CSS Variables, `grid-template-areas`, Linear Gradient, Media Queries)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
