import MovieCard from './MovieCard'
import styles from './MovieGrid.module.css'

export default function MovieGrid({ movies, loading, error, totalResults, onLoadMore, currentCount }) {
  if (error) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>⚠</span>
        <p>{error}</p>
      </div>
    )
  }

  if (!loading && movies.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>🎬</span>
        <p>Search for a movie to get started</p>
      </div>
    )
  }

  const hasMore = currentCount < totalResults

  return (
    <div>
      <div className={styles.grid}>
        {movies.map((movie, i) => (
          <MovieCard key={movie.imdbID} movie={movie} index={i} />
        ))}
        {loading && Array.from({ length: 8 }).map((_, i) => (
          <div key={`sk-${i}`} className={styles.skeletonCard}>
            <div className={`skeleton ${styles.skeletonPoster}`} />
            <div className={styles.skeletonInfo}>
              <div className={`skeleton ${styles.skeletonTitle}`} />
              <div className={`skeleton ${styles.skeletonYear}`} />
            </div>
          </div>
        ))}
      </div>

      {totalResults > 0 && (
        <p className={styles.count}>
          Showing {currentCount} of {totalResults} results
        </p>
      )}

      {hasMore && !loading && (
        <div className={styles.loadMoreWrap}>
          <button className={styles.loadMoreBtn} onClick={onLoadMore}>
            Load more
          </button>
        </div>
      )}
    </div>
  )
}
