import { useState, useCallback } from 'react'

const ANTHROPIC_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY || ''

export function useAIInsight() {
  const [insight, setInsight]   = useState('')
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState(null)

  const fetchInsight = useCallback(async (movie) => {
    if (!ANTHROPIC_KEY) {
      setInsight('Add your VITE_ANTHROPIC_API_KEY in .env to enable AI insights.')
      return
    }
    setLoading(true)
    setInsight('')
    setError(null)

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': ANTHROPIC_KEY,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 220,
          messages: [{
            role: 'user',
            content: `Write 2-3 sentences about the movie "${movie.Title}" (${movie.Year}, directed by ${movie.Director}). Cover what makes it memorable — themes, cultural impact, or why it's worth watching. Be engaging, no spoilers.`
          }]
        })
      })
      const data = await res.json()
      const text = data.content?.map(c => c.text || '').join('') || ''
      setInsight(text)
    } catch (e) {
      setError('Could not load AI insight.')
    } finally {
      setLoading(false)
    }
  }, [])

  return { insight, loading, error, fetchInsight }
}
