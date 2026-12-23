# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

## Giới thiệu
Giao diện **“Bảng kết quả học tập”** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** gồm bảng dữ liệu chuẩn quản trị (`.table-responsive`, `.table-striped`, `.table-hover`, `.align-middle`), đầu bảng tối (`<thead data-bs-theme="dark">`), huy hiệu trạng thái (`.badge.theme-success`, `.badge.theme-warning`, `.badge.badge-lg.theme-primary`) và thanh phân trang tương tác.

## Cấu trúc thư mục
```text
├── index.html          # Giao diện Bootstrap 6 (Tables, Badges, Pagination)
├── css/
│   └── style.css       # Giới hạn chiều rộng .container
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
- HTML5 (Semantic tags: `<main>`, `<table>`, `<thead>`, `<tbody>`, `<nav>`)
- Bootstrap `6.0.0-alpha.2` (CDN CSS & JS module)
- CSS3 (`max-width: 960px`)
- JavaScript ES Module (chuyển đổi trạng thái `.active` cho thanh phân trang)


## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
