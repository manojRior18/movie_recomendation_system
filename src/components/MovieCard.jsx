import { useNavigate } from 'react-router-dom'
import { useFavourites } from '../context/FavouritesContext'
import styles from './MovieCard.module.css'

export default function MovieCard({ movie, index = 0 }) {
  const navigate = useNavigate()
  const { isFavourite, toggleFavourite } = useFavourites()
  const fav = isFavourite(movie.imdbID)

  const handleFavClick = (e) => {
    e.stopPropagation()
    toggleFavourite(movie)
  }

  return (
    <div
      className={styles.card}
      style={{ animationDelay: `${index * 40}ms` }}
      onClick={() => navigate(`/movie/${movie.imdbID}`)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate(`/movie/${movie.imdbID}`)}
    >
      <div className={styles.posterWrapper}>
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className={styles.poster}
            loading="lazy"
          />
        ) : (
          <div className={styles.noPoster}>
            <span>🎬</span>
          </div>
        )}
        <button
          className={`${styles.favBtn} ${fav ? styles.favActive : ''}`}
          onClick={handleFavClick}
          aria-label={fav ? 'Remove from favourites' : 'Add to favourites'}
          title={fav ? 'Remove from favourites' : 'Add to favourites'}
        >
          {fav ? '★' : '☆'}
        </button>
        <div className={styles.typeBadge}>{movie.Type}</div>
      </div>
      <div className={styles.info}>
        <p className={styles.title}>{movie.Title}</p>
        <p className={styles.year}>{movie.Year}</p>
      </div>
    </div>
  )
}
