import { useMovieSearch } from '../hooks/useMovieSearch'
import SearchBar from '../components/SearchBar'
import MovieGrid from '../components/MovieGrid'
import styles from './Home.module.css'

export default function Home() {
  const { results, loading, error, query, totalResults, search, loadMore } = useMovieSearch()

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.title}>
          Discover <span className={styles.accent}>Cinema</span>
        </h1>
        <p className={styles.subtitle}>Search millions of movies, series & episodes</p>
        <SearchBar onSearch={search} loading={loading} />
      </div>

      {query && (
        <p className={styles.queryLabel}>
          Results for <span className={styles.queryText}>"{query}"</span>
        </p>
      )}

      <MovieGrid
        movies={results}
        loading={loading}
        error={error}
        totalResults={totalResults}
        currentCount={results.length}
        onLoadMore={loadMore}
      />
    </div>
  )
}
