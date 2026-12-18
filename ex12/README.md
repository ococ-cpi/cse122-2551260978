# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Giới thiệu
Trang web mô phỏng một **tờ lịch bloc truyền thống** kết hợp biểu mẫu tra cứu ngày bất kỳ. Ứng dụng tự động tính **thứ trong tuần** bằng `Intl.DateTimeFormat('vi-VN')`, hiển thị **lời chào theo buổi** dựa trên giờ thực tế của máy tính (`new Date().getHours()`), và cập nhật trực tiếp mà không tải lại trang (`event.preventDefault()`).

## Cấu trúc thư mục
```text
ex12/
├── index.html          # Giao diện HTML5 ngữ nghĩa
├── css/
│   └── style.css       # Định dạng giao diện, biến :root, responsive & dark mode
├── js/
│   └── script.js       # Xử lý logic ngày tháng và sự kiện form
├── images/
│   └── nen.gif         # Ảnh nền lặp của trang
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Tải hoặc clone repository về máy.
2. Đảm bảo tệp ảnh nền `images/nen.gif` có mặt trong thư mục `images/`.
3. Mở tệp `index.html` trực tiếp bằng trình duyệt hoặc chạy qua tiện ích **Live Server** trong VS Code.
4. Nhập Ngày, Tháng, Năm vào biểu mẫu và nhấn **In lịch** để xem kết quả.

## Công nghệ sử dụng
- HTML5 (Semantic tags, Form validation)
- CSS3 (CSS Variables, Flexbox, Media Queries, Dark Mode)
- JavaScript (ES6+, `Date`, `Intl.DateTimeFormat`, DOM Events)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
