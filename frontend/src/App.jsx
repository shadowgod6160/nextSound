import './App.css'
import {useState, useEffect } from 'react';

const App = () => {

    // JavaScript
    const [songs, setSongs] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8080/songs")
            .then(res => res.json())
            .then(data => setSongs(shuffle(data)));
    }, []);

    const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

    const [search, setSearch] = useState('');
    const [mood, setMood] = useState('');
    const [energy, setEnergy] = useState('');
    const [genre, setGenre] = useState('');
    const [language, setLanguage] = useState('');
    const [showLikedOnly, setShowLikedOnly] = useState(false);

    const [selectedSong, setSelectedSong] = useState(null);

    const filtered = songs.filter(song =>
        (!search ||
            song.title.toLowerCase().includes(search.toLowerCase()) ||
            song.artist.toLowerCase().includes(search.toLowerCase()) ||
            song.album.toLowerCase().includes(search.toLowerCase())) &&
        (!genre || song.genre.toLowerCase().replace(/[-\s]/g, '') === genre.toLowerCase().replace(/[-\s]/g, '')) &&
        (!mood || song.mood === mood) &&
        (!energy || song.energy === energy) &&
        (!language || song.language === language) &&
        (!showLikedOnly || song.liked)
    );

    const getRecommendations = (song) => {
        return songs
            .filter(s => s.id !== song.id)
            .map(s => ({
                ...s,
                score: (s.mood === song.mood ? 1 : 0) +
                    (s.genre === song.genre ? 1 : 0) +
                    (s.energy === song.energy ? 1 : 0)
            }))
            .filter(s => s.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);
    };

    // HTML
    return (
        <div id="appLayout">
            <div id="leftPanel">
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
                    <button onClick={() => setShowLikedOnly(!showLikedOnly)}>
                        {showLikedOnly ? 'Show All' : 'Show Liked ♥'}
                    </button>
                </div>
                <div id="songBox">
                    {filtered.map(song => (
                        <div key={song.id} className="songCard" onClick={() => setSelectedSong(song)}>
                            {song.imageUrl && <img src={song.imageUrl} alt={song.title} className="albumCover" />}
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
                            <button onClick={(e) => {
                                e.stopPropagation();
                                fetch(`http://localhost:8080/songs/${song.id}`, {
                                    method: 'PUT',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ ...song, liked: !song.liked })
                                })
                                    .then(res => res.json())
                                    .then(updated => {
                                        setSongs(prev => prev.map(s => s.id === updated.id ? updated : s));
                                    });
                            }}>
                                {song.liked ? '♥' : '♡'}
                            </button>
                            <a
                            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(song.artist + ' ' + song.title)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            >
                            ▶
                            </a>
                        </div>
                    ))}
                </div>
            </div>

            <div id="rightPanel">
                {selectedSong ? (
                    <>
                        <h2>Because you liked</h2>
                        <p id="selectedTitle">{selectedSong.title}</p>
                        {getRecommendations(selectedSong).map(song => (
                            <div key={song.id} className="songCard" onClick={() => setSelectedSong(song)}>
                                {song.imageUrl && <img src={song.imageUrl} alt={song.title} className="albumCover" />}
                                <div className="songInfo">
                                    <h3>{song.title}</h3>
                                    <p>{song.artist} - {song.album}</p>
                                </div>
                                <div className="songTags">
                                    <span>{song.energy}</span>
                                    <span>{song.genre}</span>
                                    <span>{song.mood}</span>
                                </div>
                                <button onClick={(e) => {
                                    e.stopPropagation();
                                    fetch(`http://localhost:8080/songs/${song.id}`, {
                                        method: 'PUT',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({ ...song, liked: !song.liked })
                                    })
                                        .then(res => res.json())
                                        .then(updated => {
                                            setSongs(prev => prev.map(s => s.id === updated.id ? updated : s));
                                        });
                                }}>
                                    {song.liked ? '♥' : '♡'}
                                </button>
                                <a
                                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(song.artist + ' ' + song.title)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                >
                                ▶
                                </a>
                            </div>
                        ))}
                    </>
                ) : (
                    <p id="placeholder">Click a song to get recommendations</p>
                )}
            </div>
        </div>
    )
};

export default App;