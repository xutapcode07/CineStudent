# 🎬 CineStudent – Hệ thống quản lý mua vé xem phim cho sinh viên

> Bài tập lớn học phần **Lập trình hướng đối tượng** (CSE703029-2-1-26, lớp N04) – Đại học Phenikaa – **Nhóm 6**.

CineStudent là ứng dụng đặt vé xem phim xây dựng bằng **Java OOP thuần**, tích hợp **HTTP Server có sẵn trong JDK**, lưu trữ bằng **File I/O** kết hợp **MySQL (JDBC)**. Một giao diện Web duy nhất phục vụ ba vai trò: khách hàng, nhân viên quầy (POS) và quản trị viên.

![Java](https://img.shields.io/badge/Java-17%2B-orange)
![MySQL](https://img.shields.io/badge/MySQL-8.0%2B-blue)
![Status](https://img.shields.io/badge/Course%20Project-OOP-green)

---

## 📑 Mục lục

1. [Tính năng](#-tính-năng)
2. [Công nghệ sử dụng](#-công-nghệ-sử-dụng)
3. [Kiến trúc & cấu trúc thư mục](#-kiến-trúc--cấu-trúc-thư-mục)
4. [Áp dụng 4 tính chất OOP](#-áp-dụng-4-tính-chất-oop)
5. [Quy tắc nghiệp vụ](#-quy-tắc-nghiệp-vụ)
6. [Cài đặt & chạy](#-cài-đặt--chạy)
7. [Tài khoản thử nghiệm](#-tài-khoản-thử-nghiệm)
8. [Danh sách REST API](#-danh-sách-rest-api)
9. [Cơ sở dữ liệu](#-cơ-sở-dữ-liệu)
10. [Hạn chế & hướng phát triển](#-hạn-chế--hướng-phát-triển)
11. [Thành viên nhóm](#-thành-viên-nhóm)

---

## ✨ Tính năng

### 👤 Khách hàng / Sinh viên / VIP
- Đăng ký, đăng nhập; nâng cấp hạng **Sinh viên** (nhập tên trường + MSSV) hoặc **VIP**.
- Xem phim đang chiếu, tìm kiếm phim theo tên.
- Đặt vé 3 bước: chọn suất chiếu → chọn ghế trên sơ đồ **48 ghế** → thanh toán.
- Xác thực độ tuổi với phim **T18** (ngày sinh đủ 18 tuổi + CCCD 12 số).
- Thanh toán không tiền mặt bằng mã QR (**VietQR** hoặc **Ví MoMo**).
- **Thẻ vé điện tử (E-Ticket Pass)** kèm mã QR để check-in tại rạp, xem lại trong mục *Vé của tôi*.

### 🧾 Nhân viên quầy (STAFF – POS)
- Xác nhận thanh toán vé.
- Check-in vé tại cửa rạp (chỉ vé đã thanh toán mới được check-in).

### 🛠️ Quản trị viên (ADMIN)
- Thêm / sửa / bật-tắt trạng thái / xóa phim.
- Thêm / xóa suất chiếu.
- Xóa vé, khôi phục dữ liệu mẫu, xem doanh thu.

### 💺 Sơ đồ ghế & giá vé

Mỗi suất chiếu có 48 ghế độc lập (7 hàng A–G):

| Loại ghế | Vị trí | Số lượng | Giá gốc |
|---|---|---|---|
| Thường (`NORMAL`) | Hàng A, B và hai bên hàng C–E | 28 | 80.000đ |
| VIP (`VIP`) | Trung tâm hàng C–E (cột 3–6) | 12 | 120.000đ |
| Đôi (`COUPLE`) | Hàng F, G (mỗi ghế đôi gồm 2 chỗ) | 8 | 250.000đ |

**Ưu đãi:** Sinh viên giảm **25%**, thành viên VIP giảm **35%**.

---

## 🧰 Công nghệ sử dụng

| Thành phần | Công nghệ |
|---|---|
| Ngôn ngữ | Java (OOP) |
| Máy chủ | `com.sun.net.httpserver.HttpServer` (JDK, không dùng framework) |
| Lưu trữ | File I/O (`data/*.dat`, `tickets_backup.csv`) + MySQL 8.0+ qua JDBC |
| Driver | `mysql-connector-j` |
| Giao diện | HTML, CSS, JavaScript thuần |
| IDE khuyến nghị | IntelliJ IDEA |

---

## 🏗️ Kiến trúc & cấu trúc thư mục

Kiến trúc phân tầng: **Giao diện Web → Main (HTTP/API) → Service → Policy/Payment → Repository → Model**.

```
CineStudent/
├── data/                    # Dữ liệu lưu bền vững (movies, showtimes, tickets, customers, backup CSV)
├── database/
│   └── st_cinema_schema.sql # Tạo CSDL cinestudent_db (8 bảng) + dữ liệu mẫu
├── src/
│   ├── main/Main.java               # Khởi chạy HttpServer, định nghĩa REST API
│   ├── model/                       # User, Customer, Staff, Movie, Showtime, Seat, Booking, Ticket, Payment, ...
│   ├── service/BookingService.java  # Nghiệp vụ đặt vé, POS, quản trị
│   ├── policy/                      # TicketPricePolicy + chính sách giá theo hạng khách
│   ├── payment/                     # PaymentMethod + VietQR / MoMo
│   ├── repository/                  # CinemaRepository (File I/O + JDBC), DatabaseConfig
│   ├── utils/                       # Validator, IdGenerator
│   └── exception/BookingException.java
└── web/                     # index.html, css/style.css, js/app.js, uploads/ (poster)
```

---

## 🧩 Áp dụng 4 tính chất OOP

| Tính chất | Minh họa trong dự án |
|---|---|
| **Đóng gói (Encapsulation)** | Thuộc tính `private` kèm getter/setter trong các lớp `model` |
| **Kế thừa (Inheritance)** | `User` (abstract) → `Customer`, `Staff` |
| **Đa hình (Polymorphism)** | `TicketPricePolicy` (Normal / Student / Vip) và `PaymentMethod` (BankTransfer / EWallet) theo **Strategy Pattern** |
| **Trừu tượng (Abstraction)** | Lớp trừu tượng `User`, interface `TicketPricePolicy`, `PaymentMethod` |

Ngoài ra dự án dùng **Collections**, **Enum** (`SeatType`, `CustomerType`, `UserRole`, `PaymentStatus`), **Exception tùy chỉnh** (`BookingException`) và **File I/O**.

---

## 📏 Quy tắc nghiệp vụ

1. Không đặt vé cho phim đã ngừng chiếu.
2. Không đặt ghế đã có người đặt.
3. Không chọn ghế không tồn tại.
4. Không đặt vé cho suất chiếu không tồn tại.
5. Giá vé phải lớn hơn 0.
6. Ghế VIP và ghế đôi có phụ phí so với ghế thường.
7. Sinh viên / VIP được giảm giá theo chính sách.
8. Không thanh toán hoặc check-in vé không tồn tại.

Nếu thanh toán thất bại, hệ thống ném `BookingException` **trước khi** khóa ghế, nên ghế vẫn trống và không sinh vé rác.

---

## 🚀 Cài đặt & chạy

### Yêu cầu
- JDK 17 trở lên
- IntelliJ IDEA (khuyến nghị)
- MySQL 8.0+ *(tùy chọn – nếu không bật MySQL, dữ liệu vẫn lưu bằng File I/O)*

### Các bước

1. Clone repository:
   ```bash
   git clone https://github.com/xutapcode07/CineStudent.git
   ```
2. Mở thư mục dự án bằng **IntelliJ IDEA** (thư mục chứa trực tiếp `src/` và `web/`).
3. Chuột phải `src` → **Mark Directory as → Sources Root**.
4. *(Nếu dùng MySQL)* thêm thư viện `mysql-connector-j` vào project và chạy script `database/st_cinema_schema.sql` để tạo CSDL `cinestudent_db`.
5. Cấu hình kết nối trong `src/repository/DatabaseConfig.java` (URL, user, password) cho khớp máy của bạn.
6. Chạy `src/main/Main.java` → **Run 'Main.main()'**.
7. Mở trình duyệt: **http://localhost:8080**

> ⚠️ **Lưu ý bảo mật:** không commit mật khẩu CSDL thật lên GitHub. Hãy đổi thông tin mặc định trong `DatabaseConfig.java` trước khi triển khai.

---

## 🔑 Tài khoản thử nghiệm

| Vai trò | Tên đăng nhập | Mật khẩu |
|---|---|---|
| Quản trị viên | `admin` | `123456` |
| Nhân viên quầy | `staff01` | `123456` |
| Khách hàng Sinh viên | `sv01` | `123456` |
| Khách hàng VIP | `vip01` | `123456` |

*(Chỉ dùng cho môi trường học tập / kiểm thử.)*

---

## 🌐 Danh sách REST API

| Nhóm | Endpoint | Chức năng |
|---|---|---|
| Chung | `GET /api/state` | Lấy danh sách phim, suất chiếu, ghế |
| Xác thực | `POST /api/auth/register` | Đăng ký |
| | `POST /api/auth/login` | Đăng nhập |
| Khách hàng | `POST /api/customer/upgrade` | Nâng cấp hạng Sinh viên / VIP |
| | `POST /api/book` | Đặt vé và thanh toán |
| Nhân viên | `POST /api/pos/pay` | Xác nhận thanh toán |
| | `POST /api/pos/checkin` | Check-in vé |
| Admin | `POST /api/admin/movies/add` \| `update` \| `toggle` \| `delete` | Quản lý phim |
| | `POST /api/admin/showtimes/add` \| `delete` | Quản lý suất chiếu |
| | `POST /api/admin/tickets/delete` | Xóa vé |
| | `POST /api/admin/reset` | Khôi phục dữ liệu mẫu |

---

## 🗄️ Cơ sở dữ liệu

CSDL `cinestudent_db` gồm 8 bảng: `users`, `movies`, `cinema_rooms`, `showtimes`, `seats`, `bookings`, `tickets`, `payments`. Script tạo bảng và dữ liệu mẫu nằm tại [`database/st_cinema_schema.sql`](database/st_cinema_schema.sql).

---

## 🔭 Hạn chế & hướng phát triển

- [ ] Băm mật khẩu (BCrypt / PBKDF2) và dùng token/session cho các API `/api/admin/*`.
- [ ] Chống đặt trùng ghế khi nhiều người thao tác đồng thời (đồng bộ hóa theo suất chiếu).
- [ ] Tích hợp webhook ngân hàng / MoMo để đối soát thanh toán tự động.
- [ ] Bổ sung JUnit 5 cho `BookingService` và `Validator`.

---

## 👥 Thành viên nhóm

| STT | Họ và tên | Vai trò |
|---|---|---|
| 1 | Vũ Lê Kiên | Trưởng nhóm – Front-end, UML, báo cáo |
| 2 | Đỗ Quang Bách | Phát triển Java cốt lõi, dựng kiến trúc |
| 3 | Vũ Đức Trung | CSDL & SQL, kiểm thử, slide |

**Giảng viên hướng dẫn:** Trần Thị Tú Uyên, Hà Thị Kim Dung – Đại học Phenikaa.

---

<p align="center">Made with ☕ by Nhóm 6 – Phenikaa University</p>
