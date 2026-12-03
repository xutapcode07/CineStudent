package model;

public class Movie {
    private String movieId;
    private String title;
    private String genre;
    private int duration;
    private String ageRating;
    private boolean showing;
    private String posterUrl;
    private String director;
    private String cast;
    private String synopsis;
    private String releaseDate;

    public Movie(String movieId, String title, String genre, int duration, String ageRating,
                 boolean showing, String posterUrl, String director, String cast, String synopsis, String releaseDate) {
        this.movieId = movieId;
        this.title = title;
        this.genre = genre;
        this.duration = duration;
        this.ageRating = ageRating;
        this.showing = showing;
        this.posterUrl = posterUrl;
        this.director = director;
        this.cast = cast;
        this.synopsis = synopsis;
        this.releaseDate = releaseDate;
    }

    public String getMovieId() { return movieId; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getGenre() { return genre; }
    public void setGenre(String genre) { this.genre = genre; }
    public int getDuration() { return duration; }
    public void setDuration(int duration) { this.duration = duration; }
    public String getAgeRating() { return ageRating; }
    public void setAgeRating(String ageRating) { this.ageRating = ageRating; }
    public boolean isShowing() { return showing; }
    public void setShowing(boolean showing) { this.showing = showing; }
    public String getPosterUrl() { return posterUrl; }
    public void setPosterUrl(String posterUrl) { this.posterUrl = posterUrl; }
    public String getDirector() { return director; }
    public void setDirector(String director) { this.director = director; }
    public String getCast() { return cast; }
    public void setCast(String cast) { this.cast = cast; }
    public String getSynopsis() { return synopsis; }
    public void setSynopsis(String synopsis) { this.synopsis = synopsis; }
    public String getReleaseDate() { return releaseDate; }
    public void setReleaseDate(String releaseDate) { this.releaseDate = releaseDate; }
}
