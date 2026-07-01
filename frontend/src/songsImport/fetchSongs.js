import { songs } from './songs.js';
import fs from "fs";

const API_KEY = "08b924d26a7efe3610342be28473e614";
const results = [];

const run = async () => {
    for (const song of songs) {
        const url = `https://ws.audioscrobbler.com/2.0/?method=track.getInfo&api_key=${API_KEY}&artist=${encodeURIComponent(song.artist)}&track=${encodeURIComponent(song.track)}&format=json`;

        try {
            const res = await fetch(url);
            const data = await res.json();
            const t = data.track;

            if (!t) {
                console.log(`No data for ${song.artist} - ${song.track}`);
                continue;
            }

            results.push({
                title: t.name,
                artist: t.artist?.name,
                album: t.album?.title || "",
                imageUrl: t.album?.image?.find(i => i.size === "extralarge")?.["#text"] || "",
                genre: t.toptags?.tag?.find(tag => !/^\d{4}$/.test(tag.name))?.name || "",
                releaseYear: t.wiki?.published ? t.wiki.published.split(",")[0].split(" ").pop() : ""
            });

            console.log(`Fetched: ${t.name}`);
        } catch (err) {
            console.log(`Error fetching ${song.artist} - ${song.track}:`, err.message);
        }

        await new Promise(r => setTimeout(r, 300));
    }

    console.log(JSON.stringify(results, null, 2));

    console.log(JSON.stringify(results, null, 2));
    fs.writeFileSync("songs.json", JSON.stringify(results, null, 2));
    console.log("Saved to songs.json");
};

run();