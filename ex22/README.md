# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Giới thiệu
Trang web minh họa kỹ thuật **Dark / Light Theme** hiện đại: khai báo bảng màu trong `:root` (chế độ Sáng) và ghi đè trong `body.toi` (chế độ Tối), kết hợp nút gạt `.cong-gat` (64px × 32px) bằng JavaScript và hiệu ứng chuyển màu mượt `transition`.

## Cấu trúc thư mục
```text
├── index.html          # Giao diện HTML5 ngữ nghĩa
├── css/
│   └── style.css       # Biến :root, ghi đè body.toi, nút gạt & transition
├── js/
│   └── script.js       # Xử lý bật/tắt class .toi và cập nhật trạng thái
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Mở tệp `index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích **Live Server** trong VS Code.
3. Nhấn nút gạt góc trên bên phải để chuyển đổi qua lại giữa chế độ **TỐI** và **SÁNG**.

## Công nghệ sử dụng
- HTML5 (Semantic tags: `<main>`, `<header>`, `<section>`, `<article>`, `<footer>`)
- CSS3 (CSS Variables, Flexbox, `transition`, Media Queries)
- JavaScript (ES6+, `classList.toggle`)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
