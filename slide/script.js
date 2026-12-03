// =========================================================
// 1. QUẢN LÝ THÀNH VIÊN NHÓM (CLICK SỬA TRỰC TIẾP + LƯU)
// =========================================================
const DEFAULT_TEAM_TITLE = "Nhóm 6 — Thành Viên Đồ Án";
const DEFAULT_TEAM_MEMBERS = [
    {
        initials: "VT",
        color: "from-sky-400 to-blue-600",
        name: "Vũ Đức Trung",
        badge: "LEADER",
        role: "Kiến trúc OOP, UML & Strategy Design Patterns"
    },
    {
        initials: "TV2",
        color: "from-purple-500 to-indigo-600",
        name: "Thành Viên 2 (Click để sửa)",
        badge: "",
        role: "Giao diện Web UI, Sơ đồ ghế & Vé Điện Tử"
    },
    {
        initials: "TV3",
        color: "from-amber-500 to-orange-600",
        name: "Thành Viên 3 (Click để sửa)",
        badge: "",
        role: "CSDL MySQL, CinemaRepository & Kiểm thử"
    }
];

let teamMembers = JSON.parse(localStorage.getItem("cs_slide_team_members")) || JSON.parse(JSON.stringify(DEFAULT_TEAM_MEMBERS));
let teamTitle = localStorage.getItem("cs_slide_team_title") || DEFAULT_TEAM_TITLE;

function renderTeamMembers() {
    const titleEl = document.getElementById("teamGroupTitle");
    if (titleEl && titleEl.innerText.trim() !== teamTitle) {
        titleEl.innerText = teamTitle;
    }
    document.getElementById("teamCountBadge").innerText = `${teamMembers.length} Members`;

    const container = document.getElementById("teamMembersContainer");
    container.innerHTML = teamMembers.map((m, idx) => `
        <div class="bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-xl p-3.5 flex items-center gap-3.5 group transition">
            <div class="w-11 h-11 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center font-black text-white text-sm shrink-0 shadow">
                ${m.initials}
            </div>
            <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                    <span contenteditable="true" data-idx="${idx}" data-field="name" oninput="onEditMember(this)"
                          class="font-bold text-white text-sm truncate">${m.name}</span>
                    ${m.badge ? `<span class="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-[10px] font-mono font-bold">${m.badge}</span>` : ""}
                </div>
                <div contenteditable="true" data-idx="${idx}" data-field="role" oninput="onEditMember(this)"
                     class="text-xs text-slate-400 mt-0.5">${m.role}</div>
            </div>
            ${teamMembers.length > 1 ? `
                <button onclick="removeTeamMember(${idx})" title="Xóa thành viên"
                        class="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 text-sm font-bold px-1 transition">
                    &times;
                </button>
            ` : ""}
        </div>
    `).join("");
}

function onEditMember(el) {
    const idx = parseInt(el.getAttribute("data-idx"));
    const field = el.getAttribute("data-field");
    if (!teamMembers[idx]) return;
    teamMembers[idx][field] = el.innerText.trim();
    if (field === "name") {
        const parts = teamMembers[idx].name.split(/\s+/).filter(Boolean);
        if (parts.length >= 2) {
            teamMembers[idx].initials = (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
        } else if (parts.length === 1) {
            teamMembers[idx].initials = parts[0].substring(0, 2).toUpperCase();
        }
    }
    saveTeamData();
}

function saveTeamData() {
    const titleEl = document.getElementById("teamGroupTitle");
    if (titleEl) teamTitle = titleEl.innerText.trim();
    localStorage.setItem("cs_slide_team_title", teamTitle);
    localStorage.setItem("cs_slide_team_members", JSON.stringify(teamMembers));
}

function addTeamMember() {
    const num = teamMembers.length + 1;
    const palette = ["from-emerald-500 to-teal-600", "from-pink-500 to-rose-600", "from-sky-400 to-blue-600"];
    teamMembers.push({
        initials: "TV" + num,
        color: palette[num % palette.length],
        name: `Thành Viên ${num} (Click để sửa)`,
        badge: "",
        role: "Phân công công việc (Click để sửa)"
    });
    saveTeamData();
    renderTeamMembers();
}

function removeTeamMember(idx) {
    teamMembers.splice(idx, 1);
    saveTeamData();
    renderTeamMembers();
}

function resetTeamData() {
    teamMembers = JSON.parse(JSON.stringify(DEFAULT_TEAM_MEMBERS));
    teamTitle = DEFAULT_TEAM_TITLE;
    saveTeamData();
    renderTeamMembers();
}

// =========================================================
// 2. SLIDE 3: KIẾN TRÚC PHÂN TẦNG TƯƠNG TÁC (4 LAYERS)
// =========================================================
const ARCH_LAYERS = {
    1: {
        tag: "CHI TIẾT TẦNG 1 • PRESENTATION & ENTRY",
        title: "Tầng 1: Presentation & Entry Layer (web/ & main.Main)",
        desc: "Tiếp nhận yêu cầu người dùng từ trình duyệt, hiển thị giao diện cho 3 vai trò và điều hướng REST API:",
        bullets: [
            "<strong>web/index.html, css/style.css, js/app.js:</strong> Giao diện đặt vé, sơ đồ 48 ghế, quét QR Vietcombank/MoMo, Xuất trình Vé Điện Tử và Quản trị.",
            "<strong>web/uploads/:</strong> Chứa ảnh Poster phim do Admin tải trực tiếp từ máy tính.",
            "<strong>main.Main:</strong> Khởi chạy <code>HttpServer</code> đa luồng trên cổng 8080, phục vụ tệp tĩnh và ánh xạ các endpoint <code>/api/*</code>."
        ]
    },
    2: {
        tag: "CHI TIẾT TẦNG 2 • BUSINESS LOGIC & STRATEGY",
        title: "Tầng 2: Business Logic, Strategy & Utils Layer",
        desc: "Trung tâm xử lý nghiệp vụ OOP, tách biệt rõ chính sách giá, cổng thanh toán, kiểm tra dữ liệu và ngoại lệ:",
        bullets: [
            "<strong>service.BookingService:</strong> Điều phối tạo đơn đặt vé, khóa ghế trống, xác nhận thu tiền POS, Check-in và xóa vé mở lại ghế.",
            "<strong>policy.* (4 tệp):</strong> Interface <code>TicketPricePolicy</code> &amp; 3 lớp <code>NormalCustomerPricePolicy</code>, <code>StudentPricePolicy</code>, <code>VipPricePolicy</code>.",
            "<strong>payment.* (3 tệp):</strong> Interface <code>PaymentMethod</code> &amp; 2 lớp <code>BankTransferPayment</code> (VietQR), <code>EWalletPayment</code> (MoMo).",
            "<strong>utils.* &amp; exception.*:</strong> <code>IdGenerator</code>, <code>Validator</code> (check SĐT, SV, CCCD 18+) và <code>BookingException</code>."
        ]
    },
    3: {
        tag: "CHI TIẾT TẦNG 3 • DOMAIN MODEL & REPOSITORY",
        title: "Tầng 3: Domain Model & Data Access Layer",
        desc: "Định nghĩa toàn bộ thực thể nghiệp vụ và đảm nhiệm truy xuất, đồng bộ dữ liệu giữa bộ nhớ và ổ đĩa/SQL:",
        bullets: [
            "<strong>model.* (10 Class + 4 Enum):</strong> <code>User</code>, <code>Customer</code>, <code>Staff</code>, <code>Movie</code>, <code>CinemaRoom</code>, <code>Seat</code>, <code>Showtime</code>, <code>Booking</code>, <code>Ticket</code>, <code>Payment</code> và 4 Enum.",
            "<strong>repository.CinemaRepository:</strong> Quản lý tập dữ liệu rạp, nạp dữ liệu mẫu khi chạy lần đầu và đồng bộ <code>saveAll()</code> mỗi khi thay đổi.",
            "<strong>repository.DatabaseConfig:</strong> Cung cấp cấu hình kết nối JDBC UTF-8 tới MySQL."
        ]
    },
    4: {
        tag: "CHI TIẾT TẦNG 4 • HYBRID STORAGE",
        title: "Tầng 4: Storage Layer (MySQL & File I/O Persistence)",
        desc: "Lưu trữ lai đảm bảo 100% thay đổi của Khách hàng, POS và Admin được giữ nguyên sau khi khởi động lại localhost:",
        bullets: [
            "<strong>database/st_cinema_schema.sql:</strong> Lược đồ 4 bảng quan hệ MySQL (<code>users</code>, <code>movies</code>, <code>showtimes</code>, <code>tickets</code>).",
            "<strong>Thư mục data/:</strong> Lưu bền vững <code>movies.dat</code>, <code>showtimes.dat</code>, <code>tickets.dat</code>, <code>customers.dat</code> và <code>tickets_backup.csv</code>.",
            "<strong>Độc lập hạ tầng:</strong> Tự động vận hành mượt bằng File I/O nếu máy chạy demo chưa bật MySQL Server."
        ]
    }
};

function selectArchLayer(num) {
    [1, 2, 3, 4].forEach(i => {
        const el = document.getElementById("layer-" + i);
        if (el) el.classList.toggle("selected", i === num);
    });
    const data = ARCH_LAYERS[num];
    document.getElementById("archDetailContent").innerHTML = `
        <div class="text-[11px] font-mono font-bold tracking-widest text-amber-400 uppercase">${data.tag}</div>
        <h3 class="text-lg sm:text-xl font-black text-sky-400">${data.title}</h3>
        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${data.desc}</p>
        <ul class="space-y-2.5 text-xs text-slate-300 pt-1">
            ${data.bullets.map(b => `<li class="flex gap-2"><span class="text-sky-400 shrink-0">▸</span><span>${b}</span></li>`).join("")}
        </ul>
    `;
}

// =========================================================
// 3. SLIDE 4: BỘ LỌC SƠ ĐỒ USE CASE THEO ACTOR
// =========================================================
function filterUseCase(actor) {
    ["ALL", "CUSTOMER", "STAFF", "ADMIN"].forEach(k => {
        const btn = document.getElementById("ucBtn-" + k);
        if (!btn) return;
        if (k === actor) {
            btn.className = "uc-filter-btn px-3.5 py-1.5 rounded-lg font-bold bg-blue-500 text-white shadow transition";
        } else {
            btn.className = "uc-filter-btn px-3.5 py-1.5 rounded-lg font-bold bg-slate-900 border border-slate-700 text-slate-300 hover:border-sky-400 transition";
        }
    });

    ["CUSTOMER", "STAFF", "ADMIN"].forEach(a => {
        const card = document.getElementById("actor-" + a);
        if (!card) return;
        card.classList.remove("dimmed", "active-actor");
        if (actor !== "ALL") {
            if (a === actor) card.classList.add("active-actor");
            else card.classList.add("dimmed");
        }
    });

    document.querySelectorAll(".uc-pill").forEach(pill => {
        const allowed = (pill.getAttribute("data-actors") || "").split(",");
        pill.classList.remove("dimmed", "highlighted");
        if (actor !== "ALL") {
            if (allowed.includes(actor)) pill.classList.add("highlighted");
            else pill.classList.add("dimmed");
        }
    });
}

// =========================================================
// 4. SLIDE 5: UML CLASS DIAGRAM INSPECTOR
// =========================================================
const UML_CLASSES = {
    User: {
        pkg: "◇ model.User",
        name: "User «abstract»",
        attrs: ["- id: String", "- username: String", "- password: String", "- fullName: String", "- phone: String", "- email: String", "- role: UserRole"],
        methods: ["+ getId(): String", "+ getUsername(): String", "+ getFullName(): String", "+ getRole(): UserRole", "+ getRoleDescription(): String (abstract)"],
        relation: "Lớp cha trừu tượng được kế thừa (Generalization) bởi Customer và Staff."
    },
    Customer: {
        pkg: "◇ model.Customer extends User",
        name: "Customer",
        attrs: ["- customerType: CustomerType", "- schoolName: String", "- studentId: String", "- cccd: String"],
        methods: ["+ getCustomerType(): CustomerType", "+ setCustomerType(type): void", "+ getSchoolName() / getStudentId()", "+ getRoleDescription(): String (override)"],
        relation: "Kế thừa từ User. Liên kết 1 — * với Booking & Ticket; quyết định chiến lược giá vé."
    },
    Staff: {
        pkg: "◇ model.Staff extends User",
        name: "Staff",
        attrs: ["- staffCode: String", "- branch: String"],
        methods: ["+ getStaffCode(): String", "+ getBranch(): String", "+ getRoleDescription(): String (override)"],
        relation: "Kế thừa từ User. Đại diện cho Nhân viên quầy POS (STAFF) và Quản trị viên (ADMIN)."
    },
    Movie: {
        pkg: "◇ model.Movie",
        name: "Movie",
        attrs: ["- movieId: String", "- title: String", "- genre: String", "- duration: int", "- ageRating: String (P/T13/T16/T18)", "- showing: boolean", "- posterUrl, director, synopsis"],
        methods: ["+ isShowing(): boolean", "+ setShowing(boolean): void", "+ getAgeRating(): String", "+ getTitle() / setTitle()"],
        relation: "Quan hệ 1 — * với Showtime (Một bộ phim có thể chiếu ở nhiều khung giờ và cụm rạp)."
    },
    CinemaRoom: {
        pkg: "◇ model.CinemaRoom",
        name: "CinemaRoom",
        attrs: ["- roomId: String", "- roomName: String", "- totalSeats: int (48)"],
        methods: ["+ getRoomId(): String", "+ getRoomName(): String", "+ getTotalSeats(): int"],
        relation: "Quan hệ Composition (1 ◆— * Seat): Phòng chiếu sở hữu sơ đồ 48 ghế (Thường, VIP, Đôi)."
    },
    Seat: {
        pkg: "◇ model.Seat",
        name: "Seat",
        attrs: ["- seatId: String", "- seatNumber: String (A1..G7-8)", "- seatType: SeatType", "- booked: boolean"],
        methods: ["+ getSeatNumber(): String", "+ getSeatType(): SeatType", "+ isBooked(): boolean", "+ setBooked(boolean): void"],
        relation: "Quan hệ 1 — 0..1 với Ticket trong cùng một Showtime để chống đặt trùng ghế."
    },
    Showtime: {
        pkg: "◇ model.Showtime",
        name: "Showtime",
        attrs: ["- showtimeId: String", "- movie: Movie", "- cinemaName, roomName: String", "- startTime, endTime: String", "- seats: List<Seat>"],
        methods: ["+ initSeats(): void (48 ghế)", "+ findSeatByNumber(code): Seat", "+ getAvailableCount(): int"],
        relation: "Liên kết Movie với phòng chiếu cụ thể và quản lý trực tiếp danh sách trạng thái 48 ghế."
    },
    Booking: {
        pkg: "◇ model.Booking",
        name: "Booking",
        attrs: ["- bookingId: String (BK-XXXXXX)", "- customer: Customer", "- tickets: List<Ticket>", "- totalAmount: double", "- bookingTime: String"],
        methods: ["+ getBookingId(): String", "+ getCustomer(): Customer", "+ getTickets(): List<Ticket>", "+ getTotalAmount(): double"],
        relation: "Quan hệ Composition (1 ◆— * Ticket) và liên kết 1 — 1 với Payment. Gom nhóm nhiều ghế đặt trong cùng một đơn hàng."
    },
    Ticket: {
        pkg: "◇ model.Ticket",
        name: "Ticket",
        attrs: ["- ticketId: String (CS-XXXXXX)", "- ownerUsername: String", "- customer: Customer", "- movie: Movie", "- showtime: Showtime", "- seat: Seat", "- finalPrice: double", "- paymentStatus: PaymentStatus", "- checkedIn: boolean"],
        methods: ["+ getTicketId(): String", "+ getOwnerUsername(): String", "+ getFinalPrice(): double", "+ setPaymentStatus(status): void", "+ setCheckedIn(boolean): void"],
        relation: "Thuộc về 1 Booking, gắn chặt với 1 Customer, 1 Showtime và 1 Seat cụ thể để xuất trình mã QR vào rạp."
    },
    Payment: {
        pkg: "◇ model.Payment",
        name: "Payment",
        attrs: ["- paymentId: String (PAY-XXXXXX)", "- amount: double", "- paymentMethod: String", "- paymentStatus: PaymentStatus", "- paidAt: String"],
        methods: ["+ getPaymentId(): String", "+ getAmount(): double", "+ getPaymentMethod(): String", "+ getPaymentStatus(): PaymentStatus"],
        relation: "Lưu vết giao dịch thanh toán VietQR / MoMo (1 — 1 với Booking)."
    },
    UserRole: {
        pkg: "«enum» model.UserRole",
        name: "UserRole",
        attrs: ["CUSTOMER  // Khách hàng đặt vé", "STAFF     // Nhân viên quầy POS", "ADMIN     // Quản trị viên hệ thống"],
        methods: ["+ values(): UserRole[]", "+ valueOf(String): UserRole"],
        relation: "Định kiểu phân quyền truy cập (RBAC) trong lớp trừu tượng User."
    },
    CustomerType: {
        pkg: "«enum» model.CustomerType",
        name: "CustomerType",
        attrs: ["NORMAL   (\"Khách thường\" — 100%)", "STUDENT  (\"Sinh viên\" — Giảm 25%)", "VIP      (\"Thành viên VIP\" — Giảm 35%)"],
        methods: ["+ getLabel(): String"],
        relation: "Xác định hạng khách hàng trong Customer để BookingService chọn TicketPricePolicy tương ứng."
    },
    SeatType: {
        pkg: "«enum» model.SeatType",
        name: "SeatType",
        attrs: ["NORMAL (\"Ghế thường\", 80.000đ)", "VIP    (\"Ghế VIP\", 120.000đ)", "COUPLE (\"Ghế đôi gộp\", 250.000đ)"],
        methods: ["+ getLabel(): String", "+ getBaseTicketPrice(): double"],
        relation: "Quy định đơn giá gốc cho từng Seat trong CinemaRoom và Showtime."
    },
    PaymentStatus: {
        pkg: "«enum» model.PaymentStatus",
        name: "PaymentStatus",
        attrs: ["PENDING (\"Chờ thanh toán\")", "PAID    (\"Đã thanh toán\")", "FAILED  (\"Thanh toán thất bại\")"],
        methods: ["+ getLabel(): String"],
        relation: "Theo dõi vòng đời thanh toán trong Ticket và Payment."
    }
};

function selectUmlClass(key) {
    Object.keys(UML_CLASSES).forEach(k => {
        const node = document.getElementById("uml-" + k);
        if (node) node.classList.toggle("selected", k === key);
    });

    const c = UML_CLASSES[key];
    document.getElementById("umlInspector").innerHTML = `
        <div class="font-mono text-xs text-sky-400">${c.pkg}</div>
        <h3 class="text-xl font-black text-white mt-0.5">${c.name}</h3>

        <div class="mt-4 bg-slate-950/90 border border-slate-800 rounded-xl p-3.5 font-mono text-[11px] space-y-1">
            <div class="text-slate-500 mb-1">// Thuộc tính (Attributes)</div>
            ${c.attrs.map(a => `<div class="text-slate-200">${a}</div>`).join("")}
        </div>

        <div class="mt-3 bg-slate-950/90 border border-slate-800 rounded-xl p-3.5 font-mono text-[11px] space-y-1">
            <div class="text-slate-500 mb-1">// Phương thức (Methods)</div>
            ${c.methods.map(m => `<div class="text-sky-300">${m}</div>`).join("")}
        </div>

        <div class="mt-4 pt-3 border-t border-slate-800 text-xs text-amber-300 leading-relaxed">
            🔗 ${c.relation}
        </div>
    `;
}

// =========================================================
// 5. SLIDE 6: DEMO ĐA HÌNH TÍNH GIÁ VÉ
// =========================================================
let demoSeatPrice = 80000;
let demoMultiplier = 0.75;
let demoClassName = "StudentPricePolicy";

function setDemoSeat(type, price) {
    demoSeatPrice = price;
    document.querySelectorAll(".demo-seat-btn").forEach(btn => {
        btn.className = "demo-seat-btn py-2 rounded-lg font-bold border border-slate-700 bg-slate-900 text-slate-300";
    });
    const active = document.getElementById("demoSeat-" + type);
    if (active) active.className = "demo-seat-btn py-2 rounded-lg font-bold border border-sky-400 bg-sky-500/20 text-white";
    updateDemoPrice();
}

function setDemoPolicy(type, multiplier, className) {
    demoMultiplier = multiplier;
    demoClassName = className;
    document.querySelectorAll(".demo-pol-btn").forEach(btn => {
        btn.className = "demo-pol-btn py-2 rounded-lg font-bold border border-slate-700 bg-slate-900 text-slate-300";
    });
    const active = document.getElementById("demoPol-" + type);
    if (active) active.className = "demo-pol-btn py-2 rounded-lg font-bold border border-amber-400 bg-amber-500/20 text-amber-300";
    updateDemoPrice();
}

function updateDemoPrice() {
    const finalPrice = Math.round(demoSeatPrice * demoMultiplier);
    document.getElementById("demoClassLabel").innerText = demoClassName;
    document.getElementById("demoPriceResult").innerText = finalPrice.toLocaleString("vi-VN") + " đ";
}

// =========================================================
// 5B. SLIDE 8: TRÌNH CHẠY KIỂM THỬ TƯƠNG TÁC (FAIL-FAST)
// =========================================================
const TEST_STEPS_CONFIG = [
    {
        id: 1,
        cmd: "Validator.validateNotEmpty(name) & validatePhone(phone)",
        passDetail: "Họ tên & SĐT 0912345678 hợp lệ theo Regex ^0\\d{8,10}$",
        failDetail: "BookingException: Số điện thoại '12345' không hợp lệ!"
    },
    {
        id: 2,
        cmd: "Validator.validateAdultAge(dob, cccd) & validateStudent()",
        passDetail: "Khách đủ 20 tuổi (CCCD 12 số) & xác thực MSSV 22010456",
        failDetail: "BookingException: Khách hàng mới 16 tuổi — chưa đủ 18 tuổi xem phim T18!"
    },
    {
        id: 3,
        cmd: "showtime.findSeatByNumber(\"C3\") → check !seat.isBooked()",
        passDetail: "Ghế C3 (VIP) đang trống — Khóa ghế tạm thời thành công",
        failDetail: "BookingException: Ghế C3 đã có người đặt trước (isBooked == true)!"
    },
    {
        id: 4,
        cmd: "TicketPricePolicy.calculatePrice(C3) & PaymentMethod.pay()",
        passDetail: "StudentPricePolicy = 90.000đ • VietQR thanh toán thành công",
        failDetail: "BookingException: Giao dịch thanh toán QR thất bại hoặc bị hủy!"
    },
    {
        id: 5,
        cmd: "CinemaRepository.saveAll() → MySQL & data/tickets.dat",
        passDetail: "Đã xuất vé CS-9A4F2B & lưu bền vững xuống MySQL + File I/O",
        failDetail: "IOException/SQLException: Lỗi ghi đĩa — Đã Rollback & mở khóa lại ghế C3!"
    }
];

let testStepStates = TEST_STEPS_CONFIG.map(() => ({ status: "PENDING", note: "Chờ thực thi..." }));
let isTestRunning = false;
let testRunToken = 0;

function onFaultCheckboxChange() {
    let count = 0;
    TEST_STEPS_CONFIG.forEach(s => {
        const cb = document.getElementById("fault-" + s.id);
        if (cb && cb.checked) count++;
    });
    const badge = document.getElementById("faultCountBadge");
    if (count === 0) {
        badge.className = "px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-mono text-[10px] font-bold";
        badge.innerText = "0 lỗi đã tích";
    } else {
        badge.className = "px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 font-mono text-[10px] font-bold";
        badge.innerText = `${count} lỗi đã tích`;
    }
}

function renderTestSteps() {
    const container = document.getElementById("testStepsList");
    if (!container) return;

    container.innerHTML = TEST_STEPS_CONFIG.map((step, idx) => {
        const st = testStepStates[idx];
        let boxCls = "border-slate-800 bg-slate-950/70";
        let badgeCls = "bg-slate-800 text-slate-400";
        let badgeText = "PENDING";
        let icon = "○";
        let noteCls = "text-slate-400";

        if (st.status === "RUNNING") {
            boxCls = "border-sky-400 bg-sky-950/30 shadow-[0_0_15px_rgba(56,189,248,0.2)]";
            badgeCls = "bg-sky-500/20 text-sky-300 animate-pulse";
            badgeText = "RUNNING...";
            icon = "⏳";
            noteCls = "text-sky-300";
        } else if (st.status === "PASS") {
            boxCls = "border-emerald-500/70 bg-emerald-950/30 shadow-[0_0_16px_rgba(16,185,129,0.16)]";
            badgeCls = "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40";
            badgeText = "PASS";
            icon = "✅";
            noteCls = "text-emerald-300";
        } else if (st.status === "FAIL") {
            boxCls = "border-rose-500 bg-rose-950/40 shadow-[0_0_20px_rgba(244,63,94,0.25)]";
            badgeCls = "bg-rose-500 text-white";
            badgeText = "FAIL (ERROR)";
            icon = "❌";
            noteCls = "text-rose-300 font-semibold";
        } else if (st.status === "SKIPPED") {
            boxCls = "border-dashed border-slate-700 bg-slate-950/30 opacity-50";
            badgeCls = "bg-slate-800 text-slate-400 border border-slate-700";
            badgeText = "KHÔNG CHẠY";
            icon = "⛔";
            noteCls = "text-slate-500 italic";
        }

        return `
            <div class="rounded-xl border p-3 transition-all duration-300 ${boxCls}">
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-sm shrink-0">${icon}</span>
                        <code class="text-[11px] sm:text-xs font-bold text-white truncate">Bước ${step.id}: ${step.cmd}</code>
                    </div>
                    <span class="px-2 py-0.5 rounded font-mono text-[10px] font-black shrink-0 ${badgeCls}">${badgeText}</span>
                </div>
                <div class="text-[11px] mt-1 pl-6 ${noteCls}">${st.note}</div>
            </div>
        `;
    }).join("");
}

function appendTestConsole(htmlLine) {
    const box = document.getElementById("testConsoleOutput");
    if (!box) return;
    box.insertAdjacentHTML("beforeend", `<div>${htmlLine}</div>`);
    box.scrollTop = box.scrollHeight;
}

function resetInteractiveTests() {
    testRunToken++;
    isTestRunning = false;
    testStepStates = TEST_STEPS_CONFIG.map(() => ({ status: "PENDING", note: "Chờ thực thi..." }));
    renderTestSteps();

    const sum = document.getElementById("testPipelineSummary");
    if (sum) {
        sum.className = "px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 font-mono text-[11px] font-bold";
        sum.innerText = "Sẵn sàng kiểm thử";
    }
    const dur = document.getElementById("testDurationBadge");
    if (dur) dur.innerText = "0 ms";
    const consoleEl = document.getElementById("testConsoleOutput");
    if (consoleEl) {
        consoleEl.innerHTML = `<div class="text-slate-500">// Đã reset. Tích chọn lỗi (nếu muốn) rồi bấm "▶ Chạy Kiểm Thử"...</div>`;
    }
}

function clearAllFaultsAndRun() {
    TEST_STEPS_CONFIG.forEach(s => {
        const cb = document.getElementById("fault-" + s.id);
        if (cb) cb.checked = false;
    });
    onFaultCheckboxChange();
    runInteractiveTestPipeline();
}

async function runInteractiveTestPipeline() {
    const myToken = ++testRunToken;
    isTestRunning = true;

    testStepStates = TEST_STEPS_CONFIG.map(() => ({ status: "PENDING", note: "Đang chờ tới lượt..." }));
    renderTestSteps();

    const sum = document.getElementById("testPipelineSummary");
    sum.className = "px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 font-mono text-[11px] font-bold";
    sum.innerText = "Đang chạy kiểm thử...";

    const consoleEl = document.getElementById("testConsoleOutput");
    consoleEl.innerHTML = "";
    appendTestConsole(`<span class="text-sky-400">[INFO]</span> Khởi chạy BookingService.createBooking()...`);

    const startTs = performance.now();
    let failedAtIndex = -1;

    for (let i = 0; i < TEST_STEPS_CONFIG.length; i++) {
        if (myToken !== testRunToken) return;
        const step = TEST_STEPS_CONFIG[i];

        testStepStates[i] = { status: "RUNNING", note: "Đang thực thi lệnh kiểm tra..." };
        renderTestSteps();

        await new Promise(r => setTimeout(r, 340));
        if (myToken !== testRunToken) return;

        const faultCb = document.getElementById("fault-" + step.id);
        const hasFault = faultCb && faultCb.checked;

        if (hasFault) {
            failedAtIndex = i;
            testStepStates[i] = { status: "FAIL", note: step.failDetail };
            appendTestConsole(`<span class="text-rose-400 font-bold">[FAIL]</span> Bước ${step.id}: ${step.failDetail}`);

            const skippedCount = TEST_STEPS_CONFIG.length - 1 - i;
            for (let j = i + 1; j < TEST_STEPS_CONFIG.length; j++) {
                testStepStates[j] = {
                    status: "SKIPPED",
                    note: `Không thực thi do Bước ${step.id} bị lỗi (Fail-Fast dừng luồng).`
                };
            }
            if (skippedCount > 0) {
                appendTestConsole(`<span class="text-amber-400 font-bold">[HALTED]</span> Đã dừng ngay tại Bước ${step.id} — ${skippedCount} lệnh phía sau KHÔNG được chạy.`);
            }
            renderTestSteps();
            break;
        } else {
            testStepStates[i] = { status: "PASS", note: step.passDetail };
            appendTestConsole(`<span class="text-emerald-400 font-bold">[PASS]</span> Bước ${step.id}: ${step.passDetail}`);
            renderTestSteps();
        }
    }

    if (myToken !== testRunToken) return;
    const elapsed = Math.round(performance.now() - startTs);
    document.getElementById("testDurationBadge").innerText = elapsed + " ms";

    if (failedAtIndex === -1) {
        sum.className = "px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-[11px] font-bold";
        sum.innerText = "✅ PASS 5/5 — Xuất vé thành công";
        appendTestConsole(`<span class="text-emerald-400 font-bold">[SUCCESS]</span> Tất cả 5/5 bước đều ĐÚNG! Hệ thống xuất vé điện tử thành công.`);
    } else {
        const stepNum = TEST_STEPS_CONFIG[failedAtIndex].id;
        sum.className = "px-2.5 py-1 rounded-full bg-rose-500/25 border border-rose-500/50 text-rose-300 font-mono text-[11px] font-bold";
        sum.innerText = `❌ FAIL tại Bước ${stepNum} — Đã dừng`;
        appendTestConsole(`<span class="text-rose-400 font-bold">[ABORTED]</span> Quy trình bị hủy bỏ để bảo vệ toàn vẹn dữ liệu.`);
    }
    isTestRunning = false;
}

// =========================================================
// 6. ĐIỀU HƯỚNG SLIDE, PHÍM TẮT & VUỐT CẢM ỨNG
// =========================================================
const slides = Array.from(document.querySelectorAll(".slide"));
let currentIndex = 0;

function updateSlideUI() {
    slides.forEach((slide, idx) => {
        slide.classList.remove("active", "prev-exit");
        if (idx === currentIndex) {
            slide.classList.add("active");
            slide.scrollTop = 0;
        } else if (idx < currentIndex) {
            slide.classList.add("prev-exit");
        }
    });

    const total = slides.length;
    const pct = ((currentIndex + 1) / total) * 100;
    document.getElementById("progressBar").style.width = pct + "%";
    document.getElementById("slideCounter").innerText =
        String(currentIndex + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
    document.getElementById("slideTitleBadge").innerText =
        slides[currentIndex].getAttribute("data-title") || "";

    document.getElementById("prevBtn").disabled = currentIndex === 0;
    document.getElementById("nextBtn").disabled = currentIndex === total - 1;
    renderDots();
}

function renderDots() {
    const container = document.getElementById("slideDots");
    container.innerHTML = slides.map((_, idx) => `
        <button onclick="goToSlide(${idx})" aria-label="Slide ${idx + 1}"
                class="h-2 rounded-full transition-all ${idx === currentIndex ? 'w-6 bg-sky-400' : 'w-2 bg-slate-700 hover:bg-slate-500'}">
        </button>
    `).join("");
}

function nextSlide() {
    if (currentIndex < slides.length - 1) {
        currentIndex++;
        updateSlideUI();
    }
}

function prevSlide() {
    if (currentIndex > 0) {
        currentIndex--;
        updateSlideUI();
    }
}

function goToSlide(index) {
    if (index >= 0 && index < slides.length) {
        currentIndex = index;
        updateSlideUI();
        closeOverviewModal();
    }
}

function toggleOverviewModal() {
    const modal = document.getElementById("overviewModal");
    if (modal.classList.contains("hidden")) {
        renderOverviewGrid();
        modal.classList.remove("hidden");
        modal.classList.add("flex");
    } else {
        closeOverviewModal();
    }
}

function closeOverviewModal() {
    const modal = document.getElementById("overviewModal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

function renderOverviewGrid() {
    const grid = document.getElementById("overviewGrid");
    grid.innerHTML = slides.map((s, idx) => {
        const title = s.getAttribute("data-title") || `Slide ${idx + 1}`;
        const activeCls = idx === currentIndex
            ? "border-sky-400 bg-sky-500/15 text-white"
            : "border-slate-800 bg-slate-950/70 hover:border-sky-400/50 text-slate-300";
        return `
            <button onclick="goToSlide(${idx})" class="p-4 rounded-xl border text-left transition ${activeCls}">
                <div class="font-mono text-xs font-black text-sky-400">SLIDE ${String(idx + 1).padStart(2, "0")}</div>
                <div class="font-bold text-sm mt-1">${title}</div>
            </button>
        `;
    }).join("");
}

function toggleFullscreen() {
    try {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen();
        else document.exitFullscreen();
    } catch (e) {}
}

document.addEventListener("keydown", (e) => {
    if (document.activeElement && document.activeElement.isContentEditable) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        nextSlide();
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prevSlide();
    } else if (e.key.toLowerCase() === "g") {
        toggleOverviewModal();
    } else if (e.key.toLowerCase() === "f") {
        toggleFullscreen();
    } else if (e.key === "Escape") {
        closeOverviewModal();
    }
});

let touchStartX = 0, touchStartY = 0;
const viewport = document.getElementById("slidesViewport");
viewport.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

viewport.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    const dy = e.changedTouches[0].screenY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) nextSlide();
        else prevSlide();
    }
}, { passive: true });

window.onload = function () {
    renderTeamMembers();
    selectArchLayer(1);
    selectUmlClass("User");
    updateDemoPrice();
    onFaultCheckboxChange();
    renderTestSteps();
    updateSlideUI();
};