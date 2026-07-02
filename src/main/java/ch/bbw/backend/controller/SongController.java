package ch.bbw.backend.controller;

import ch.bbw.backend.model.Song;
import ch.bbw.backend.repository.SongRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/songs")

public class SongController {

    @Autowired
    private SongRepository songRepository;

    @GetMapping
    public List<Song> getAll() {
        return songRepository.findAll();
    }

    @PostMapping
    public Song create(@RequestBody Song song) {
        return songRepository.save(song);
    }

    @PutMapping("/{id}")
    public Song update(@PathVariable Long id, @RequestBody Song song) {
        song.setId(id);
        return songRepository.save(song);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        songRepository.deleteById(id);
    }
}
