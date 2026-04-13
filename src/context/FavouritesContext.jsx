import { createContext, useContext, useState, useEffect } from 'react'

const FavouritesContext = createContext(null)

export function FavouritesProvider({ children }) {
  const [favourites, setFavourites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cinesearch_favs') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('cinesearch_favs', JSON.stringify(favourites))
  }, [favourites])

  const addFavourite = (movie) => {
    setFavourites(prev => {
      if (prev.find(f => f.imdbID === movie.imdbID)) return prev
      return [...prev, movie]
    })
  }

  const removeFavourite = (imdbID) => {
    setFavourites(prev => prev.filter(f => f.imdbID !== imdbID))
  }

  const isFavourite = (imdbID) => favourites.some(f => f.imdbID === imdbID)

  const toggleFavourite = (movie) => {
    if (isFavourite(movie.imdbID)) removeFavourite(movie.imdbID)
    else addFavourite(movie)
  }

  return (
    <FavouritesContext.Provider value={{ favourites, addFavourite, removeFavourite, isFavourite, toggleFavourite }}>
      {children}
    </FavouritesContext.Provider>
  )
}

export function useFavourites() {
  const ctx = useContext(FavouritesContext)
  if (!ctx) throw new Error('useFavourites must be used inside FavouritesProvider')
  return ctx
}
