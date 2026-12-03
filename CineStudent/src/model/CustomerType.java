package model;

public enum CustomerType {
    NORMAL("Khách thường"),
    STUDENT("Sinh viên"),
    VIP("Thành viên VIP");

    private final String label;

    CustomerType(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
