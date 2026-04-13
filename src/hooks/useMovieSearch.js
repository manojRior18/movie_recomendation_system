import { useState, useCallback } from 'react'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || 'trilogy'
const BASE_URL = 'https://www.omdbapi.com'

export function useMovieSearch() {
  const [results, setResults]   = useState([])
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState(null)
  const [query, setQuery]       = useState('')
  const [totalResults, setTotalResults] = useState(0)
  const [page, setPage]         = useState(1)

  const search = useCallback(async (q, pg = 1) => {
    if (!q.trim()) return
    setLoading(true)
    setError(null)
    if (pg === 1) setResults([])

    try {
      const { data } = await axios.get(BASE_URL, {
        params: { s: q, page: pg, apikey: API_KEY }
      })
      if (data.Response === 'True') {
        setResults(prev => pg === 1 ? data.Search : [...prev, ...data.Search])
        setTotalResults(parseInt(data.totalResults, 10))
        setQuery(q)
        setPage(pg)
      } else {
        setError(data.Error || 'No results found.')
        setResults([])
        setTotalResults(0)
      }
    } catch (e) {
      setError('Failed to connect. Please check your internet connection.')
    } finally {
      setLoading(false)
    }
  }, [])

  const loadMore = useCallback(() => {
    if (query) search(query, page + 1)
  }, [query, page, search])

  return { results, loading, error, query, totalResults, page, search, loadMore }
}
