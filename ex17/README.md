# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Giới thiệu
Biểu mẫu **Đăng ký tài khoản** kiểm tra dữ liệu đầu vào phía trình duyệt (Client-side Validation) theo thời gian thực (`input` event) và khi bấm nút **Đăng ký**, phản hồi trực quan bằng viền xanh (`#16a34a`) khi hợp lệ và viền đỏ (`#dc2626`) / nền hồng nhạt (`#fef2f2`) kèm lý do lỗi cụ thể khi không hợp lệ.

## Cấu trúc thư mục
```text
ex17/
├── index.html          # Giao diện biểu mẫu HTML5 ngữ nghĩa
├── css/
│   └── style.css       # Biến :root, khung .the-dk, trạng thái .ok/.loi và responsive
├── js/
│   └── script.js       # Logic kiểm tra Họ tên, Email (regex), Mật khẩu & Xác nhận
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Mở tệp `ex17/index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích **Live Server** trong VS Code.
3. Nhập thử dữ liệu vào từng ô để kiểm tra thông báo **✓ Hợp lệ** / **✗ [Lý do lỗi]** và nhấn **Đăng ký**.

## Công nghệ sử dụng
- HTML5 (Semantic tags: `<main>`, `<form>`, `<header>`, `<label>`, `aria-live`)
- CSS3 (CSS Variables, Flexbox, Media Queries)
- JavaScript (ES6+, Regular Expression, DOM events: `input`, `submit`)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
