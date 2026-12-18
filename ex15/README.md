# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Giới thiệu
Trang web mô phỏng một **máy tính bỏ túi (Calculator)** hoạt động thực tế với bàn phím lưới 4 cột (`grid-template-columns: repeat(4, 1fr)`), nút `0` chiếm 2 cột (`grid-column: span 2`), hỗ trợ các phép tính `+`, `−`, `×`, `÷`, `%`, dấu ngoặc `()` và xử lý biểu thức an toàn (không dùng `eval` trực tiếp trên chuỗi thô).

## Cấu trúc thư mục
```text
ex15/
├── index.html          # Giao diện HTML5 ngữ nghĩa
├── css/
│   └── style.css       # Biến :root, vỏ máy tính, màn hình LED xanh và bàn phím lưới
├── js/
│   └── script.js       # Lắng nghe sự kiện bấm phím và tính giá trị biểu thức an toàn
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Mở tệp `ex15/index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích **Live Server** trong VS Code.
3. Nhấn các nút số, phép tính và nhấn **`=`** để xem kết quả; nhấn **`C`** để xóa sạch màn hình.

## Công nghệ sử dụng
- HTML5 (Semantic tags: `<main>`, `<section>`, `<button>`)
- CSS3 (CSS Variables, CSS Grid, Flexbox, Media Queries)
- JavaScript (ES6+, Event Delegation, Regex sanitization)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
