# HỆ THỐNG QUẢN LÝ RẠP CHIẾU PHIM SINH VIÊN - CINESTUDENT (JAVA OOP + SQL)

## 1. Tính năng nổi bật
- **Kiến trúc Java OOP thuần chuẩn đề tài Nhóm 06**:
  - Đầy đủ 4 tính chất OOP: **Encapsulation**, **Inheritance** (`User` -> `Customer`, `Staff`), **Polymorphism** (`TicketPricePolicy`, `PaymentMethod`), **Abstraction** (`User`, Interfaces).
  - Bổ sung đầy đủ các thực thể: `CinemaRoom`, `Booking`, `Payment`, `Seat`, `Showtime`, `Movie`, `Ticket`, `Validator`.
- **Lưu trữ bền vững (File I/O Persistence + MySQL JDBC)**:
  - Toàn bộ thao tác thêm/xóa/cập nhật **Phim**, **Suất chiếu**, **Vé đã đặt** và **Trạng thái ghế** của Quản trị viên & Nhân viên đều được lưu tự động xuống thư mục `data/` (`movies.dat`, `showtimes.dat`, `tickets.dat`, `customers.dat`, `tickets_backup.csv`) và đồng bộ MySQL nếu bật. Khi tắt và chạy lại `localhost`, mọi thay đổi vẫn được giữ nguyên.
- **Thẻ Xuất Trình Vé Điện Tử (E-Ticket Pass)**:
  - Khách hàng có thể bấm **🎫 Xuất trình vé điện tử** ngay sau khi đặt vé hoặc trong mục **Vé của tôi** để hiển thị thẻ vé điện tử có mã QR quét tại cửa rạp.
- **Quy định Giá vé & Sơ đồ 48 ghế chuẩn rạp**:
  - Hàng `A - B`: Ghế thường (**80.000đ**).
  - Khu trung tâm hàng `C - E` (cột 3-6): Ghế VIP (**120.000đ**).
  - 2 hàng cao nhất (`F`, `G`): Ghế đôi gộp 2 ghế thành 1 ghế đôi lớn (**250.000đ**).
  - Chính sách ưu đãi: **Sinh viên giảm 25%** (yêu cầu nhập Tên trường + Mã số sinh viên), **Thành viên VIP giảm 35%**.
- **Thanh toán không tiền mặt qua mã QR cá nhân**:
  - **VietQR (Vietcombank)**: `VU DUC TRUNG` - STK `1046694211`.
  - **Ví điện tử MoMo**: `VU DUC TRUNG` - STK `PSP2633417600000235`.

## 2. Tài khoản mặc định để test
- **Quản trị viên (Admin)**: `admin` / `123456`
- **Nhân viên quầy (POS)**: `staff01` / `123456`
- **Khách hàng Sinh viên**: `sv01` / `123456`
- **Khách hàng VIP**: `vip01` / `123456`

## 3. Hướng dẫn chạy trên IntelliJ IDEA
1. Giải nén thư mục `CineStudent-Java-OOP-SQL`.
2. Mở IntelliJ IDEA -> **Open** -> chọn đúng thư mục `CineStudent-Java-OOP-SQL` (chứa trực tiếp `src/` và `web/`).
3. Chuột phải vào thư mục `src` -> **Mark Directory as** -> **Sources Root**.
4. Mở file `src/main/Main.java` -> nhấn **Run 'Main.main()'**.
5. Truy cập trình duyệt tại: `http://localhost:8080`.
