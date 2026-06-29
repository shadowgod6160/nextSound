import './App.css'
import {useState, useEffect } from 'react';

const App = () => {

    // JavaScript
    const [songs, setSongs] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8080/songs")
            .then(res => res.json())
            .then(data => setSongs(data));
    }, []);

    const [search, setSearch] = useState('');
    const [mood, setMood] = useState('');
    const [energy, setEnergy] = useState('');
    const [genre, setGenre] = useState('');
    const [language, setLanguage] = useState('');

    const filtered = songs.filter(song =>
        (!search || song.title.toLowerCase().includes(search.toLowerCase())) &&
        (!mood || song.mood === mood) &&
        (!energy || song.energy === energy) &&
        (!genre || song.genre === genre) &&
        (!language || song.language === language)
    );

    // HTML
    return (
      <div>
        <h1>NextSound</h1>
          <div id="searchBox">
              <input type="text" placeholder="Search.." value={search} onChange={e => setSearch(e.target.value)}/>

              <select value={mood} onChange={e => setMood(e.target.value)}>
                  <option value="">All Moods</option>
                  <option>dark</option>
                  <option>melancholic</option>
                  <option>chill</option>
                  <option>happy</option>
                  <option>aggressive</option>
                  <option>romantic</option>
                  <option>motivational</option>
              </select>

              <select value={energy} onChange={e => setEnergy(e.target.value)}>
                  <option value="">All Energy</option>
                  <option>low</option>
                  <option>medium</option>
                  <option>high</option>
              </select>

              <select value={genre} onChange={e => setGenre(e.target.value)}>
                  <option value="">All Genres</option>
                  <option>Hip Hop</option>
                  <option>R&B</option>
                  <option>Pop</option>
                  <option>Rock</option>
                  <option>Reggaeton</option>
              </select>

              <select value={language} onChange={e => setLanguage(e.target.value)}>
                  <option value="">All Languages</option>
                  <option>English</option>
                  <option>Spanish</option>
                  <option>German</option>
              </select>

              <button>Search</button>
          </div>

          <div id="songBox">
              {filtered.map(song => (
                  <div key={song.id} className="songCard">
                      <div className="songInfo">
                          <h3>{song.title}</h3>
                          <p>{song.artist} - {song.album}</p>
                      </div>
                      <div className="songTags">
                          <span>{song.energy}</span>
                          <span>{song.genre}</span>
                          <span>{song.mood}</span>
                          <span>{song.releaseYear}</span>
                      </div>
                  </div>
              ))}
          </div>
      </div>
  )
};

export default App;