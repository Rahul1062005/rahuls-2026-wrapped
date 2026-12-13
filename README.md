# Rahul's 2026 Wrapped

A personal Year in Review web app for **2026**, built to archive first-time watches and playthroughs across **Movies, Series, Anime, and Games**.

> **Core Rule:** No rewatched movies, rewatched shows, or replayed games appear here—every entry is a first-time 2026 experience.

---

## Features

- **Direct Editorial Home Screen:** Opens straight to the archive with a cursor-reactive dot-grid background (`InteractiveBackground.jsx`) and left-aligned category tabs (**Movies**, **Series**, **Anime**, **Games**).
- **Interactive Category Cycling:** Click the centered category heading (`Movies →`) to jump straight to the next category, or use the sticky category tab bar.
- **Collapsible, Color-Coded Sub-Sections:**
  - **Best of 2026** *(Sky Blue)* — Standout releases that premiered in 2026.
  - **Best Watched in 2026** *(Emerald — displayed as **Best Played in 2026** for Games)* — Older titles experienced for the first time in 2026.
  - **In Theatres** *(Amber Gold — Movies only)* — Every film watched in cinemas in 2026.
  - **Worst of 2026** *(Coral-Rose)* — The biggest misses and disappointments of the year.
  - Empty sub-sections (`[]`) auto-hide automatically.
- **Dedicated Title Detail Pages (`/title/:id`):** Clicking any poster card opens a full page featuring its poster, release year, director/studio, runtime/format, tags, synopsis, **Cast & Credits**, **More in Section**, and a **Trailer Window** with a YouTube Play button.
- **Trailer Theater Dialog + Fallback:** Clicking play on the Trailer Window opens an embedded YouTube theater dialog (`TrailerModal.jsx`) along with an **Open on YouTube** link in case a studio disables embedding.
- **Settings & Rules Drawer:** Accessible from the top-right gear icon (`InfoModal.jsx`), featuring:
  - **Dark Mode** *(default)* and **Light Mode** toggle.
  - **4 Background Palettes:** *Warm Umber* (default), *Velvet Burgundy*, *Forest Pine*, and *Charcoal Plum*.
  - Full archive rules & section breakdown.
- **Self-Contained Local Posters:** Poster assets are stored locally under `public/posters/` so cards load reliably without external CDN rate-limiting.

---

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (animations & collapsible transitions)
- **React Router** (`BrowserRouter` + `vercel.json` SPA rewrites)
- **Lucide React** (icons)

---

## Project Structure

```text
Wrapped 2026/
├── index.html
├── package.json
├── vercel.json                        # SPA rewrite rules for Vercel deployment
├── vite.config.js
├── public/
│   └── posters/                       # Local poster images (/posters/<id>.jpg|png)
└── src/
    ├── App.jsx                        # Routes (/ and /title/:id) & section expand state
    ├── index.css                      # Typography & color palette CSS variables
    ├── main.jsx
    ├── context/
    │   └── ThemeContext.jsx           # Dark/Light mode & background palette persistence
    ├── data/
    │   └── wrappedData.js             # Single source of truth for all categories & titles
    ├── utils/
    │   └── youtube.js                 # YouTube URL parser for embeds & thumbnails
    ├── components/
    │   ├── CategoryNav.jsx            # Sticky category tabs with animated underline
    │   ├── HeroHeader.jsx             # Top masthead, Settings trigger, and hero intro
    │   ├── InfoModal.jsx              # Slide-over Settings, Theme & Rules dossier drawer
    │   ├── InteractiveBackground.jsx  # Cursor-reactive dot-grid canvas
    │   ├── MediaSection.jsx           # Collapsible open-ended section bar + poster grid
    │   ├── PosterCard.jsx             # 2:3 poster tile with pop-out hover state
    │   └── TrailerModal.jsx           # Embedded YouTube trailer dialog + fallback link
    └── pages/
        ├── HomePage.jsx               # Main wrapped landing view
        └── TitleDetailPage.jsx        # Dedicated page for each movie/series/anime/game
```

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Rahul1062005/rahuls-2026-wrapped.git
cd rahuls-2026-wrapped

# 2. Install dependencies
npm install

# 3. Start the Vite dev server
npm run dev

# 4. Create a production build (outputs to dist/)
npm run build
```

---

## Customizing Content

All entries live in [`src/data/wrappedData.js`](src/data/wrappedData.js). Each item follows this structure:

```js
{
  id: 'movies-best-1',
  title: 'The Odyssey',
  releaseYear: 2026,
  category: 'Movies',
  section: 'bestOf2026',
  posterUrl: '/posters/movies-best-1.jpg', // Local path in public/posters/ or external image URL
  directorOrCreator: 'Christopher Nolan',
  runtimeOrFormat: '2h 55m · IMAX 70mm',
  synopsis: '...',
  trailerUrl: 'https://www.youtube.com/watch?v=...',
  tags: ['Epic', 'Adventure'],
  cast: [
    { name: 'Matt Damon', role: 'Odysseus' },
  ],
}
```

- Set any sub-section array to `[]` to hide that section automatically.
- Leave `posterUrl: ''` to display the built-in editorial slot card.

---

## Deploying to Vercel

This project includes [`vercel.json`](vercel.json) so direct routes like `/title/movies-best-1` work on page refresh.

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New → Project** and import `Rahul1062005/rahuls-2026-wrapped`.
3. Confirm the auto-detected settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.
