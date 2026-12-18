# Bài 13: Đồng hồ số điện tử thời gian thực

## Giới thiệu
Trang web hiển thị **đồng hồ số điện tử thời gian thực** theo định dạng `hh:mm:ss` bằng bộ ảnh LED 7 thanh (`00.gif` → `09.gif`) và dấu hai chấm nhấp nháy (`haicham.gif`), kèm **lời chào tự động** theo giờ hệ thống (`Chào buổi sáng`, `Chào buổi chiều`, `Chào buổi tối`).

## Cấu trúc thư mục
```text
ex13/
├── index.html          # Giao diện HTML5 ngữ nghĩa
├── css/
│   └── style.css       # Định dạng khung nền đen, biến :root, responsive & dark mode
├── js/
│   └── script.js       # Tách chữ số (Math.floor / %), cập nhật mỗi giây bằng setInterval
├── images/
│   ├── 00.gif ... 09.gif  # Bộ ảnh chữ số LED 7 thanh
│   └── haicham.gif        # Ảnh dấu hai chấm nhấp nháy
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Tải hoặc clone repository về máy.
2. Sao chép đủ các tệp ảnh `00.gif` đến `09.gif` và `haicham.gif` vào thư mục `ex13/images/`.
3. Mở tệp `index.html` trực tiếp bằng trình duyệt hoặc chạy qua tiện ích **Live Server** trong VS Code.

## Công nghệ sử dụng
- HTML5 (Semantic tags, `width`/`height` cho thẻ `<img>`)
- CSS3 (CSS Variables, Flexbox, Media Queries, Dark Mode)
- JavaScript (ES6+, `Date`, `Math.floor`, `%`, `setInterval`)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
