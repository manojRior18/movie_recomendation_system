import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useMovieDetail } from '../hooks/useMovieDetail'
import { useAIInsight } from '../hooks/useAIInsight'
import { useFavourites } from '../context/FavouritesContext'
import styles from './MovieDetail.module.css'

function RatingBar({ source, value }) {
  const percent = value.includes('%')
    ? parseInt(value)
    : value.includes('/')
      ? Math.round((parseFloat(value.split('/')[0]) / parseFloat(value.split('/')[1])) * 100)
      : null

  return (
    <div className={styles.ratingItem}>
      <div className={styles.ratingSource}>{source}</div>
      <div className={styles.ratingValue}>{value}</div>
      {percent !== null && (
        <div className={styles.ratingBar}>
          <div className={styles.ratingFill} style={{ width: `${percent}%` }} />
        </div>
      )}
    </div>
  )
}

export default function MovieDetail() {
  const { imdbID } = useParams()
  const navigate = useNavigate()
  const { movie, loading, error, fetchMovie } = useMovieDetail()
  const { insight, loading: aiLoading, fetchInsight } = useAIInsight()
  const { isFavourite, toggleFavourite } = useFavourites()

  useEffect(() => {
    fetchMovie(imdbID)
    window.scrollTo(0, 0)
  }, [imdbID, fetchMovie])

  useEffect(() => {
    if (movie) fetchInsight(movie)
  }, [movie, fetchInsight])

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.skeletonHero}>
          <div className={`skeleton ${styles.skeletonPoster}`} />
          <div className={styles.skeletonInfo}>
            <div className={`skeleton ${styles.skeletonLine}`} style={{ width: '60%', height: 36 }} />
            <div className={`skeleton ${styles.skeletonLine}`} style={{ width: '40%', height: 16 }} />
            <div className={`skeleton ${styles.skeletonLine}`} style={{ width: '90%', height: 14 }} />
            <div className={`skeleton ${styles.skeletonLine}`} style={{ width: '80%', height: 14 }} />
            <div className={`skeleton ${styles.skeletonLine}`} style={{ width: '70%', height: 14 }} />
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.page}>
        <div className={styles.error}>
          <p>{error}</p>
          <button className={styles.backBtn} onClick={() => navigate(-1)}>← Go Back</button>
        </div>
      </div>
    )
  }

  if (!movie) return null

  const fav = isFavourite(movie.imdbID)
  const genres = (movie.Genre || '').split(',').map(g => g.trim()).filter(Boolean)
  const hasPoster = movie.Poster && movie.Poster !== 'N/A'

  return (
    <div className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>

      <div className={styles.hero}>
        <div className={styles.posterCol}>
          {hasPoster ? (
            <img src={movie.Poster} alt={movie.Title} className={styles.poster} />
          ) : (
            <div className={styles.noPoster}>🎬</div>
          )}
        </div>

        <div className={styles.infoCol}>
          <div className={styles.genreRow}>
            {genres.map(g => (
              <span key={g} className={styles.genreBadge}>{g}</span>
            ))}
          </div>

          <h1 className={styles.title}>{movie.Title}</h1>

          <div className={styles.meta}>
            <span>{movie.Year}</span>
            <span className={styles.dot}>·</span>
            <span>{movie.Runtime}</span>
            <span className={styles.dot}>·</span>
            <span>{movie.Rated}</span>
          </div>

          <div className={styles.imdbRating}>
            <span className={styles.star}>★</span>
            <span className={styles.ratingNum}>{movie.imdbRating}</span>
            <span className={styles.ratingMax}>/10</span>
            {movie.imdbVotes !== 'N/A' && (
              <span className={styles.votes}>{movie.imdbVotes} votes</span>
            )}
          </div>

          <p className={styles.plot}>{movie.Plot}</p>

          <div className={styles.details}>
            {movie.Director !== 'N/A' && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Director</span>
                <span className={styles.detailVal}>{movie.Director}</span>
              </div>
            )}
            {movie.Actors !== 'N/A' && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Cast</span>
                <span className={styles.detailVal}>{movie.Actors}</span>
              </div>
            )}
            {movie.Writer !== 'N/A' && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Writer</span>
                <span className={styles.detailVal}>{movie.Writer}</span>
              </div>
            )}
            {movie.Language !== 'N/A' && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Language</span>
                <span className={styles.detailVal}>{movie.Language}</span>
              </div>
            )}
            {movie.Country !== 'N/A' && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Country</span>
                <span className={styles.detailVal}>{movie.Country}</span>
              </div>
            )}
            {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Box Office</span>
                <span className={styles.detailVal}>{movie.BoxOffice}</span>
              </div>
            )}
            {movie.Awards && movie.Awards !== 'N/A' && (
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Awards</span>
                <span className={styles.detailVal}>{movie.Awards}</span>
              </div>
            )}
          </div>

          <button
            className={`${styles.favBtn} ${fav ? styles.favActive : ''}`}
            onClick={() => toggleFavourite(movie)}
          >
            {fav ? '★ Remove from Favourites' : '☆ Add to Favourites'}
          </button>
        </div>
      </div>

      {/* Ratings Section */}
      {movie.Ratings && movie.Ratings.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Ratings</h2>
          <div className={styles.ratingsGrid}>
            {movie.Ratings.map(r => (
              <RatingBar key={r.Source} source={r.Source} value={r.Value} />
            ))}
          </div>
        </div>
      )}

      {/* AI Insight Section */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.aiIcon}>✦</span> AI Insight
        </h2>
        <div className={styles.aiBox}>
          {aiLoading ? (
            <div className={styles.aiLoading}>
              <span className="spinner" />
              <span>Generating insight...</span>
            </div>
          ) : (
            <p className={styles.aiText}>{insight}</p>
          )}
        </div>
      </div>
    </div>
  )
}
