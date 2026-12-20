# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Giới thiệu
Trang web hiển thị **Bảng giá khoá học** gồm 3 gói dịch vụ (**Starter**, **Pro**, **Team**) xếp trên lưới 3 cột bằng CSS Grid thuần (không sử dụng Bootstrap). Gói **Pro** ở giữa (`.plan.hot`) được làm nổi bật bằng viền màu chàm `2px solid #4f46e5`, nhấc cao bằng `transform: translateY(-10px)` và đổ bóng `rgba(79, 70, 229, 0.22)`.

## Cấu trúc thư mục
```text
├── index.html          # Giao diện HTML5 ngữ nghĩa
├── css/
│   └── style.css       # Biến :root, lưới 3 cột, Flexbox dọc & responsive
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Mở tệp `index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích **Live Server** trong VS Code.

## Công nghệ sử dụng
- HTML5 (Semantic tags: `<main>`, `<header>`, `<section>`, `<article>`, `<ul>`)
- CSS3 thuần (CSS Variables, CSS Grid `repeat(3, 1fr)`, Flexbox dọc `flex: 1`, `transform`, Media Queries)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
