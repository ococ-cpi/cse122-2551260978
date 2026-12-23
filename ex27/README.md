# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion (Bootstrap 6)

## Giới thiệu
Trang **“Danh lam thắng cảnh”** kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**: lưới **Card**, hộp thoại **Dialog** (`<dialog>` gốc của trình duyệt) và **Accordion** dựng trên thẻ `<details>`.

## Cấu trúc thư mục
```text
├── index.html          # Giao diện Bootstrap 6 (Card, Dialog, Accordion)
├── css/
│   └── style.css       # Đặt chiều cao .card-img-top 175px và object-fit: cover
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── .gitignore          # Loại trừ tệp rác hệ điều hành / IDE
└── README.md           # Tài liệu hướng dẫn
```

## Cách chạy
1. Clone repository về máy:
   ```bash
   git clone <url-repository-cua-ban>
   ```
2. Sao chép 3 tệp ảnh (`2-son-doong.jpg`, `5-mekong.jpg`, `6-phong-nha.jpg`) vào thư mục `images/`.
3. Mở tệp `index.html` bằng tiện ích **Live Server** trong VS Code (cần kết nối mạng để tải Bootstrap 6 CDN và chạy script `type="module"`).

## Công nghệ sử dụng
- HTML5 (Semantic tags: `<main>`, `<section>`, `<article>`, `<details>`, `<summary>`, `<dialog>`)
- Bootstrap `6.0.0-alpha.2` (CDN CSS & JS module)
- CSS3 (`height: 175px; object-fit: cover;`)


## Tác giả
- Sinh viên: Lê Thiên An
- Mã sinh viên: 2551260978
- Lớp: 67TTNT1
