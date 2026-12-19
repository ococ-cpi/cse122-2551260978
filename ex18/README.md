# Bài 18: Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## Giới thiệu
Trang web trình bày bài viết ẩm thực **“Bông điên điển – Món ngon mùa nước nổi”** với bố cục 2 cột tỉ lệ `2fr 1fr`, hiệu ứng chữ cái đầu rơi (`drop cap`) chỉ áp dụng cho đoạn văn đầu tiên (`p:first-of-type::first-letter`), kèm hộp `<aside>` **“Hương vị miền Nam”** chia danh sách 7 đặc sản thành 2 cột bằng CSS `columns: 2`.

## Cấu trúc thư mục
```text
ex18/
├── index.html          # Giao diện HTML5 ngữ nghĩa
├── css/
│   └── style.css       # Biến :root, CSS Grid 2fr 1fr, drop cap & columns: 2
├── images/
│   └── Diendien.jpg    # Ảnh minh họa bông điên điển
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Sao chép tệp ảnh `Diendien.jpg` của đề bài vào thư mục `ex18/images/`.
3. Mở tệp `ex18/index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích **Live Server** trong VS Code.

## Công nghệ sử dụng
- HTML5 (Semantic tags: `<main>`, `<header>`, `<figure>`, `<aside>`, `<ul>`)
- CSS3 (CSS Variables, CSS Grid `2fr 1fr`, `::first-letter`, `columns: 2`, Media Queries)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
