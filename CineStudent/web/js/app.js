// ==========================================================
// CINESTUDENT FRONTEND CONTROLLER (JAVA OOP + SQL + FALLBACK)
// ==========================================================
const CINEMAS = [
    "CineStudent Hà Đông (ĐH Phenikaa)",
    "CineStudent Cầu Giấy (ĐH Quốc Gia)",
    "CineStudent Thanh Xuân (ĐH KHTN)"
];

const HERO_BANNERS = [
    {
        badge: "ĐẶC QUYỀN SINH VIÊN & THÀNH VIÊN VIP",
        title: "SINH VIÊN GIẢM 25% • VIP GIẢM 35%",
        desc: "Ghế Thường 80.000đ • Ghế VIP trung tâm 120.000đ • Ghế Đôi gộp 250.000đ. Đặt vé nhận ngay E-Ticket qua Email!",
        cta: "ĐẶT VÉ NGAY",
        bg: "from-[#0F131E] via-[#4a1210] to-[#DA291C]"
    },
    {
        badge: "BOM TẤN VIỆT DOANH THU TRĂM TỶ",
        title: "LẬT MẶT 8: VÒNG TAY NẮNG",
        desc: "Khởi chiếu tại toàn bộ cụm rạp CineStudent với âm thanh Dolby Atmos sống động.",
        cta: "CHỌN GHẾ NGAY",
        bg: "from-[#1a1a2e] via-[#16213e] to-[#0f3460]"
    }
];

// Dữ liệu dự phòng khi mở trực tiếp HTML chưa qua Java Server
let appState = {
    movies: [
        { id: "MV01", rank: 1, title: "LẬT MẶT 8: VÒNG TAY NẮNG", genre: "Tâm lý, Gia đình", duration: 135, age: "T13", showing: true, poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80", director: "Lý Hải", cast: "Đoàn Thế Vinh, Hồng Thu", synopsis: "Câu chuyện xúc động về ước mơ âm nhạc và tình cảm gia đình.", releaseDate: "30/04/2026" },
        { id: "MV02", rank: 2, title: "THÁM TỬ KIÊN: KỲ ÁN KHÔNG ĐẦU", genre: "Trinh thám, Kinh dị", duration: 128, age: "T16", showing: true, poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=600&q=80", director: "Victor Vũ", cast: "Quốc Huy, Đinh Ngọc Diệp", synopsis: "Hành trình phá án kỳ bí tại ngôi làng cổ hẻo lánh.", releaseDate: "28/04/2026" },
        { id: "MV03", rank: 3, title: "DORAEMON: NOBITA VÀ THẾ GIỚI TRONG TRANH", genre: "Hoạt hình, Phiêu lưu", duration: 105, age: "P", showing: true, poster: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=600&q=80", director: "Yukiyo Teramoto", cast: "Wasabi Mizuta", synopsis: "Chuyến phiêu lưu kỳ diệu bên trong thế giới hội họa.", releaseDate: "23/05/2026" },
        { id: "MV04", rank: 4, title: "BIỆT ĐỘI SẤM SÉT* (THUNDERBOLTS*)", genre: "Hành động, Giả tưởng", duration: 126, age: "T13", showing: true, poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=600&q=80", director: "Jake Schreier", cast: "Florence Pugh, Sebastian Stan", synopsis: "Biệt đội phản anh hùng hợp tác trong nhiệm vụ tối mật.", releaseDate: "02/05/2026" },
        { id: "MV05", rank: 5, title: "NHIỆM VỤ BẤT KHẢ THI: NGHIỆP BÁO CUỐI CÙNG", genre: "Hành động, Gián điệp", duration: 150, age: "T16", showing: true, poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=600&q=80", director: "Christopher McQuarrie", cast: "Tom Cruise", synopsis: "Ethan Hunt đối đầu trí tuệ nhân tạo Thực Thể.", releaseDate: "21/05/2026" },
        { id: "MV06", rank: 6, title: "CHUYỆN MA GIẢNG ĐƯỜNG - HỌC KỲ CUỐI (18+)", genre: "Kinh dị, Hài hước", duration: 112, age: "T18", showing: true, poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80", director: "Banjong Pisanthanakun", cast: "Dàn diễn viên trẻ", synopsis: "Những bí ẩn rùng rợn tại khu ký túc xá cũ vào mùa thi.", releaseDate: "15/05/2026" },
        { id: "MV07", rank: 7, title: "ĐỊA ĐẠO: MẶT TRỜI TRONG BÓNG TỐI", genre: "Lịch sử, Chiến tranh", duration: 128, age: "T16", showing: false, poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80", director: "Bùi Thạc Chuyên", cast: "Thái Hòa, Quang Tuấn", synopsis: "Cuộc chiến đấu kiên cường của đội du kích Củ Chi.", releaseDate: "04/04/2026" }
    ],
    showtimes: [],
    tickets: [],
    smtp: { configured: false, host: "smtp.gmail.com", port: 465, username: "" }
};

function ensureFallbackShowtimes() {
    if (appState.showtimes.length > 0) return;
    appState.movies.forEach(m => {
        appState.showtimes.push(
            { id: `${m.id}-ST1`, movieId: m.id, cinema: CINEMAS[0], room: "Cinema 01", time: "17:30 - 19:45", basePrice: 80000, totalSeats: 48, bookedSeats: ["C3", "B4", "F3-4"] },
            { id: `${m.id}-ST2`, movieId: m.id, cinema: CINEMAS[0], room: "Superplex 02", time: "20:00 - 22:15", basePrice: 80000, totalSeats: 48, bookedSeats: [] },
            { id: `${m.id}-ST3`, movieId: m.id, cinema: CINEMAS[1], room: "Cinema 01", time: "18:15 - 20:30", basePrice: 80000, totalSeats: 48, bookedSeats: [] },
            { id: `${m.id}-ST4`, movieId: m.id, cinema: CINEMAS[2], room: "Sweetbox 03", time: "19:00 - 21:15", basePrice: 80000, totalSeats: 48, bookedSeats: [] }
        );
    });
}

let currentUser = JSON.parse(localStorage.getItem("cs_current_user")) || null;
let currentSlide = 0;
let activeMovieTab = "showing";
let selectedMovie = null;
let selectedCinema = CINEMAS[0];
let selectedShowtime = null;
let selectedSeats = [];
let pendingQrContext = null; // { mode: 'BOOKING' | 'VIP', payload: {...}, amount: number, method: 'BANK' | 'EWALLET', memo: string }
let uploadedPosterBase64 = "";
let editedPosterBase64 = "";

// ==========================================================
// 1. ĐỒNG BỘ DỮ LIỆU VỚI BACKEND JAVA OOP
// ==========================================================
function requireLogin(actionName = "thực hiện thao tác này") {
    if (!currentUser) {
        showToast(`Vui lòng đăng nhập để ${actionName}!`, "error");
        openCustomerAuthModal("login");
        return false;
    }
    return true;
}

async function syncBackendState() {
    try {
        const query = currentUser
            ? `?username=${encodeURIComponent(currentUser.username)}&role=${encodeURIComponent(currentUser.role)}`
            : "";
        const res = await fetch(`/api/state${query}`);
        if (res.ok) {
            const data = await res.json();
            if (data && Array.isArray(data.movies)) {
                appState = data;
            }
        }
    } catch (err) {
        ensureFallbackShowtimes();
    }
    renderRoleHeaderAndNav();
    renderMovieGrid();
    if (currentUser && currentUser.role === "STAFF") renderPosWorkspace();
    if (currentUser && currentUser.role === "ADMIN") renderAdminDashboard();
}

function showToast(msg, type = "info") {
    const box = document.getElementById("toastContainer");
    const colors = {
        error: "bg-[#DA291C] text-white border-red-800",
        success: "bg-emerald-700 text-white border-emerald-900",
        info: "bg-[#231F20] text-white border-gray-700"
    };
    const div = document.createElement("div");
    div.className = `pointer-events-auto px-4 py-3 rounded-lg shadow-xl border text-xs font-bold flex items-center justify-between gap-3 ${colors[type]}`;
    div.innerHTML = `<span>${msg}</span><button onclick="this.parentElement.remove()" class="text-lg leading-none">&times;</button>`;
    box.appendChild(div);
    setTimeout(() => div.remove(), 4000);
}

function copyTextValue(text) {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    showToast("Đã sao chép: " + text, "success");
}

// ==========================================================
// 2. HEADER & NAVIGATION THEO VAI TRÒ
// ==========================================================
function renderRoleHeaderAndNav() {
    const topAuth = document.getElementById("topAuthArea");
    const internalBtn = document.getElementById("internalPortalBtn");
    const navMenu = document.getElementById("mainNavMenu");
    const tierBadge = document.getElementById("currentTierBadge");

    if (!currentUser) {
        topAuth.innerHTML = `
            <button onclick="openCustomerAuthModal('login')" class="font-bold text-[#231F20] hover:text-[#DA291C]">Đăng nhập</button>
            <span class="text-gray-300">|</span>
            <button onclick="openCustomerAuthModal('register')" class="font-bold text-[#DA291C] hover:underline">Đăng ký</button>
        `;
        internalBtn.classList.remove("hidden");
        if (tierBadge) tierBadge.innerText = "Hạng hiện tại: Khách vãng lai (Hãy đăng nhập để lưu hạng)";
    } else if (currentUser.role === "CUSTOMER") {
        const map = { NORMAL: "👤 Khách thường", STUDENT: "🎓 Sinh viên (-25%)", VIP: "👑 Thành viên VIP (-35%)" };
        topAuth.innerHTML = `
            <span class="font-bold text-[#231F20]">Xin chào, <span class="text-[#DA291C]">${currentUser.fullName}</span></span>
            <span class="px-2 py-0.5 bg-amber-100 text-amber-900 rounded font-bold text-[10px]">${map[currentUser.customerType] || "Khách thường"}</span>
            <button onclick="logoutUser()" class="text-gray-500 hover:text-[#DA291C] font-semibold underline ml-1">Đăng xuất</button>
        `;
        internalBtn.classList.remove("hidden");
        if (tierBadge) tierBadge.innerText = `Tài khoản: ${currentUser.fullName} — ${map[currentUser.customerType] || "Khách thường"}`;
    } else {
        const isAdm = currentUser.role === "ADMIN";
        topAuth.innerHTML = `
            <span class="px-2 py-0.5 ${isAdm ? 'bg-purple-700 text-white' : 'bg-amber-500 text-black'} rounded font-black text-[10px]">
                ${isAdm ? 'QUẢN TRỊ VIÊN' : 'NHÂN VIÊN POS'}
            </span>
            <span class="font-bold text-[#231F20]">${currentUser.fullName} (${currentUser.staffCode})</span>
            <button onclick="logoutUser()" class="text-[#DA291C] font-bold underline ml-1">Đăng xuất</button>
        `;
        internalBtn.classList.add("hidden");
    }

    let html = `
        <li><button onclick="openQuickBookingModal()" class="px-2 py-3.5 text-[#DA291C] hover:bg-red-50 uppercase">${currentUser && currentUser.role === "STAFF" ? "+ BÁN VÉ POS" : "MUA VÉ"}</button></li>
        <li class="text-gray-300">|</li>
        <li><button id="menu-movies" onclick="switchMainView('movies')" class="main-nav-btn px-2 py-3.5 border-b-2 border-[#DA291C] text-[#DA291C] uppercase">PHIM</button></li>
        <li class="text-gray-300">|</li>
        <li><button id="menu-cinemas" onclick="switchMainView('cinemas')" class="main-nav-btn px-2 py-3.5 border-b-2 border-transparent hover:text-[#DA291C] uppercase">RẠP CHIẾU</button></li>
        <li class="text-gray-300">|</li>
        <li><button id="menu-membership" onclick="switchMainView('membership')" class="main-nav-btn px-2 py-3.5 border-b-2 border-transparent text-amber-700 hover:text-[#DA291C] uppercase">👑 MUA VIP / THẺ SV</button></li>
        <li class="text-gray-300">|</li>
        <li><button id="menu-tickets" onclick="switchMainView('tickets')" class="main-nav-btn px-2 py-3.5 border-b-2 border-transparent hover:text-[#DA291C] uppercase">VÉ CỦA TÔI (${appState.tickets.length})</button></li>
        <li class="text-gray-300">|</li>
        <li><button onclick="openLatestETicket()" class="px-2.5 py-1.5 my-1.5 bg-[#DA291C] hover:bg-[#B51E13] text-white rounded-full text-[11px] font-black uppercase shadow-sm transition">🎫 XUẤT TRÌNH VÉ ĐIỆN TỬ</button></li>
    `;

    if (currentUser && (currentUser.role === "STAFF" || currentUser.role === "ADMIN")) {
        html += `
            <li class="text-gray-300">|</li>
            <li><button id="menu-pos" onclick="switchMainView('pos')" class="main-nav-btn px-2 py-3.5 border-b-2 border-transparent text-amber-700 hover:text-[#DA291C] uppercase">🖥️ QUẦY POS</button></li>
        `;
    }
    if (currentUser && currentUser.role === "ADMIN") {
        html += `
            <li class="text-gray-300">|</li>
            <li><button id="menu-admin" onclick="switchMainView('admin')" class="main-nav-btn px-2 py-3.5 border-b-2 border-transparent text-purple-800 hover:text-[#DA291C] uppercase">⚙️ QUẢN TRỊ ADMIN</button></li>
        `;
    }
    navMenu.innerHTML = html;
}

function switchMainView(viewName) {
    if (viewName === "tickets" && !requireLogin("xem vé của bạn")) return;
    if (viewName === "pos" && (!currentUser || (currentUser.role !== "STAFF" && currentUser.role !== "ADMIN"))) {
        showToast("Vui lòng đăng nhập Cổng Nội Bộ!", "error");
        openInternalLoginModal();
        return;
    }
    if (viewName === "admin" && (!currentUser || currentUser.role !== "ADMIN")) {
        showToast("Chỉ Quản trị viên mới được truy cập!", "error");
        openInternalLoginModal();
        return;
    }

    ["movies", "cinemas", "membership", "tickets", "pos", "admin"].forEach(v => {
        const el = document.getElementById(`view-${v}`);
        if (el) el.classList.add("hidden");
        const btn = document.getElementById(`menu-${v}`);
        if (btn) {
            btn.classList.remove("border-[#DA291C]", "text-[#DA291C]");
            btn.classList.add("border-transparent");
        }
    });

    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.remove("hidden");
    const activeBtn = document.getElementById(`menu-${viewName}`);
    if (activeBtn) {
        activeBtn.classList.add("border-[#DA291C]", "text-[#DA291C]");
        activeBtn.classList.remove("border-transparent");
    }

    if (viewName === "movies") renderMovieGrid();
    if (viewName === "tickets") renderTicketHistory();
    if (viewName === "pos") renderPosWorkspace();
    if (viewName === "admin") renderAdminDashboard();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================================
// 3. AUTHENTICATION & NÂNG CẤP VIP / XÁC THỰC SINH VIÊN
// ==========================================================
function openCustomerAuthModal(tab = "login") {
    switchCustomerAuthTab(tab);
    const m = document.getElementById("customerAuthModal");
    m.classList.remove("hidden");
    m.classList.add("flex");
}
function closeCustomerAuthModal() {
    const m = document.getElementById("customerAuthModal");
    m.classList.add("hidden");
    m.classList.remove("flex");
}
function switchCustomerAuthTab(tab) {
    const isLogin = tab === "login";
    document.getElementById("custAuthTab-login").className = isLogin
        ? "py-3 text-[#DA291C] border-b-2 border-[#DA291C] bg-red-50/40 uppercase"
        : "py-3 text-gray-500 border-b-2 border-transparent uppercase";
    document.getElementById("custAuthTab-register").className = !isLogin
        ? "py-3 text-[#DA291C] border-b-2 border-[#DA291C] bg-red-50/40 uppercase"
        : "py-3 text-gray-500 border-b-2 border-transparent uppercase";
    document.getElementById("custAuthForm-login").classList.toggle("hidden", !isLogin);
    document.getElementById("custAuthForm-register").classList.toggle("hidden", isLogin);
}
function fillCustomerDemo(u, p) {
    document.getElementById("loginCustUser").value = u;
    document.getElementById("loginCustPass").value = p;
}

async function handleCustomerLogin() {
    const username = document.getElementById("loginCustUser").value.trim();
    const password = document.getElementById("loginCustPass").value.trim();
    try {
        const res = await fetch("/api/auth/login", {
            method: "POST",
            body: new URLSearchParams({ username, password })
        });
        const data = await res.json();
        if (!data.success) {
            showToast(data.error || "Đăng nhập thất bại!", "error");
            return;
        }
        currentUser = data.user;
        localStorage.setItem("cs_current_user", JSON.stringify(currentUser));
        closeCustomerAuthModal();
        await syncBackendState();
        showToast(`Chào mừng ${currentUser.fullName}!`, "success");
    } catch (e) {
        showToast("Lỗi kết nối server Java!", "error");
    }
}

async function handleCustomerRegister() {
    const fullName = document.getElementById("regFullName").value.trim();
    const username = document.getElementById("regUsername").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value.trim();

    try {
        const res = await fetch("/api/auth/register", {
            method: "POST",
            body: new URLSearchParams({ fullName, username, phone, email, password })
        });
        const data = await res.json();
        if (!data.success) {
            showToast(data.error || "Đăng ký thất bại!", "error");
            return;
        }
        currentUser = data.user;
        localStorage.setItem("cs_current_user", JSON.stringify(currentUser));
        closeCustomerAuthModal();
        await syncBackendState();
        showToast("Đăng ký thành công (Hạng Khách thường)!", "success");
    } catch (e) {
        showToast("Lỗi kết nối server Java!", "error");
    }
}

function openInternalLoginModal() {
    const m = document.getElementById("internalLoginModal");
    m.classList.remove("hidden");
    m.classList.add("flex");
}
function closeInternalLoginModal() {
    const m = document.getElementById("internalLoginModal");
    m.classList.add("hidden");
    m.classList.remove("flex");
}
function fillInternalDemo(u, p) {
    document.getElementById("internalUser").value = u;
    document.getElementById("internalPass").value = p;
}
async function handleInternalLogin() {
    const username = document.getElementById("internalUser").value.trim();
    const password = document.getElementById("internalPass").value.trim();
    try {
        const res = await fetch("/api/auth/login", {
            method: "POST",
            body: new URLSearchParams({ username, password })
        });
        const data = await res.json();
        if (!data.success) {
            showToast(data.error || "Sai tài khoản nội bộ!", "error");
            return;
        }
        currentUser = data.user;
        localStorage.setItem("cs_current_user", JSON.stringify(currentUser));
        closeInternalLoginModal();
        await syncBackendState();
        switchMainView(currentUser.role === "ADMIN" ? "admin" : "pos");
        showToast(`Đăng nhập nội bộ thành công: ${currentUser.fullName}`, "success");
    } catch (e) {
        showToast("Lỗi kết nối server!", "error");
    }
}

async function logoutUser() {
    currentUser = null;
    localStorage.removeItem("cs_current_user");
    await syncBackendState();
    switchMainView("movies");
    showToast("Đã đăng xuất.", "info");
}

// Nâng cấp VIP (Mở QR Vietcombank / MoMo)
function buyVipMembership() {
    if (!currentUser || currentUser.role !== "CUSTOMER") {
        showToast("Vui lòng đăng nhập tài khoản Khách hàng trước khi mua gói VIP!", "error");
        openCustomerAuthModal("login");
        return;
    }
    const method = document.getElementById("vipPayMethod").value;
    openQrPaymentModal({
        mode: "VIP",
        amount: 99000,
        method: method,
        memo: `VIP ${currentUser.username.toUpperCase()}`,
        payload: { username: currentUser.username, customerType: "VIP" }
    });
}

// Xác thực Sinh viên (2 thông tin: Tên trường + MSSV)
async function verifyStudentMembership() {
    if (!currentUser || currentUser.role !== "CUSTOMER") {
        showToast("Vui lòng đăng nhập tài khoản Khách hàng trước khi xác thực Sinh viên!", "error");
        openCustomerAuthModal("login");
        return;
    }
    const schoolName = document.getElementById("verifySchoolName").value.trim();
    const studentId = document.getElementById("verifyStudentId").value.trim();
    try {
        const res = await fetch("/api/customer/upgrade", {
            method: "POST",
            body: new URLSearchParams({
                username: currentUser.username,
                customerType: "STUDENT",
                schoolName,
                studentId
            })
        });
        const data = await res.json();
        if (!data.success) {
            showToast(data.error, "error");
            return;
        }
        currentUser = data.user;
        localStorage.setItem("cs_current_user", JSON.stringify(currentUser));
        renderRoleHeaderAndNav();
        showToast("🎓 Xác thực thẻ Sinh viên thành công! Bạn được giảm 25% mọi vé.", "success");
    } catch (e) {
        showToast("Lỗi kết nối server!", "error");
    }
}

// ==========================================================
// 4. HERO SLIDER & MOVIE GRID
// ==========================================================
function renderHeroSlider() {
    const box = document.getElementById("heroSlides");
    const dots = document.getElementById("heroDots");
    if (!box) return;
    const s = HERO_BANNERS[currentSlide];
    box.innerHTML = `
        <div class="w-full h-full bg-gradient-to-r ${s.bg} flex items-center px-8 sm:px-16 text-white">
            <div class="max-w-xl space-y-3">
                <span class="inline-block px-3 py-1 bg-[#DA291C] text-[11px] font-black rounded uppercase">${s.badge}</span>
                <h2 class="text-2xl sm:text-4xl font-black leading-tight">${s.title}</h2>
                <p class="text-xs sm:text-sm text-gray-200">${s.desc}</p>
                <button onclick="openQuickBookingModal()" class="px-5 py-2.5 bg-[#DA291C] hover:bg-[#B51E13] text-white text-xs font-extrabold rounded uppercase shadow-lg">
                    ${s.cta} &rarr;
                </button>
            </div>
        </div>
    `;
    dots.innerHTML = HERO_BANNERS.map((_, i) => `
        <button onclick="currentSlide=${i};renderHeroSlider()" class="h-2.5 rounded-full transition-all ${i === currentSlide ? 'w-7 bg-[#DA291C]' : 'w-2.5 bg-white/50'}"></button>
    `).join("");
}
function nextSlide() { currentSlide = (currentSlide + 1) % HERO_BANNERS.length; renderHeroSlider(); }
function prevSlide() { currentSlide = (currentSlide - 1 + HERO_BANNERS.length) % HERO_BANNERS.length; renderHeroSlider(); }

function setMovieTab(tab) {
    activeMovieTab = tab;
    document.getElementById("tab-showing").className = tab === "showing"
        ? "text-base sm:text-xl font-black text-[#DA291C] border-b-4 border-[#DA291C] pb-2 -mb-[14px]"
        : "text-base sm:text-xl font-bold text-gray-500 border-b-4 border-transparent pb-2 -mb-[14px]";
    document.getElementById("tab-ended").className = tab === "ended"
        ? "text-base sm:text-xl font-black text-[#DA291C] border-b-4 border-[#DA291C] pb-2 -mb-[14px]"
        : "text-base sm:text-xl font-bold text-gray-500 border-b-4 border-transparent pb-2 -mb-[14px]";
    renderMovieGrid();
}

function getAgeBadgeClass(age) {
    if (age === "P") return "bg-emerald-600 text-white";
    if (age === "T13") return "bg-amber-400 text-black";
    if (age === "T16") return "bg-orange-600 text-white";
    return "bg-[#DA291C] text-white";
}

function renderMovieGrid() {
    const q = (document.getElementById("movieSearchInput").value || "").trim().toLowerCase();
    const age = document.getElementById("ageFilterSelect").value;
    const filtered = appState.movies.filter(m => {
        const matchTab = activeMovieTab === "showing" ? m.showing : !m.showing;
        const matchQ = !q || m.title.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q);
        const matchAge = age === "ALL" || m.age === age;
        return matchTab && matchQ && matchAge;
    });

    const grid = document.getElementById("movieGrid");
    if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-gray-500 font-semibold">Không tìm thấy phim phù hợp.</div>`;
        return;
    }

    grid.innerHTML = filtered.map((m, idx) => `
        <div class="poster-card bg-white rounded-lg border border-[#E5E0D8] overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col">
            <div class="relative aspect-[2/3] bg-[#181516] overflow-hidden">
                <img src="${m.poster}" alt="${m.title}" onerror="this.src='https://placehold.co/400x600/231F20/FFFFFF?text=CineStudent'" class="w-full h-full object-cover transition duration-300">
                <span class="absolute top-3 left-3 px-2 py-0.5 rounded text-xs font-black shadow ${getAgeBadgeClass(m.age)}">${m.age}</span>
                <span class="rank-number absolute bottom-2 left-3 text-5xl font-black leading-none">${idx + 1}</span>
                <div class="poster-overlay opacity-0 transition-opacity duration-200 absolute inset-0 bg-black/75 flex flex-col items-center justify-center gap-3 p-5">
                    ${m.showing
                        ? `<button onclick="openBookingModal('${m.id}')" class="w-full py-2.5 bg-[#DA291C] hover:bg-[#B51E13] text-white font-extrabold text-xs rounded uppercase shadow-lg">Đặt vé</button>`
                        : `<span class="w-full py-2 text-center bg-gray-700 text-gray-300 font-bold text-xs rounded uppercase">Đã ngừng chiếu</span>`}
                    <button onclick="openDetailModal('${m.id}')" class="w-full py-2.5 border border-white text-white hover:bg-white hover:text-black font-extrabold text-xs rounded uppercase">Chi tiết</button>
                </div>
            </div>
            <div class="p-4 flex-1 flex flex-col justify-between">
                <div>
                    <h3 onclick="openDetailModal('${m.id}')" class="font-extrabold text-sm text-[#231F20] line-clamp-2 min-h-[40px] hover:text-[#DA291C] cursor-pointer">${m.title}</h3>
                    <div class="text-xs text-gray-500 mt-1">${m.duration} phút &bull; ${m.genre}</div>
                </div>
                <div class="mt-3 pt-3 border-t border-[#E5E0D8]">
                    ${m.showing
                        ? `<button onclick="openBookingModal('${m.id}')" class="w-full py-2 bg-[#DA291C] hover:bg-[#B51E13] text-white text-xs font-extrabold rounded uppercase">Đặt vé ngay</button>`
                        : `<button disabled class="w-full py-2 bg-gray-300 text-gray-600 text-xs font-bold rounded uppercase cursor-not-allowed">Ngừng chiếu</button>`}
                </div>
            </div>
        </div>
    `).join("");
}

function openDetailModal(movieId) {
    const m = appState.movies.find(x => x.id === movieId);
    if (!m) return;
    document.getElementById("detailModalBody").innerHTML = `
        <div class="flex flex-col sm:flex-row gap-5">
            <img src="${m.poster}" class="w-40 h-60 object-cover rounded-lg shadow mx-auto sm:mx-0">
            <div class="flex-1 space-y-2 text-xs sm:text-sm">
                <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 rounded text-xs font-black ${getAgeBadgeClass(m.age)}">${m.age}</span>
                    <span class="text-xs font-bold text-[#DA291C] uppercase">${m.showing ? 'Đang chiếu' : 'Ngừng chiếu'}</span>
                </div>
                <h4 class="text-xl font-black">${m.title}</h4>
                <p><strong>Thể loại:</strong> ${m.genre}</p>
                <p><strong>Thời lượng:</strong> ${m.duration} phút</p>
                <p><strong>Đạo diễn:</strong> ${m.director}</p>
                ${m.cast ? `<p><strong>Diễn viên:</strong> ${m.cast}</p>` : ''}
                <div class="pt-1">
                    <div class="font-bold text-[#231F20] mb-0.5">Thông tin phim:</div>
                    <p class="text-gray-600 text-xs leading-relaxed bg-[#F9F6F0] p-2.5 rounded border border-[#E5E0D8]">${m.synopsis || 'Đang cập nhật thông tin phim.'}</p>
                </div>
                ${m.age === 'T18' ? `<div class="p-2 bg-amber-50 border border-amber-300 rounded text-xs text-amber-900 font-bold">🔞 Phim gắn nhãn T18: Yêu cầu xác minh CCCD đủ 18 tuổi khi đặt vé.</div>` : ''}
                <div class="pt-2 flex gap-2">
                    ${m.showing ? `<button onclick="closeDetailModal();openBookingModal('${m.id}')" class="px-5 py-2 bg-[#DA291C] text-white font-extrabold text-xs rounded uppercase">Đặt vé ngay</button>` : ''}
                    <button onclick="closeDetailModal()" class="px-4 py-2 border rounded text-xs font-bold">Đóng</button>
                </div>
            </div>
        </div>
    `;
    const modal = document.getElementById("detailModal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}
function closeDetailModal() {
    const modal = document.getElementById("detailModal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

// ==========================================================
// 5. ĐẶT VÉ, SƠ ĐỒ GHẾ (80K/120K/250K GỘP ĐÔI) & CCCD T18
// ==========================================================
function openQuickBookingModal() {
    if (!requireLogin("đặt vé")) return;
    const m = appState.movies.find(x => x.showing);
    if (m) openBookingModal(m.id);
}

function openBookingModal(movieId) {
    if (!requireLogin("đặt vé")) return;
    const m = appState.movies.find(x => x.id === movieId);
    if (!m || !m.showing) {
        showToast("Phim này đã ngừng chiếu!", "error");
        return;
    }
    selectedMovie = m;
    selectedSeats = [];
    selectedCinema = CINEMAS[0];

    document.getElementById("modalMovieTitle").innerText = m.title;
    document.getElementById("bookingModeBadge").innerText = (currentUser && currentUser.role === "STAFF") ? "BÁN VÉ POS" : "ĐẶT VÉ TRỰC TUYẾN";

    if (currentUser && currentUser.role === "CUSTOMER") {
        document.getElementById("custName").value = currentUser.fullName;
        document.getElementById("custPhone").value = currentUser.phone;
        document.getElementById("custEmail").value = currentUser.email || "";
        document.getElementById("custType").value = currentUser.customerType || "NORMAL";
        document.getElementById("bookSchoolName").value = currentUser.schoolName || "";
        document.getElementById("bookStudentId").value = currentUser.studentId || "";
        document.getElementById("bookCccd").value = currentUser.cccd || "";
    }

    // Hiện khung xác minh CCCD nếu phim T18
    const adultBox = document.getElementById("adultVerifyBox");
    if (m.age === "T18") {
        adultBox.classList.remove("hidden");
    } else {
        adultBox.classList.add("hidden");
    }

    onBookingTierChange();
    renderCinemaAndShowtimes();

    const modal = document.getElementById("bookingModal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeBookingModal() {
    const modal = document.getElementById("bookingModal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

function onBookingTierChange() {
    const tier = document.getElementById("custType").value;
    const svBox = document.getElementById("studentVerifyBox");
    if (tier === "STUDENT") {
        svBox.classList.remove("hidden");
    } else {
        svBox.classList.add("hidden");
    }
    updateCheckoutSummary();
}

function onPayMethodChange() {
    const checked = document.querySelector('input[name="payMethod"]:checked');
    const method = checked ? checked.value : "BANK";
    document.getElementById("bankQrInlineInfo").classList.toggle("hidden", method !== "BANK");
    document.getElementById("momoQrInlineInfo").classList.toggle("hidden", method !== "EWALLET");
}

function previewAdultAge() {
    const dobVal = document.getElementById("bookBirthDate").value;
    const badge = document.getElementById("calculatedAgeBadge");
    if (!dobVal) {
        badge.innerText = "Chưa nhập";
        return;
    }
    const dob = new Date(dobVal);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;

    if (age >= 18) {
        badge.innerText = `✅ ${age} tuổi (Đủ điều kiện)`;
        badge.className = "px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-bold text-[11px]";
    } else {
        badge.innerText = `❌ ${age} tuổi (Chưa đủ 18+)`;
        badge.className = "px-2 py-0.5 bg-red-100 text-[#DA291C] rounded font-bold text-[11px]";
    }
}

function renderCinemaAndShowtimes() {
    document.getElementById("cinemaSelector").innerHTML = CINEMAS.map(c => `
        <button onclick="selectedCinema='${c}';selectedSeats=[];renderCinemaAndShowtimes()"
                class="px-3 py-1.5 rounded text-xs font-bold border ${c === selectedCinema ? 'bg-[#231F20] text-white border-[#231F20]' : 'bg-white text-gray-700 border-[#E5E0D8]'}">
            ${c}
        </button>
    `).join("");

    const list = appState.showtimes.filter(s => s.movieId === selectedMovie.id && s.cinema === selectedCinema);
    if (list.length === 0) {
        selectedShowtime = null;
        document.getElementById("showtimeSelector").innerHTML = `<div class="col-span-full text-xs text-gray-500">Chưa có suất chiếu.</div>`;
        document.getElementById("seatMapContainer").innerHTML = "";
        updateCheckoutSummary();
        return;
    }

    if (!selectedShowtime || selectedShowtime.cinema !== selectedCinema || !list.some(s => s.id === selectedShowtime.id)) {
        selectedShowtime = list[0];
    }

    document.getElementById("showtimeSelector").innerHTML = list.map(st => {
        const bookedCount = (st.bookedSeats || []).length;
        const remain = 48 - bookedCount;
        const active = selectedShowtime && selectedShowtime.id === st.id;
        return `
            <button onclick="selectedShowtime=appState.showtimes.find(x=>x.id==='${st.id}');selectedSeats=[];renderCinemaAndShowtimes()"
                    class="p-2.5 rounded border text-left ${active ? 'border-[#DA291C] bg-red-50' : 'border-[#E5E0D8] bg-white'}">
                <div class="font-black text-xs text-[#231F20]">${st.time}</div>
                <div class="text-[11px] text-gray-500 mt-0.5">${st.room} &bull; Còn <strong>${remain}/48</strong> ghế</div>
            </button>
        `;
    }).join("");

    renderSeatMap();
    updateCheckoutSummary();
}

// Sơ đồ 48 ghế: Hàng A-B Thường (80k), Hàng C-E trung tâm VIP (120k), Hàng F-G gộp 2 ghế thành 1 ghế đôi (250k) - KHÔNG có dòng chữ hồng
function renderSeatMap() {
    if (!selectedShowtime) return;
    document.getElementById("roomBadge").innerText = `${selectedShowtime.room} | Thường 80k • VIP 120k • Đôi 250k`;

    const bookedList = selectedShowtime.bookedSeats || [];
    const container = document.getElementById("seatMapContainer");
    const normalVipRows = ["A", "B", "C", "D", "E"];
    let html = "";

    for (let r = 0; r < normalVipRows.length; r++) {
        const row = normalVipRows[r];
        html += `<div class="flex items-center gap-1.5">`;
        html += `<span class="w-5 text-xs font-extrabold text-gray-500">${row}</span>`;
        for (let c = 1; c <= 8; c++) {
            const code = `${row}${c}`;
            const isVip = (r >= 2 && c >= 3 && c <= 6);
            const seatType = isVip ? "VIP" : "NORMAL";
            const basePrice = isVip ? 120000 : 80000;
            const css = isVip ? "seat-vip" : "seat-normal";
            const isBooked = bookedList.includes(code);
            const isSelected = selectedSeats.some(s => s.code === code);
            const aisle = c === 4 ? "mr-3" : "";

            html += `
                <button type="button" ${isBooked ? 'disabled' : `onclick="toggleSeat('${code}', '${seatType}', ${basePrice})"`}
                        class="seat-btn w-8 h-8 sm:w-9 sm:h-9 rounded text-[11px] font-extrabold flex items-center justify-center ${aisle} ${css} ${isBooked ? 'seat-booked' : ''} ${isSelected ? 'seat-selected' : ''}">
                    ${isBooked ? 'X' : code}
                </button>
            `;
        }
        html += `<span class="w-5 text-xs font-extrabold text-gray-500 text-right">${row}</span>`;
        html += `</div>`;
    }

    // 2 hàng cao nhất (F, G): Ghế đôi gộp 2 ghế thành 1 ghế đôi lớn (250.000đ) — liền mạch ngay dưới hàng E
    const coupleRows = ["F", "G"];
    const pairs = ["1-2", "3-4", "5-6", "7-8"];
    for (const row of coupleRows) {
        html += `<div class="flex items-center gap-1.5">`;
        html += `<span class="w-5 text-xs font-extrabold text-pink-700">${row}</span>`;
        for (let p = 0; p < pairs.length; p++) {
            const code = `${row}${pairs[p]}`;
            const isBooked = bookedList.includes(code);
            const isSelected = selectedSeats.some(s => s.code === code);
            const aisle = p === 1 ? "mr-3" : "";

            html += `
                <button type="button" ${isBooked ? 'disabled' : `onclick="toggleSeat('${code}', 'COUPLE', 250000)"`}
                        class="seat-btn w-[70px] sm:w-[78px] h-8 sm:h-9 rounded text-[11px] font-extrabold flex items-center justify-center ${aisle} seat-couple ${isBooked ? 'seat-booked' : ''} ${isSelected ? 'seat-selected' : ''}">
                    ${isBooked ? 'ĐÃ ĐẶT' : '♥ ' + code}
                </button>
            `;
        }
        html += `<span class="w-5 text-xs font-extrabold text-pink-700 text-right">${row}</span>`;
        html += `</div>`;
    }

    container.innerHTML = html;
}

function toggleSeat(code, seatType, basePrice) {
    const bookedList = selectedShowtime.bookedSeats || [];
    if (bookedList.includes(code)) {
        showToast(`Ghế ${code} đã được đặt trước!`, "error");
        return;
    }
    const idx = selectedSeats.findIndex(s => s.code === code);
    if (idx > -1) {
        selectedSeats.splice(idx, 1);
    } else {
        selectedSeats.push({ code, seatType, basePrice });
    }
    renderSeatMap();
    updateCheckoutSummary();
}

function calculateDiscountedPrice(basePrice, tier) {
    if (tier === "STUDENT") return basePrice * 0.75; // Giảm 25%
    if (tier === "VIP") return basePrice * 0.65;     // Giảm 35%
    return basePrice;
}

function updateCheckoutSummary() {
    if (!selectedShowtime) return;
    const tier = document.getElementById("custType").value;
    const labels = {
        NORMAL: "Giá chuẩn (80k / 120k / 250k)",
        STUDENT: "Ưu đãi Sinh viên (-25%)",
        VIP: "Ưu đãi Thành viên VIP (-35%)"
    };
    document.getElementById("sumTime").innerText = `${selectedShowtime.time} (${selectedShowtime.room})`;
    document.getElementById("sumPolicy").innerText = labels[tier];

    if (selectedSeats.length === 0) {
        document.getElementById("sumSeats").innerText = "Chưa chọn";
        document.getElementById("sumTotal").innerText = "0 đ";
        return;
    }
    document.getElementById("sumSeats").innerText = selectedSeats.map(s => s.code).join(", ");
    const total = selectedSeats.reduce((acc, s) => acc + calculateDiscountedPrice(s.basePrice, tier), 0);
    document.getElementById("sumTotal").innerText = `${total.toLocaleString("vi-VN")} đ`;
}

// Kiểm tra hợp lệ & Mở modal quét mã QR (Vietcombank / MoMo)
function startQrCheckoutForBooking() {
    if (!requireLogin("đặt vé và thanh toán")) return;
    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const email = document.getElementById("custEmail").value.trim();
    const tier = document.getElementById("custType").value;
    const schoolName = document.getElementById("bookSchoolName").value.trim();
    const studentId = document.getElementById("bookStudentId").value.trim();
    const birthDate = document.getElementById("bookBirthDate").value;
    const cccd = document.getElementById("bookCccd").value.trim();
    const payMethod = document.querySelector('input[name="payMethod"]:checked').value;

    if (!selectedShowtime || selectedSeats.length === 0) {
        showToast("Vui lòng chọn ít nhất 1 ghế ngồi!", "error");
        return;
    }
    if (!name || !phone) {
        showToast("Vui lòng nhập đầy đủ Họ tên và Số điện thoại!", "error");
        return;
    }
    if (tier === "STUDENT" && (!schoolName || !studentId)) {
        showToast("Ưu đãi Sinh viên yêu cầu nhập đủ 1. Tên trường và 2. Mã số sinh viên!", "error");
        return;
    }
    if (selectedMovie.age === "T18") {
        if (!/^\d{12}$/.test(cccd) || !birthDate || !document.getElementById("bookAgeConfirm").checked) {
            showToast("Phim T18 yêu cầu nhập Ngày sinh, Số CCCD (12 số) và tích cam kết đủ 18 tuổi!", "error");
            return;
        }
        const dob = new Date(birthDate);
        const today = new Date();
        let age = today.getFullYear() - dob.getFullYear();
        if (today.getMonth() < dob.getMonth() || (today.getMonth() === dob.getMonth() && today.getDate() < dob.getDate())) age--;
        if (age < 18) {
            showToast(`Khách hàng mới ${age} tuổi — chưa đủ 18 tuổi xem phim T18!`, "error");
            return;
        }
    }

    const total = selectedSeats.reduce((acc, s) => acc + calculateDiscountedPrice(s.basePrice, tier), 0);
    const issuedBy = (currentUser && currentUser.role === "STAFF") ? `Quầy POS (${currentUser.fullName})` : "Online Web";

    openQrPaymentModal({
        mode: "BOOKING",
        amount: total,
        method: payMethod,
        memo: `VE ${selectedMovie.id} ${selectedSeats.map(s => s.code).join(" ")}`,
        payload: {
            username: currentUser.username,
            name, phone, email,
            customerType: tier,
            schoolName, studentId, birthDate, cccd,
            showtimeId: selectedShowtime.id,
            seats: selectedSeats.map(s => s.code).join(","),
            payment: payMethod,
            issuedBy
        }
    });
}

// ==========================================================
// 6. MODAL QUÉT MÃ QR CÁ NHÂN (VIETCOMBANK & MOMO)
// ==========================================================
function openQrPaymentModal(ctx) {
    pendingQrContext = ctx;
    document.getElementById("qrAmountDisplay").innerText = `${ctx.amount.toLocaleString("vi-VN")} đ`;
    document.getElementById("qrMemoDisplay").innerText = ctx.memo;

    const bankCard = document.getElementById("qrCardBank");
    const momoCard = document.getElementById("qrCardMomo");

    if (ctx.method === "EWALLET") {
        bankCard.classList.add("hidden");
        momoCard.classList.remove("hidden");
        const momoQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent("2|99|PSP2633417600000235|VU DUC TRUNG|vuductrung1602@gmail.com|0|0|" + ctx.amount + "|" + ctx.memo)}`;
        document.getElementById("momoQrImg").src = momoQrUrl;
    } else {
        momoCard.classList.add("hidden");
        bankCard.classList.remove("hidden");
        const vcbUrl = `https://img.vietqr.io/image/VCB-1046694211-compact2.png?amount=${Math.round(ctx.amount)}&addInfo=${encodeURIComponent(ctx.memo)}&accountName=${encodeURIComponent("VU DUC TRUNG")}`;
        document.getElementById("vcbQrImg").src = vcbUrl;
    }

    const modal = document.getElementById("qrPaymentModal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeQrModal() {
    const modal = document.getElementById("qrPaymentModal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

async function finalizeQrPayment() {
    if (!requireLogin("thanh toán")) return;
    if (!pendingQrContext) return;
    const btn = document.getElementById("confirmQrPaidBtn");
    btn.disabled = true;
    btn.innerText = "⏳ Đang xác nhận & xuất vé điện tử...";

    try {
        if (pendingQrContext.mode === "VIP") {
            const res = await fetch("/api/customer/upgrade", {
                method: "POST",
                body: new URLSearchParams(pendingQrContext.payload)
            });
            const data = await res.json();
            if (!data.success) {
                showToast(data.error, "error");
            } else {
                currentUser = data.user;
                localStorage.setItem("cs_current_user", JSON.stringify(currentUser));
                renderRoleHeaderAndNav();
                closeQrModal();
                showToast("👑 Thanh toán thành công! Đã kích hoạt gói Thành viên VIP (-35%).", "success");
            }
        } else {
            const res = await fetch("/api/book", {
                method: "POST",
                body: new URLSearchParams(pendingQrContext.payload)
            });
            const data = await res.json();
            if (!data.success) {
                showToast(data.error || "Lỗi đặt vé!", "error");
            } else {
                selectedSeats = [];
                closeQrModal();
                closeBookingModal();
                await syncBackendState();
                showToast("✅ Đặt vé thành công! Đang mở Thẻ Vé Điện Tử...", "success");
                openETicketPass(data.ticketIds);
            }
        }
    } catch (err) {
        showToast("Lỗi kết nối server Java!", "error");
    } finally {
        btn.disabled = false;
        btn.innerText = "✅ TÔI ĐÃ CHUYỂN KHOẢN XONG";
    }
}

// ==========================================================
// XUẤT TRÌNH VÉ ĐIỆN TỬ (E-TICKET BOARDING PASS)
// ==========================================================
function openLatestETicket() {
    if (!requireLogin("xem vé điện tử")) return;
    if (!appState.tickets || appState.tickets.length === 0) {
        showToast("Hiện chưa có vé nào để xuất trình! Hãy đặt vé trước.", "info");
        return;
    }
    openETicketPass(appState.tickets[0].ticketId);
}

function openETicketPass(ticketIdsCsv) {
    const ids = String(ticketIdsCsv).split(",").map(s => s.trim()).filter(Boolean);
    const matched = appState.tickets.filter(t => ids.includes(t.ticketId));
    if (matched.length === 0) {
        showToast("Không tìm thấy thông tin vé điện tử!", "error");
        return;
    }

    const first = matched[0];
    const allCodes = matched.map(t => t.ticketId).join(" | ");
    const allSeats = matched.map(t => `${t.seatCode} (${t.seatType})`).join(", ");
    const totalPaid = matched.reduce((sum, t) => sum + Number(t.price || 0), 0);
    const qrPayload = `CINESTUDENT|${allCodes}|${first.movieTitle}|${first.room}|${first.time}|SEATS:${matched.map(t => t.seatCode).join("-")}`;
    const qrImgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrPayload)}`;

    document.getElementById("eTicketPassBody").innerHTML = `
        <div class="bg-white rounded-2xl border-2 border-dashed border-gray-300 overflow-hidden shadow-sm">
            <!-- Header Status -->
            <div class="bg-[#DA291C] text-white px-4 py-2.5 flex items-center justify-between">
                <span class="font-black text-[11px] uppercase tracking-wider">THẺ VÀO RẠP ĐIỆN TỬ</span>
                <span class="px-2 py-0.5 bg-white text-[#DA291C] rounded font-black text-[10px]">
                    ${first.checkedIn ? "✓ ĐÃ SOÁT VÉ" : "● HỢP LỆ VÀO RẠP"}
                </span>
            </div>

            <!-- Movie & Showtime Info -->
            <div class="p-4 space-y-2.5">
                <div class="flex items-start justify-between gap-2">
                    <h4 class="font-black text-base text-[#231F20] leading-snug">${first.movieTitle}</h4>
                    <span class="px-2 py-0.5 rounded font-black text-[11px] shrink-0 ${getAgeBadgeClass(first.ageRating || 'P')}">${first.ageRating || 'P'}</span>
                </div>

                <div class="grid grid-cols-2 gap-2 bg-[#F9F6F0] p-3 rounded-xl border border-[#E5E0D8]">
                    <div>
                        <div class="text-[10px] text-gray-500 font-bold uppercase">Cụm Rạp</div>
                        <div class="font-extrabold text-[#231F20] mt-0.5">${first.cinema}</div>
                    </div>
                    <div>
                        <div class="text-[10px] text-gray-500 font-bold uppercase">Phòng &amp; Giờ Chiếu</div>
                        <div class="font-extrabold text-[#DA291C] mt-0.5">${first.room} &bull; ${first.time}</div>
                    </div>
                    <div>
                        <div class="text-[10px] text-gray-500 font-bold uppercase">Ghế Ngồi</div>
                        <div class="font-black text-sm text-[#DA291C] mt-0.5">${allSeats}</div>
                    </div>
                    <div>
                        <div class="text-[10px] text-gray-500 font-bold uppercase">Tổng Thanh Toán</div>
                        <div class="font-black text-sm text-emerald-700 mt-0.5">${totalPaid.toLocaleString("vi-VN")} đ</div>
                    </div>
                </div>

                <div class="space-y-1 text-[11px] text-gray-700 pt-1">
                    <div><strong>Khách hàng:</strong> ${first.customerName} (${first.phone}) — <strong>${first.customerType}</strong></div>
                    ${first.schoolName ? `<div class="text-blue-800 font-semibold">🎓 Trường / MSSV: ${first.schoolName} - ${first.studentId}</div>` : ""}
                    ${first.cccd ? `<div class="text-amber-800 font-semibold">🔞 Xác minh 18+ (CCCD): ${first.cccd}</div>` : ""}
                    <div><strong>Thanh toán:</strong> ${first.paymentMethod}</div>
                </div>

                <!-- Scannable QR Code -->
                <div class="pt-3 mt-2 border-t border-dashed border-gray-300 text-center">
                    <img src="${qrImgUrl}" alt="QR Vé Điện Tử" class="w-40 h-40 mx-auto p-2 bg-white border border-gray-200 rounded-xl shadow-sm">
                    <div class="font-mono font-black text-sm text-[#231F20] tracking-widest mt-2">${allCodes}</div>
                    <div class="text-[10px] text-gray-500 mt-0.5">Đưa mã QR này cho nhân viên tại cửa phòng chiếu để Check-in</div>
                </div>
            </div>
        </div>
    `;

    const modal = document.getElementById("eTicketPassModal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeETicketPassModal() {
    const modal = document.getElementById("eTicketPassModal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

// ==========================================================
// 7. LỊCH SỬ VÉ, QUẦY POS & QUẢN TRỊ ADMIN
// ==========================================================
function renderTicketHistory() {
    const box = document.getElementById("ticketHistoryContainer");
    if (!currentUser) {
        box.innerHTML = `<div class="p-10 text-center text-gray-500 text-sm">Vui lòng đăng nhập để xem vé của bạn.</div>`;
        return;
    }
    if (appState.tickets.length === 0) {
        box.innerHTML = `<div class="p-10 text-center text-gray-500 text-sm">Chưa có vé nào được đặt.</div>`;
        return;
    }
    box.innerHTML = `
        <table class="w-full text-left border-collapse text-xs">
            <thead>
                <tr class="bg-[#231F20] text-white">
                    <th class="p-3">Mã Vé</th>
                    <th class="p-3">Khách Hàng</th>
                    <th class="p-3">Phim &amp; Suất</th>
                    <th class="p-3">Ghế</th>
                    <th class="p-3">Giá Vé</th>
                    <th class="p-3">Thanh Toán</th>
                    <th class="p-3">Xuất Trình Vé</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-[#E5E0D8]">
                ${appState.tickets.map(t => `
                    <tr class="hover:bg-[#F9F6F0]">
                        <td class="p-3 font-black text-[#DA291C]">${t.ticketId}</td>
                        <td class="p-3">
                            <div class="font-bold">${t.customerName} (${t.customerType})</div>
                            <div class="text-gray-500">${t.phone}</div>
                            ${t.schoolName ? `<div class="text-[11px] text-blue-700">🎓 ${t.schoolName} - ${t.studentId}</div>` : ""}
                            ${t.cccd ? `<div class="text-[11px] text-amber-800">🔞 CCCD: ${t.cccd}</div>` : ""}
                        </td>
                        <td class="p-3">
                            <div class="font-bold">${t.movieTitle}</div>
                            <div class="text-gray-500">${t.cinema} (${t.room}) | ${t.time}</div>
                        </td>
                        <td class="p-3 font-black">${t.seatCode}</td>
                        <td class="p-3 font-black text-[#DA291C]">${Number(t.finalPrice || t.price).toLocaleString("vi-VN")} đ</td>
                        <td class="p-3"><span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">${t.paymentMethod}</span></td>
                        <td class="p-3">
                            <button onclick="openETicketPass('${t.ticketId}')"
                                    class="px-3 py-1.5 bg-[#DA291C] hover:bg-[#B51E13] text-white font-extrabold rounded shadow-sm transition">
                                🎫 Xuất trình vé
                            </button>
                        </td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;
}

function renderPosWorkspace() {
    if (currentUser) {
        document.getElementById("posStaffInfo").innerText = `Nhân viên: ${currentUser.fullName} (${currentUser.staffCode})`;
    }
    const paidCount = appState.tickets.filter(t => t.paymentStatus === "PAID").length;
    const checkedCount = appState.tickets.filter(t => t.checkedIn).length;
    document.getElementById("posStatTotalTickets").innerText = `${appState.tickets.length} vé`;
    document.getElementById("posStatPaid").innerText = `${paidCount} vé`;
    document.getElementById("posStatCheckedIn").innerText = `${checkedCount} vé`;

    const q = (document.getElementById("posSearchInput").value || "").trim().toLowerCase();
    const list = appState.tickets.filter(t => !q || t.ticketId.toLowerCase().includes(q) || t.phone.includes(q));

    document.getElementById("posTicketTableContainer").innerHTML = `
        <table class="w-full text-left border-collapse text-xs">
            <thead>
                <tr class="bg-[#231F20] text-white">
                    <th class="p-3">Mã Vé</th>
                    <th class="p-3">Khách Hàng</th>
                    <th class="p-3">Phim / Suất</th>
                    <th class="p-3">Ghế</th>
                    <th class="p-3">Thanh Toán</th>
                    <th class="p-3">Check-In</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-[#E5E0D8]">
                ${list.map(t => `
                    <tr>
                        <td class="p-3 font-black text-[#DA291C]">${t.ticketId}</td>
                        <td class="p-3"><strong>${t.customerName}</strong><br>${t.phone}</td>
                        <td class="p-3"><strong>${t.movieTitle}</strong><br>${t.room} | ${t.time}</td>
                        <td class="p-3 font-black">${t.seatCode}</td>
                        <td class="p-3"><span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">${t.paymentMethod}</span></td>
                        <td class="p-3">
                            ${t.checkedIn
                                ? `<span class="px-2 py-1 bg-blue-100 text-blue-800 font-bold rounded">✓ Đã Check-in</span>`
                                : `<button onclick="posDoCheckIn('${t.ticketId}')" class="px-3 py-1 bg-[#231F20] hover:bg-[#DA291C] text-white font-bold rounded">In vé &amp; Check-in</button>`}
                        </td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;
}

async function posDoCheckIn(ticketId) {
    const res = await fetch("/api/pos/checkin", { method: "POST", body: new URLSearchParams({ ticketId }) });
    const data = await res.json();
    if (data.success) {
        await syncBackendState();
        showToast(`Đã Check-in vé ${ticketId}!`, "success");
    } else {
        showToast(data.error, "error");
    }
}

function renderAdminDashboard() {
    if (currentUser) {
        document.getElementById("adminInfoBanner").innerText = `Quản trị viên: ${currentUser.fullName} (${currentUser.staffCode}) — Tự động lưu dữ liệu khi khởi động lại`;
    }
    const rev = appState.tickets.reduce((sum, t) => sum + Number(t.price || 0), 0);
    document.getElementById("adminKpiRevenue").innerText = `${rev.toLocaleString("vi-VN")} đ`;
    document.getElementById("adminKpiTickets").innerText = `${appState.tickets.length} vé`;
    document.getElementById("adminKpiMovies").innerText = `${appState.movies.filter(m => m.showing).length}/${appState.movies.length} phim`;
    document.getElementById("adminKpiShowtimes").innerText = `${appState.showtimes.length} suất`;

    // 1. Movies table
    document.getElementById("adminMovieTableContainer").innerHTML = `
        <table class="w-full text-left border-collapse text-xs">
            <thead>
                <tr class="bg-[#231F20] text-white">
                    <th class="p-3">Mã Phim</th>
                    <th class="p-3">Tên Phim &amp; Thông Tin</th>
                    <th class="p-3">Thể Loại</th>
                    <th class="p-3">Thời Lượng</th>
                    <th class="p-3">Độ Tuổi</th>
                    <th class="p-3">Trạng Thái</th>
                    <th class="p-3">Thao Tác</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-[#E5E0D8]">
                ${appState.movies.map(m => `
                    <tr class="hover:bg-[#F9F6F0]">
                        <td class="p-3 font-black">${m.id}</td>
                        <td class="p-3 max-w-[260px]">
                            <div class="font-bold text-[#231F20]">${m.title}</div>
                            <div class="text-[11px] text-gray-500 line-clamp-1 mt-0.5">${m.synopsis || ""}</div>
                        </td>
                        <td class="p-3 text-gray-600">${m.genre}</td>
                        <td class="p-3">${m.duration} phút</td>
                        <td class="p-3"><span class="px-2 py-0.5 rounded font-black text-[11px] ${getAgeBadgeClass(m.age)}">${m.age}</span></td>
                        <td class="p-3">
                            ${m.showing
                                ? `<span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">Đang chiếu</span>`
                                : `<span class="px-2 py-0.5 bg-gray-200 text-gray-700 font-bold rounded">Ngừng chiếu</span>`}
                        </td>
                        <td class="p-3 space-x-1 whitespace-nowrap">
                            <button onclick="openAdminEditMovieModal('${m.id}')" class="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded">
                                ✏️ Sửa
                            </button>
                            <button onclick="adminToggleMovie('${m.id}')" class="px-2.5 py-1 bg-[#231F20] hover:bg-[#DA291C] text-white font-bold rounded">
                                ${m.showing ? "Ngừng chiếu" : "Mở chiếu"}
                            </button>
                            <button onclick="adminDeleteMovie('${m.id}')" class="px-2.5 py-1 bg-red-100 hover:bg-[#DA291C] text-[#DA291C] hover:text-white font-bold rounded">
                                Xóa
                            </button>
                        </td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;

    const stSelect = document.getElementById("admStMovie");
    if (stSelect) {
        stSelect.innerHTML = appState.movies.map(m => `<option value="${m.id}">${m.id} - ${m.title}</option>`).join("");
    }

    // 2. Showtimes table
    document.getElementById("adminShowtimeTableContainer").innerHTML = `
        <table class="w-full text-left border-collapse text-xs">
            <thead>
                <tr class="bg-[#231F20] text-white">
                    <th class="p-3">Mã Suất</th>
                    <th class="p-3">Phim</th>
                    <th class="p-3">Rạp / Phòng</th>
                    <th class="p-3">Giờ Chiếu</th>
                    <th class="p-3">Đã Đặt</th>
                    <th class="p-3">Xóa</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-[#E5E0D8]">
                ${appState.showtimes.map(s => {
                    const mov = appState.movies.find(x => x.id === s.movieId);
                    const booked = (s.bookedSeats || []).length;
                    return `
                        <tr class="hover:bg-[#F9F6F0]">
                            <td class="p-3 font-black">${s.id}</td>
                            <td class="p-3 font-bold">${mov ? mov.title : s.movieId}</td>
                            <td class="p-3">${s.cinema} - ${s.room}</td>
                            <td class="p-3 font-bold text-[#DA291C]">${s.time}</td>
                            <td class="p-3 font-bold">${booked}/48 ghế</td>
                            <td class="p-3"><button onclick="adminDeleteShowtime('${s.id}')" class="text-[#DA291C] font-bold underline">Xóa</button></td>
                        </tr>
                    `;
                }).join("")}
            </tbody>
        </table>
    `;

    // 3. Transactions table (Với nút Xuất trình vé & Xóa vé lưu vĩnh viễn)
    document.getElementById("adminTransactionsContainer").innerHTML = `
        <table class="w-full text-left border-collapse text-xs">
            <thead>
                <tr class="bg-[#231F20] text-white">
                    <th class="p-3">Mã Vé</th>
                    <th class="p-3">Khách Hàng</th>
                    <th class="p-3">Phim &amp; Suất</th>
                    <th class="p-3">Ghế</th>
                    <th class="p-3">Giá Vé</th>
                    <th class="p-3">Kênh Bán</th>
                    <th class="p-3">Thao Tác</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-[#E5E0D8]">
                ${appState.tickets.length === 0
                    ? `<tr><td colspan="7" class="p-6 text-center text-gray-500">Chưa có vé nào trong hệ thống.</td></tr>`
                    : appState.tickets.map(t => `
                        <tr class="hover:bg-[#F9F6F0]">
                            <td class="p-3 font-black text-[#DA291C]">${t.ticketId}</td>
                            <td class="p-3">
                                <div class="font-bold">${t.customerName} (${t.customerType})</div>
                                <div class="text-gray-500">${t.phone}</div>
                            </td>
                            <td class="p-3">
                                <div class="font-bold">${t.movieTitle}</div>
                                <div class="text-gray-500">${t.room} | ${t.time}</div>
                            </td>
                            <td class="p-3 font-black">${t.seatCode}</td>
                            <td class="p-3 font-black text-[#DA291C]">${Number(t.price || 0).toLocaleString("vi-VN")} đ</td>
                            <td class="p-3 text-gray-600">${t.issuedBy}</td>
                            <td class="p-3 space-x-1.5">
                                <button onclick="openETicketPass('${t.ticketId}')" class="px-2.5 py-1 bg-[#231F20] text-white font-bold rounded">🎫 Vé</button>
                                <button onclick="adminDeleteTicket('${t.ticketId}')" class="px-2.5 py-1 bg-red-100 hover:bg-[#DA291C] text-[#DA291C] hover:text-white font-bold rounded transition">🗑️ Xóa vé</button>
                            </td>
                        </tr>
                    `).join("")}
            </tbody>
        </table>
    `;
}

function switchAdminTab(tab) {
    ["movies", "showtimes", "transactions"].forEach(t => {
        document.getElementById(`adminPanel-${t}`).classList.add("hidden");
        document.getElementById(`adminTab-${t}`).className = "px-4 py-2.5 font-extrabold text-xs sm:text-sm bg-white text-gray-600 rounded-t-lg border border-b-0 border-[#E5E0D8] uppercase";
    });
    document.getElementById(`adminPanel-${tab}`).classList.remove("hidden");
    document.getElementById(`adminTab-${tab}`).className = "px-4 py-2.5 font-extrabold text-xs sm:text-sm bg-[#231F20] text-white rounded-t-lg uppercase";
}

function previewPosterUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        uploadedPosterBase64 = e.target.result;
        document.getElementById("admPosterPreview").src = uploadedPosterBase64;
    };
    reader.readAsDataURL(file);
}

function previewEditPosterUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        editedPosterBase64 = e.target.result;
        document.getElementById("editMoviePosterPreview").src = editedPosterBase64;
    };
    reader.readAsDataURL(file);
}

function openAdminEditMovieModal(movieId) {
    const m = appState.movies.find(x => x.id === movieId);
    if (!m) return;
    editedPosterBase64 = "";
    document.getElementById("editMovieId").value = m.id;
    document.getElementById("editMovieCodeBadge").innerText = m.id;
    document.getElementById("editMoviePosterPreview").src = m.poster;
    document.getElementById("editMovieTitle").value = m.title;
    document.getElementById("editMovieGenre").value = m.genre;
    document.getElementById("editMovieDuration").value = m.duration;
    document.getElementById("editMovieAge").value = m.age;
    document.getElementById("editMovieShowing").value = String(m.showing);
    document.getElementById("editMovieDirector").value = m.director || "";
    document.getElementById("editMovieCast").value = m.cast || "";
    document.getElementById("editMovieSynopsis").value = m.synopsis || "";

    const modal = document.getElementById("adminEditMovieModal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

function closeAdminEditMovieModal() {
    const modal = document.getElementById("adminEditMovieModal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

async function adminSaveEditedMovie() {
    const movieId = document.getElementById("editMovieId").value;
    const title = document.getElementById("editMovieTitle").value.trim();
    const genre = document.getElementById("editMovieGenre").value.trim();
    const duration = document.getElementById("editMovieDuration").value;
    const age = document.getElementById("editMovieAge").value;
    const showing = document.getElementById("editMovieShowing").value;
    const director = document.getElementById("editMovieDirector").value.trim();
    const cast = document.getElementById("editMovieCast").value.trim();
    const synopsis = document.getElementById("editMovieSynopsis").value.trim();

    const res = await fetch("/api/admin/movies/update", {
        method: "POST",
        body: new URLSearchParams({
            movieId, title, genre, duration, age, showing, director, cast, synopsis,
            posterData: editedPosterBase64
        })
    });
    const data = await res.json();
    if (data.success) {
        closeAdminEditMovieModal();
        await syncBackendState();
        showToast("✅ Đã cập nhật thông tin phim và lưu dữ liệu!", "success");
    } else {
        showToast(data.error || "Không thể cập nhật phim!", "error");
    }
}

async function adminAddMovie() {
    const title = document.getElementById("admTitle").value.trim();
    const genre = document.getElementById("admGenre").value.trim();
    const duration = document.getElementById("admDuration").value;
    const age = document.getElementById("admAge").value;
    const showing = document.getElementById("admShowing").value;
    const director = document.getElementById("admDirector").value.trim();
    const synopsis = document.getElementById("admSynopsis").value.trim();

    const res = await fetch("/api/admin/movies/add", {
        method: "POST",
        body: new URLSearchParams({
            title, genre, duration, age, showing, director, synopsis,
            posterData: uploadedPosterBase64
        })
    });
    const data = await res.json();
    if (data.success) {
        document.getElementById("admTitle").value = "";
        document.getElementById("admGenre").value = "";
        document.getElementById("admDirector").value = "";
        document.getElementById("admSynopsis").value = "";
        uploadedPosterBase64 = "";
        await syncBackendState();
        showToast("Đã thêm phim mới thành công!", "success");
    } else {
        showToast(data.error, "error");
    }
}

async function adminToggleMovie(movieId) {
    await fetch("/api/admin/movies/toggle", { method: "POST", body: new URLSearchParams({ movieId }) });
    await syncBackendState();
    showToast("Đã cập nhật trạng thái phim.", "info");
}

async function adminDeleteMovie(movieId) {
    await fetch("/api/admin/movies/delete", { method: "POST", body: new URLSearchParams({ movieId }) });
    await syncBackendState();
    showToast("Đã xóa phim.", "info");
}

async function adminAddShowtime() {
    const movieId = document.getElementById("admStMovie").value;
    const cinema = document.getElementById("admStCinema").value;
    const room = document.getElementById("admStRoom").value;
    const startTime = document.getElementById("admStStart").value;
    const endTime = document.getElementById("admStEnd").value;

    const res = await fetch("/api/admin/showtimes/add", {
        method: "POST",
        body: new URLSearchParams({ movieId, cinema, room, startTime, endTime, basePrice: "80000" })
    });
    const data = await res.json();
    if (data.success) {
        await syncBackendState();
        showToast("Đã thêm suất chiếu mới!", "success");
    } else {
        showToast(data.error, "error");
    }
}

async function adminDeleteShowtime(showtimeId) {
    await fetch("/api/admin/showtimes/delete", { method: "POST", body: new URLSearchParams({ showtimeId }) });
    await syncBackendState();
    showToast("Đã xóa suất chiếu.", "info");
}

async function adminDeleteTicket(ticketId) {
    const res = await fetch("/api/admin/tickets/delete", {
        method: "POST",
        body: new URLSearchParams({ ticketId })
    });
    const data = await res.json();
    if (data.success) {
        await syncBackendState();
        showToast(`🗑️ Đã xóa vé ${ticketId}, mở lại ghế trống và lưu dữ liệu!`, "success");
    } else {
        showToast(data.error || "Không thể xóa vé!", "error");
    }
}

async function adminResetSystem() {
    await fetch("/api/admin/reset", { method: "POST" });
    await syncBackendState();
    showToast("Đã khôi phục dữ liệu hệ thống về mặc định!", "info");
}

// ==========================================================
// 8. TRỢ LÝ ẢO AI HỎI ĐÁP LỊCH CHIẾU & GIÁ VÉ
// ==========================================================
function toggleGeminiChat() {
    const w = document.getElementById("geminiChatWindow");
    w.classList.toggle("hidden");
    w.classList.toggle("flex");
}
function sendQuickPrompt(txt) {
    document.getElementById("geminiChatInput").value = txt;
    handleGeminiChatSubmit(new Event("submit"));
}
function handleGeminiChatSubmit(e) {
    e.preventDefault();
    const inp = document.getElementById("geminiChatInput");
    const q = inp.value.trim();
    if (!q) return;
    inp.value = "";

    const box = document.getElementById("geminiChatMessages");
    box.insertAdjacentHTML("beforeend", `<div class="flex justify-end"><div class="bg-[#DA291C] text-white rounded-xl px-3 py-2 max-w-[80%]">${q}</div></div>`);

    const low = q.toLowerCase();
    let reply = "";
    if (low.includes("giá") || low.includes("sinh viên") || low.includes("vip") || low.includes("đôi")) {
        reply = "💰 <strong>Bảng giá vé CineStudent (chưa giảm):</strong><br>• Ghế Thường (A-B): <strong>80.000đ</strong><br>• Ghế VIP trung tâm (C-E): <strong>120.000đ</strong><br>• Ghế Đôi gộp 2 ghế (F-G): <strong>250.000đ</strong><br><br>🎁 <strong>Ưu đãi:</strong><br>• 🎓 Sinh viên (nhập Tên trường + MSSV): <strong>Giảm 25%</strong> (còn 60k / 90k / 187.5k).<br>• 👑 Thành viên VIP: <strong>Giảm 35%</strong> (còn 52k / 78k / 162.5k).";
    } else {
        const showingList = appState.movies.filter(m => m.showing).map(m => `• <strong>${m.title}</strong> (${m.age} - ${m.duration}p)`).join("<br>");
        reply = `🎬 <strong>Danh sách phim đang chiếu tại CineStudent:</strong><br>${showingList}<br><br>👉 Bạn bấm nút <strong>Đặt vé</strong> trên phim muốn xem để chọn suất chiếu và thanh toán qua VietQR / MoMo nhé!`;
    }

    box.insertAdjacentHTML("beforeend", `<div class="bg-white border border-[#E5E0D8] rounded-xl p-3 max-w-[85%] shadow-sm leading-relaxed">${reply}</div>`);
    box.scrollTop = box.scrollHeight;
}

window.onload = function () {
    renderHeroSlider();
    syncBackendState();
};
