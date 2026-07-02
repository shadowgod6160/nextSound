# NextSound

Musik-Entdeckungs- und Empfehlungs-Webapp. Songs nach Stimmung, Energie, Genre und Sprache filtern. Empfehlungen basierend auf gelikten Songs erhalten. Songs liken, suchen, Vorschau auf YouTube abspielen.

## Tech Stack

- Frontend: React (Vite)
- Backend: Spring Boot
- Datenbank: H2 (In-Memory)

## Wie man die App startet

### Backend

1. Projekt in IntelliJ öffnen
2. Auf den Start-Button oben klicken, oder folgenden Befehl ausführen:
```
mvn spring-boot:run
```
Backend läuft auf `http://localhost:8080`

### Frontend

1. Terminal im `frontend`-Ordner öffnen
2. Folgende Befehle ausführen:
```
npm install
npm run dev
```
Frontend läuft auf `http://localhost:5173`

Hinweis: Backend muss zuerst laufen, das Frontend lädt beim Start Daten davon.

## Funktionen

- Songs nach Titel, Künstler oder Album suchen
- Nach Stimmung, Energie, Genre, Sprache filtern
- Songs liken (Herz-Icon)
- Nur gelikte Songs anzeigen
- Auf einen Song klicken für 5 Empfehlungen basierend auf Ähnlichkeit bei Stimmung, Genre und Energie
- Play-Button führt zu einer YouTube-Suche für den Song

## Daten

Songdaten (ca. 180 Songs) werden beim Backend-Start aus `data.sql` geladen. Da H2 in-memory läuft, werden alle Daten bei jedem Neustart zurückgesetzt.