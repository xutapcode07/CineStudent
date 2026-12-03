-- ==========================================================
-- CƠ SỞ DỮ LIỆU SQL HỆ THỐNG CINESTUDENT (MYSQL 8.0+)
-- ==========================================================
CREATE DATABASE IF NOT EXISTS cinestudent_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cinestudent_db;

CREATE TABLE IF NOT EXISTS users (
    user_id VARCHAR(20) PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    role ENUM('CUSTOMER', 'STAFF', 'ADMIN') NOT NULL DEFAULT 'CUSTOMER',
    customer_type ENUM('NORMAL', 'STUDENT', 'VIP') DEFAULT 'NORMAL',
    school_name VARCHAR(150),
    student_id VARCHAR(50),
    cccd VARCHAR(20),
    staff_code VARCHAR(30),
    branch VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS movies (
    movie_id VARCHAR(20) PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    genre VARCHAR(100) NOT NULL,
    duration INT NOT NULL,
    age_rating VARCHAR(10) NOT NULL,
    is_showing BOOLEAN NOT NULL DEFAULT TRUE,
    poster_url TEXT,
    director VARCHAR(100),
    cast_members TEXT,
    synopsis TEXT,
    release_date VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS cinema_rooms (
    room_id VARCHAR(20) PRIMARY KEY,
    room_name VARCHAR(50) NOT NULL,
    cinema_name VARCHAR(120) NOT NULL,
    capacity INT NOT NULL DEFAULT 48
);

CREATE TABLE IF NOT EXISTS showtimes (
    showtime_id VARCHAR(30) PRIMARY KEY,
    movie_id VARCHAR(20) NOT NULL,
    room_id VARCHAR(20) NOT NULL,
    cinema_name VARCHAR(120) NOT NULL,
    room_name VARCHAR(50) NOT NULL,
    start_time VARCHAR(20) NOT NULL,
    end_time VARCHAR(20) NOT NULL,
    base_price DOUBLE NOT NULL DEFAULT 80000,
    FOREIGN KEY (movie_id) REFERENCES movies(movie_id) ON DELETE CASCADE,
    FOREIGN KEY (room_id) REFERENCES cinema_rooms(room_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS seats (
    seat_id VARCHAR(40) PRIMARY KEY,
    showtime_id VARCHAR(30) NOT NULL,
    seat_number VARCHAR(15) NOT NULL,
    seat_type ENUM('NORMAL', 'VIP', 'COUPLE') NOT NULL,
    is_booked BOOLEAN NOT NULL DEFAULT FALSE,
    FOREIGN KEY (showtime_id) REFERENCES showtimes(showtime_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS bookings (
    booking_id VARCHAR(30) PRIMARY KEY,
    user_id VARCHAR(20),
    showtime_id VARCHAR(30) NOT NULL,
    total_amount DOUBLE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (showtime_id) REFERENCES showtimes(showtime_id)
);

CREATE TABLE IF NOT EXISTS tickets (
    ticket_id VARCHAR(30) PRIMARY KEY,
    booking_id VARCHAR(30),
    customer_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    customer_type VARCHAR(30) NOT NULL,
    school_name VARCHAR(150),
    student_id VARCHAR(50),
    cccd VARCHAR(20),
    movie_title VARCHAR(200) NOT NULL,
    cinema_name VARCHAR(120) NOT NULL,
    room_name VARCHAR(50) NOT NULL,
    show_time VARCHAR(40) NOT NULL,
    seat_code VARCHAR(15) NOT NULL,
    seat_type VARCHAR(20) NOT NULL,
    final_price DOUBLE NOT NULL,
    payment_method VARCHAR(80) NOT NULL,
    payment_status ENUM('PENDING', 'PAID', 'FAILED') NOT NULL DEFAULT 'PAID',
    checked_in BOOLEAN NOT NULL DEFAULT FALSE,
    issued_by VARCHAR(80),
    created_at VARCHAR(40)
);

CREATE TABLE IF NOT EXISTS payments (
    payment_id VARCHAR(30) PRIMARY KEY,
    booking_id VARCHAR(30) NOT NULL,
    amount DOUBLE NOT NULL,
    method_name VARCHAR(80) NOT NULL,
    status ENUM('PENDING', 'PAID', 'FAILED') NOT NULL DEFAULT 'PAID',
    paid_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(booking_id) ON DELETE CASCADE
);

-- Dữ liệu mẫu ban đầu
INSERT IGNORE INTO users VALUES
('U-ADM01', 'admin', '123456', 'Vũ Đức Trung', '0369867688', 'vuductrung1602@gmail.com', 'ADMIN', 'VIP', NULL, NULL, '001204001234', 'ADM-001', 'Trụ sở chính CineStudent'),
('U-STF01', 'staff01', '123456', 'Nguyễn Minh Anh', '0901112222', 'staff01@cinestudent.vn', 'STAFF', 'NORMAL', NULL, NULL, NULL, 'NV-POS-01', 'CineStudent Hà Đông'),
('U-SV01', 'sv01', '123456', 'Nguyễn Văn An', '0912345678', 'an.sv@phenikaa-uni.edu.vn', 'CUSTOMER', 'STUDENT', 'Đại học Phenikaa', '22010456', '001205008899', NULL, NULL),
('U-VIP01', 'vip01', '123456', 'Trần Thị Bích', '0988777666', 'bich.vip@gmail.com', 'CUSTOMER', 'VIP', NULL, NULL, '001300009911', NULL, NULL);

INSERT IGNORE INTO cinema_rooms VALUES
('RM01', 'Cinema 01', 'CineStudent Hà Đông (ĐH Phenikaa)', 48),
('RM02', 'Superplex 02', 'CineStudent Cầu Giấy (ĐH Quốc Gia)', 48),
('RM03', 'Sweetbox 03', 'CineStudent Thanh Xuân (ĐH KHTN)', 48);
