package model;

public class Customer extends User {
    private CustomerType customerType;
    private String schoolName;
    private String studentId;
    private String cccd;

    public Customer(String id, String username, String password, String fullName, String phone, String email, CustomerType customerType) {
        super(id, username, password, fullName, phone, email, UserRole.CUSTOMER);
        this.customerType = customerType;
        this.schoolName = "";
        this.studentId = "";
        this.cccd = "";
    }

    @Override
    public String getRoleDescription() {
        return "Khách hàng (" + customerType.getLabel() + ")";
    }

    public CustomerType getCustomerType() { return customerType; }
    public void setCustomerType(CustomerType customerType) { this.customerType = customerType; }
    public String getSchoolName() { return schoolName; }
    public void setSchoolName(String schoolName) { this.schoolName = schoolName; }
    public String getStudentId() { return studentId; }
    public void setStudentId(String studentId) { this.studentId = studentId; }
    public String getCccd() { return cccd; }
    public void setCccd(String cccd) { this.cccd = cccd; }
}
