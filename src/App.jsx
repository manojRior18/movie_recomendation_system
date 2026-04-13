import { Routes, Route } from 'react-router-dom'
import { FavouritesProvider } from './context/FavouritesContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'
import Favourites from './pages/Favourites'

export default function App() {
  return (
    <FavouritesProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:imdbID" element={<MovieDetail />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </FavouritesProvider>
  )
}
