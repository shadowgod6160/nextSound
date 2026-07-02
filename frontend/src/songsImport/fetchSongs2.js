import { songs } from "./songs2.js";
import fs from "fs";

const API_KEY = "08b924d26a7efe3610342be28473e614";
const results = [];

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const normalize = text =>
    String(text || "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

const fetchJson = async url => {
    const res = await fetch(url);

    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
    }

    return res.json();
};

const getSpecificAlbum = async (artist, album) => {
    const url =
        `https://ws.audioscrobbler.com/2.0/` +
        `?method=album.getInfo` +
        `&api_key=${API_KEY}` +
        `&artist=${encodeURIComponent(artist)}` +
        `&album=${encodeURIComponent(album)}` +
        `&autocorrect=1` +
        `&format=json`;

    const data = await fetchJson(url);
    return data.album || null;
};

const findAlbumContainingSong = async (artist, track) => {
    const albumsUrl =
        `https://ws.audioscrobbler.com/2.0/` +
        `?method=artist.getTopAlbums` +
        `&api_key=${API_KEY}` +
        `&artist=${encodeURIComponent(artist)}` +
        `&limit=50` +
        `&autocorrect=1` +
        `&format=json`;

    const albumsData = await fetchJson(albumsUrl);
    const albums = albumsData.topalbums?.album || [];

    for (const albumResult of albums) {
        try {
            const album = await getSpecificAlbum(artist, albumResult.name);

            if (!album) {
                continue;
            }

            let albumTracks = album.tracks?.track || [];

            if (!Array.isArray(albumTracks)) {
                albumTracks = [albumTracks];
            }

            const matchingTrack = albumTracks.find(albumTrack =>
                normalize(albumTrack.name) === normalize(track)
            );

            if (matchingTrack) {
                return album;
            }
        } catch (error) {
            console.log(
                `Could not check album ${albumResult.name}:`,
                error.message
            );
        }

        await sleep(100);
    }

    return null;
};

const getTrackInfo = async song => {
    const url =
        `https://ws.audioscrobbler.com/2.0/` +
        `?method=track.getInfo` +
        `&api_key=${API_KEY}` +
        `&artist=${encodeURIComponent(song.artist)}` +
        `&track=${encodeURIComponent(song.track)}` +
        `&autocorrect=1` +
        `&format=json`;

    const data = await fetchJson(url);
    return data.track || null;
};

const run = async () => {
    for (const song of songs) {
        try {
            // Use the specific album if given, otherwise search for it.
            const album = song.album
                ? await getSpecificAlbum(song.artist, song.album)
                : await findAlbumContainingSong(song.artist, song.track);

            const track = await getTrackInfo(song);

            if (!track) {
                console.log(
                    `No data for ${song.artist} - ${song.track}`
                );

                continue;
            }

            const imageUrl =
                album?.image?.find(
                    image => image.size === "extralarge"
                )?.["#text"] || "";

            const releaseYear =
                album?.releasedate
                    ?.trim()
                    .match(/\d{4}/)?.[0] || "";

            results.push({
                title: track.name,
                artist: track.artist?.name || song.artist,
                album: album?.name || "",
                imageUrl,
                genre:
                    track.toptags?.tag?.find(
                        tag => !/^\d{4}$/.test(tag.name)
                    )?.name || "",
                releaseYear
            });

            console.log(
                `Fetched: ${track.name} — ${album?.name || "album not found"}`
            );
        } catch (error) {
            console.log(
                `Error fetching ${song.artist} - ${song.track}:`,
                error.message
            );
        }

        await sleep(300);
    }

    fs.writeFileSync(
        "songs.json",
        JSON.stringify(results, null, 2)
    );

    console.log(`Saved ${results.length} songs to songs.json`);
};

run();