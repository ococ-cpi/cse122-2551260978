# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Giới thiệu
Trang web hiển thị **Thư viện ảnh — Hiệu ứng Hover** gồm 6 danh thắng Việt Nam xếp trên lưới 3 cột. Mỗi ô ảnh (`.o-anh`) bo góc `12px`, đổ bóng mềm, có hiệu ứng phóng to mượt mà (`transform: scale(1.12)`) khi rê chuột và lớp phủ chú thích `.lop-phu` chuyển sắc từ trong suốt sang tối ở đáy ảnh.

## Cấu trúc thư mục
```text
├── index.html                        # Giao diện HTML5 ngữ nghĩa
├── css/
│   └── style.css                     # Biến :root, lưới 3 cột, Hover Zoom & responsive
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-dong-bang-song-cuu-long.jpg
│   └── 6-phong-nha.jpg
├── .gitignore                        # Loại trừ tệp rác hệ điều hành / IDE
└── README.md                         # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Sao chép 6 tệp ảnh danh thắng của đề bài vào thư mục `images/` (đúng tên như trên).
3. Mở tệp `index.html` trực tiếp bằng trình duyệt hoặc chạy bằng tiện ích **Live Server** trong VS Code.

## Công nghệ sử dụng
- HTML5 (Semantic tags: `<main>`, `<header>`, `<section>`, `<figure>`, `<figcaption>`)
- CSS3 (CSS Variables, CSS Grid 3 cột, `overflow: hidden`, `transform: scale(1.12)`, `linear-gradient`, Media Queries)

## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
