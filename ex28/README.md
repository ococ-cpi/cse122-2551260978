# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Giới thiệu
Trang web giới thiệu hành trình du lịch **“Khám phá điểm đến”** kết hợp **Carousel** (dựng trên CSS `scroll-snap` của Bootstrap 6) và **Nav Pills / Tab Content**.

## Cấu trúc thư mục
```text
├── index.html                  # Giao diện Bootstrap 6 (Carousel Overlay & Nav Pills Tabs)
├── css/
│   └── style.css               # Giới hạn .container 900px và chiều cao ảnh slide 360px
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
├── .gitignore                  # Loại trừ tệp rác hệ điều hành / IDE
└── README.md                   # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Sao chép 3 tệp ảnh (`1-vinh-ha-long.jpg`, `2-son-doong.jpg`, `3-thac-ban-gioc.jpg`) vào thư mục `images/`.
3. Mở tệp `index.html` bằng tiện ích **Live Server** trong VS Code (cần kết nối mạng để tải Bootstrap 6 CDN và chạy script `type="module"`).

## Công nghệ sử dụng
- HTML5 (Semantic tags, `role="tablist"`, `role="tab"`, `role="tabpanel"`)
- Bootstrap `6.0.0-alpha.2` (CDN CSS & JS module)
- CSS3 (`max-width: 900px`, `height: 360px; object-fit: cover;`)


## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
