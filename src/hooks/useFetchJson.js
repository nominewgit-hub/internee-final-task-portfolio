import { useCallback, useEffect, useState } from 'react'

/**
 * Loads JSON from a URL at runtime and tracks the request state.
 * Returns { data, status: 'loading' | 'success' | 'error', error, retry }.
 */
export default function useFetchJson(url) {
  const [state, setState] = useState({ data: null, status: 'loading', error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
        return response.json()
      })
      .then((data) => setState({ data, status: 'success', error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return
        setState({ data: null, status: 'error', error })
      })

    // Cancel the request if the component unmounts or the URL changes
    return () => controller.abort()
  }, [url, attempt])

  const retry = useCallback(() => {
    setState({ data: null, status: 'loading', error: null })
    setAttempt((count) => count + 1)
  }, [])

  return { ...state, retry }
}
