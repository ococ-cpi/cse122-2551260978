# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Giới thiệu
Giao diện **“Bảng điều khiển quản trị – CSE.TLU Admin”** toàn màn hình xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp bố cục Sidebar cố định `230px`, 4 thẻ chỉ số KPI kèm thanh tiến độ `6px` và danh sách **Tiến độ theo chương** (`list-group-flush`).

## Cấu trúc thư mục
```text
├── index.html          # Giao diện Bootstrap 6 (Sidebar, Stat Cards, Progress & List Group)
├── css/
│   └── style.css       # Đặt .sidebar { width: 230px; } và .progress { --bs-progress-height: 6px; }
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Mở tệp `index.html` bằng tiện ích **Live Server** trong VS Code (cần kết nối mạng để tải Bootstrap 6 CDN và chạy script `type="module"`).

## Công nghệ sử dụng
- HTML5 (Semantic tags: `<aside>`, `<main>`, `<header>`, `<section>`, `<ul>`)
- Bootstrap `6.0.0-alpha.2` (CDN CSS & JS module)
- CSS3 (`width: 230px`, `--bs-progress-height: 6px`)


## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
