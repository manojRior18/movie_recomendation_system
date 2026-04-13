# 🎬 CineSearch — React Movie Search App

A sleek movie search app built with React + Vite, powered by the OMDB API and Claude AI for insights.

## Features

- 🔍 Search movies, series & episodes
- 🎴 Movie cards with posters, year & type
- 📄 Full detail pages — plot, cast, director, ratings, box office
- 📊 Visual rating bars (IMDb, Rotten Tomatoes, Metacritic)
- 🤖 AI Insight powered by Claude (Anthropic API)
- ⭐ Favourites — save and manage your watchlist (persisted in localStorage)
- ⏩ Load more pagination
- 💀 Skeleton loaders & smooth animations
- 📱 Fully responsive

## Tech Stack

- React 18 + Vite
- React Router v6
- Axios
- CSS Modules
- OMDB API
- Anthropic Claude API

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Then fill in your API keys:

```
VITE_OMDB_API_KEY=your_omdb_key_here
VITE_ANTHROPIC_API_KEY=your_anthropic_key_here
```

- **OMDB API key** — free at [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)
- **Anthropic API key** — get it at [console.anthropic.com](https://console.anthropic.com) (optional, for AI insights)

### 3. Start the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top navigation bar
│   ├── SearchBar.jsx       # Search input + button
│   ├── MovieCard.jsx       # Movie poster card
│   └── MovieGrid.jsx       # Responsive grid + skeleton loaders
├── context/
│   └── FavouritesContext.jsx  # Global favourites state
├── hooks/
│   ├── useMovieSearch.js   # Search + pagination logic
│   ├── useMovieDetail.js   # Single movie fetch
│   └── useAIInsight.js     # Claude AI insight
├── pages/
│   ├── Home.jsx            # Search page
│   ├── MovieDetail.jsx     # Movie detail page
│   └── Favourites.jsx      # Saved movies page
├── App.jsx                 # Routes
├── main.jsx                # Entry point
└── index.css               # Global styles + CSS variables
```

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.
