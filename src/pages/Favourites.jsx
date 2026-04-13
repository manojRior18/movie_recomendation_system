import { useFavourites } from '../context/FavouritesContext'
import MovieCard from '../components/MovieCard'
import styles from './Favourites.module.css'

export default function Favourites() {
  const { favourites, removeFavourite } = useFavourites()

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.accent}>★</span> Favourites
        </h1>
        <p className={styles.subtitle}>
          {favourites.length === 0
            ? 'Your watchlist is empty'
            : `${favourites.length} saved ${favourites.length === 1 ? 'movie' : 'movies'}`}
        </p>
      </div>

      {favourites.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>☆</span>
          <p>Star a movie to add it here</p>
        </div>
      ) : (
        <>
          <div className={styles.grid}>
            {favourites.map((movie, i) => (
              <MovieCard key={movie.imdbID} movie={movie} index={i} />
            ))}
          </div>
          <div className={styles.clearWrap}>
            <button
              className={styles.clearBtn}
              onClick={() => favourites.forEach(f => removeFavourite(f.imdbID))}
            >
              Clear all favourites
            </button>
          </div>
        </>
      )}
    </div>
  )
}
