const App = () => {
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

        <div id="songBox">
          songs
        </div>
      </div>
  )
};

export default App;