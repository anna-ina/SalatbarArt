# SalatbarArt — Statisches Portfolio (GitHub Pages)

Minimalistisches Portfolio für das Künstlerkollektiv **SalatbarArt** mit
**Vue.js 3 (Vite)**
---

## Schnellstart

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Inhalte pflegen

- **Werk anlegen/ändern:** `content/artworks/<slug>.md` (Vorlage: bestehende Datei kopieren)
- **Künstler:in:** `content/artists/<slug>.md`
- **Kategorien:** `content/categories.md` (`slug | Name` pro Zeile)
- **Bilder:** `uploads/artworks/` — beliebige Web-Formate: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.svg`.
  Das `image:`-Feld in der `.md`-Datei muss nur exakt zum Dateinamen passen
  (z. B. `image: /uploads/artworks/mein-werk.png`). Keine Konvertierung nötig —
  der Browser zeigt alle genannten Formate nativ an.
  Tipp: `.webp` ist am kleinsten bei gleicher Qualität; `.png` für Transparent-Hintergründe.

Jeder Push auf `main` deployed automatisch über GitHub Actions.

## Deploy (GitHub Pages)

1. Repo → **Settings → Pages → Source: "GitHub Actions"**
2. `base` in `vite.config.js` muss zum Repo-Namen passen (`/salatbarart/`).
   Eigene Domain → `base: '/'`.

## Struktur

```
content/                 ← Markdown-Inhalte (Front Matter + Text)
uploads/artworks/        ← Bilddateien
src/
  App.vue                ← Layout: Kollektiv, Künstlerprofile, Rechtstexte
  data/legal.js          ← Impressum- und Datenschutz-Inhalte (hier pflegen!)
  components/
    NavBar.vue
    CollectiveSection.vue   ← „Was ist SalatbarArt?" (grüner Block)
    ArtistProfile.vue       ← Künstlerprofil + Karussell (max. 5 Bilder)
    WaveTransition.vue      ← weicher Farbübergang zwischen Sektionen
    SiteFooter.vue          ← Kontakt-Block + Fusszeile
    LegalPage.vue           ← Impressum / Datenschutz
    ArtworkLightbox.vue     ← Bildschirmgroße Werkansicht (Klick auf Bild)
  composables/
    usePortfolioContent.js  ← Markdown-Parser + Datenquellen
    useScrollReveal.js      ← Scroll-Einblendungen
    useHashRoute.js         ← Mini-Router (#/impressum, #/datenschutz)
  styles/main.css
```

## Design-System

- **Farben:** Token in `main.css` (`--color-green: #336540`, `--color-bg: #e9dfb9`,
  `--color-orange: #e4a133` …). Wellen-Übergänge nutzen dieselben Werte.
- **Schriften:** Syne (Display), Inter (Text), JetBrains Mono (Meta).
- **Font-Größen:** Nur 4 Stufen als Tokens (`--fs-xs` bis `--fs-lg`)
- **Layout:** Abwechselnde Künstlerprofile (grün/creme + Text/Bild-Wechsel),
  Welle als weicher Übergang, Vollbild-Blöcke für große Bilder.
- **Karussell:** Pfeile, Punkte, Tastatur (←/→), sanfter Größenwechsel
  zwischen Bildformaten, Klick aufs Bild → Lightbox.
- **Rechtstexte:** `#/impressum` und `#/datenschutz` — Inhalte in `src/data/legal.js`.

## Build per Docker (wenn Windows-Native-Module blockiert sind)

```bash
docker compose run --rm build
docker compose run --rm lint
docker compose up dev
```

Die `node_modules` liegen in einem Docker-Volume und werden pro Projekt-Ordner
über einen Bind-Mount gespiegelt — auf Windows keine Permission-Probleme,
solange du im Projektordner bist.

> Wichtig: In `vite.config.js` darf der Dev-Server nur mit `--host 0.0.0.0`
> gestartet werden, damit er vom Host aus erreichbar ist (steht im compose-File).
> Die `develop.watch`-Abschnitte in `docker-compose.yml` synchronisieren
> `src/`, `content/` und `index.html` automatisch in den Container —
> Änderungen am Host sind sofort im Dev-Server sichtbar.
