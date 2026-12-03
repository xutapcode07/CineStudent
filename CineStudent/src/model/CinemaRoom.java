package model;

public class CinemaRoom {
    private String roomId;
    private String roomName;
    private String cinemaName;
    private int capacity;

    public CinemaRoom(String roomId, String roomName, String cinemaName, int capacity) {
        this.roomId = roomId;
        this.roomName = roomName;
        this.cinemaName = cinemaName;
        this.capacity = capacity;
    }

    public String getRoomId() { return roomId; }
    public String getRoomName() { return roomName; }
    public String getCinemaName() { return cinemaName; }
    public int getCapacity() { return capacity; }
}
