import { useState, useCallback } from 'react'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || 'trilogy'
const BASE_URL = 'https://www.omdbapi.com'

export function useMovieDetail() {
  const [movie, setMovie]   = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState(null)

  const fetchMovie = useCallback(async (imdbID) => {
    setLoading(true)
    setError(null)
    setMovie(null)
    try {
      const { data } = await axios.get(BASE_URL, {
        params: { i: imdbID, plot: 'full', apikey: API_KEY }
      })
      if (data.Response === 'True') {
        setMovie(data)
      } else {
        setError(data.Error || 'Movie not found.')
      }
    } catch (e) {
      setError('Failed to load movie details.')
    } finally {
      setLoading(false)
    }
  }, [])

  return { movie, loading, error, fetchMovie }
}
