import { useState } from 'react'
import styles from './SearchBar.module.css'

export default function SearchBar({ onSearch, loading }) {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (value.trim()) onSearch(value.trim())
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputWrapper}>
        <span className={styles.icon}>⌕</span>
        <input
          className={styles.input}
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="Search movies, series, episodes..."
          autoFocus
        />
        {value && (
          <button
            type="button"
            className={styles.clearBtn}
            onClick={() => setValue('')}
            aria-label="Clear"
          >
            ✕
          </button>
        )}
      </div>
      <button
        className={styles.searchBtn}
        type="submit"
        disabled={loading || !value.trim()}
      >
        {loading ? <span className="spinner" /> : 'Search'}
      </button>
    </form>
  )
}
