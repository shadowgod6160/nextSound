package ch.bbw.backend.model;

import jakarta.persistence.*;

@Entity
public class Song {
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    private String title;
    private String album;
    private String artist;
    private String genre;
    private String mood;
    private String energy;
    private String language;
    @Column(name = "release_year")
    private String releaseYear;
    private Integer bpm;
    private Integer popularity;
    private String imageUrl;
    private String youtubeUrl;

}
