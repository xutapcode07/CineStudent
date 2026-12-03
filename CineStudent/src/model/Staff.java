package model;

public class Staff extends User {
    private String staffCode;
    private String branch;

    public Staff(String id, String username, String password, String fullName, String phone, String email, UserRole role, String staffCode, String branch) {
        super(id, username, password, fullName, phone, email, role);
        this.staffCode = staffCode;
        this.branch = branch;
    }

    @Override
    public String getRoleDescription() {
        return (getRole() == UserRole.ADMIN ? "Quản trị viên" : "Nhân viên POS") + " - " + staffCode;
    }

    public String getStaffCode() { return staffCode; }
    public void setStaffCode(String staffCode) { this.staffCode = staffCode; }
    public String getBranch() { return branch; }
    public void setBranch(String branch) { this.branch = branch; }
}
