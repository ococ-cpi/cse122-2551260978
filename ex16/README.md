# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Giới thiệu
Ứng dụng **Danh sách việc cần làm (To-do List)** cho phép người dùng thêm công việc mới (bằng nút **Thêm** hoặc phím **Enter**), bấm vào dòng công việc/ô vuông để bật/tắt trạng thái hoàn thành (`done`), xoá từng công việc và tự động cập nhật bộ đếm **“Còn X việc chưa hoàn thành”**.

## Cấu trúc thư mục
```text
ex16/
├── index.html          # Giao diện HTML5 ngữ nghĩa
├── css/
│   └── style.css       # Biến :root, giao diện tím #6d28d9 và responsive
├── js/
│   └── script.js       # Quản lý mảng trạng thái công việc và thao tác DOM
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Mở tệp `ex16/index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích **Live Server** trong VS Code.
3. Nhập tên công việc vào ô nhập, nhấn **Thêm** (hoặc **Enter**), bấm vào dòng việc để đánh dấu hoàn thành và nhấn **Xoá** để loại bỏ công việc.

## Công nghệ sử dụng
- HTML5 (Semantic tags: `<main>`, `<article>`, `<header>`, `<form>`, `<ul>`, `<footer>`)
- CSS3 (CSS Variables, Flexbox, Media Queries)
- JavaScript (ES6+, Array state management, Event Delegation, `DocumentFragment`)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
