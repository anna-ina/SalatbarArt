# SalatbarArt — Statisches Portfolio (GitHub Pages)

Minimalistisches Portfolio für das Künstlerkollektiv **SalatbarArt** mit
**Vue.js 3 (Vite)** — ohne Backend, ohne Datenbank. Inhalte liegen als
Markdown-Dateien im Repository und werden beim Build eingebunden.

---

## Schnellstart

```bash
npm install
npm run dev       # http://localhost:5173
npm run lint      # ESLint (Vue 3 Standards)
npm run build     # Produktions-Build nach dist/
```

## Inhalte pflegen

- **Werk anlegen/ändern:** `content/artworks/<slug>.md` (Vorlage: bestehende Datei kopieren)
- **Künstler:in:** `content/artists/<slug>.md`
- **Kategorien:** `content/categories.md` (`slug | Name` pro Zeile)
- **Bilder:** `public/uploads/artworks/` — beliebige Web-Formate: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.svg`.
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
public/uploads/artworks/ ← Bilddateien
src/
  App.vue
  components/            ← NavBar, HeroSection, ArtworkGallery,
                           ArtworkLightbox, CollectiveSection, SiteFooter
  composables/
    usePortfolioContent.js  ← Markdown-Parser + Datenquellen
    useScrollReveal.js
  styles/main.css
```

## Build per Docker (wenn Windows-Native-Module blockiert sind)

```bash
docker compose run --rm build     # Produktion: erzeugt dist/
docker compose run --rm lint      # ESLint-Check
docker compose up dev             # Dev-Server auf http://localhost:5173
```

Die `node_modules` liegen in einem Docker-Volume und werden pro Projekt-Ordner
über einen Bind-Mount gespiegelt — auf Windows keine Permission-Probleme,
solange du im Projektordner bist.

> Wichtig: In `vite.config.js` darf der Dev-Server nur mit `--host 0.0.0.0`
> gestartet werden, damit er vom Host aus erreichbar ist (steht im compose-File).
