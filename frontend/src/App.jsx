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

    // HTML
    return (
      <div>
        <h1>NextSound</h1>
        <div id="searchBox">
            <input type="text" placeholder="Search.."/>
            <p>Artist</p>
            <select>
                <option>Select</option>
                <option>Kanye West</option>
            </select>
        </div>

        <div className="songCard">
            {songs.map(song => (
                <div key={song.id} className="songCard">
                    <h3>{song.title}</h3>
                    <p>{song.artist} - {song.album}</p>
                </div>
            ))}
        </div>
      </div>
  )
};

export default App;