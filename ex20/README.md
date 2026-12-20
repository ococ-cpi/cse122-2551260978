# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Giới thiệu
Trang web nâng cấp bài tập hiệu ứng ảnh từ IE Filter cũ sang chuẩn **CSS3 Filter, Transform & SVG Filter** hiện đại. Gồm khung trưng bày ảnh nền tối `#1c2226`, dòng chữ nghệ thuật ánh kim chuyển sắc **“Special For You”** và thanh điều khiển **13 nút hiệu ứng** (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`).

## Cấu trúc thư mục
```text
ex20/
├── index.html          # Giao diện HTML5 ngữ nghĩa và SVG Filter (#song)
├── css/
│   └── style.css       # Biến :root, khung tối #1c2226, chữ ánh kim & 13 lớp hiệu ứng
├── js/
│   └── script.js       # Xử lý chuyển đổi hiệu ứng và trạng thái nút active
├── images/
│   └── hoahong.gif     # Ảnh hoa hồng gốc của đề bài
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Sao chép tệp ảnh `hoahong.gif` của đề bài vào thư mục `ex20/images/`.
3. Mở tệp `ex20/index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích **Live Server** trong VS Code.

## Công nghệ sử dụng
- HTML5 (Semantic tags: `<main>`, `<section>`, `<nav>`, SVG `<filter id="song">`)
- CSS3 (CSS Variables, `filter`, `transform`, `mask-image`, `background-clip: text`, `transition`, Media Queries)
- JavaScript (ES6+, Event Delegation)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
