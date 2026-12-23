# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap 6

## Giới thiệu
Biểu mẫu **“Đăng ký Câu lạc bộ Lập trình Web”** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** với Card có header màu xanh lá, lưới biểu mẫu `form.row.g-5` + `md:col-6`, bố cục trường `.form-field`, `<select class="form-control">`, radio `.radio`, checkbox `.check` và thông báo `.alert.theme-success` bằng JavaScript.

## Cấu trúc thư mục
```text
├── index.html          # Giao diện Bootstrap 6 (Card, Grid, Form Controls)
├── css/
│   └── style.css       # Giới hạn chiều rộng .club-card { max-width: 720px; }
├── js/
│   └── script.js       # Kiểm tra hợp lệ (checkValidity) và hiển thị #ketQua
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Mở tệp `index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích **Live Server** trong VS Code (cần kết nối mạng để tải Bootstrap 6 CDN).

## Công nghệ sử dụng
- HTML5 (Semantic tags, `required`, `data-bs-validate`, `role="alert"`)
- Bootstrap `6.0.0-alpha.2` (CDN CSS & JS module)
- CSS3 (`.club-card { max-width: 720px; }`)
- JavaScript (`e.preventDefault()`, `checkValidity()`, `classList`)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
