package utils;

import exception.BookingException;
import java.time.LocalDate;
import java.time.Period;

public class Validator {

    public static void validateNotEmpty(String value, String fieldName) throws BookingException {
        if (value == null || value.trim().isEmpty()) {
            throw new BookingException("Vui lòng nhập đầy đủ thông tin: " + fieldName);
        }
    }

    public static void validatePhone(String phone) throws BookingException {
        if (phone == null || !phone.trim().matches("^0\\d{8,10}$")) {
            throw new BookingException("Số điện thoại không hợp lệ (cần 9-11 chữ số, bắt đầu bằng 0).");
        }
    }

    // Xác nhận sinh viên bắt buộc đủ 2 thông tin: 1. Tên trường & 2. Mã số sinh viên
    public static void validateStudentVerification(String schoolName, String studentId) throws BookingException {
        if (schoolName == null || schoolName.trim().length() < 3) {
            throw new BookingException("Ưu đãi Sinh viên yêu cầu nhập đầy đủ Tên trường đang theo học!");
        }
        if (studentId == null || studentId.trim().length() < 4) {
            throw new BookingException("Ưu đãi Sinh viên yêu cầu nhập Mã số sinh viên (MSSV) hợp lệ!");
        }
    }

    // Xác minh độ tuổi phim T18 (18+) bằng CCCD 12 số và Ngày sinh
    public static void validateAdultAge(String birthDateStr, String cccd) throws BookingException {
        if (cccd == null || !cccd.trim().matches("^\\d{12}$")) {
            throw new BookingException("Phim nhãn T18 yêu cầu nhập đúng số Căn Cước Công Dân (12 chữ số)!");
        }
        if (birthDateStr == null || birthDateStr.trim().isEmpty()) {
            throw new BookingException("Phim nhãn T18 yêu cầu nhập Ngày sinh trên CCCD để xác minh độ tuổi!");
        }
        try {
            LocalDate dob = LocalDate.parse(birthDateStr.trim());
            int age = Period.between(dob, LocalDate.now()).getYears();
            if (age < 18) {
                throw new BookingException("Khách hàng mới " + age + " tuổi — chưa đủ 18 tuổi để đặt vé phim nhãn T18!");
            }
        } catch (BookingException be) {
            throw be;
        } catch (Exception e) {
            throw new BookingException("Định dạng ngày sinh trên CCCD không hợp lệ (YYYY-MM-DD).");
        }
    }
}
