import { useEffect, useState } from 'react'
import { fetchLaunches } from '../api/launches'

export default function useLaunches() {
  const [state, setState] = useState({
    missions: [],
    totalThisYear: 0,
    loading: true,
    error: null,
  })
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const year = new Date().getFullYear()
    let active = true

    fetchLaunches({ year, signal: controller.signal })
      .then(({ missions, totalThisYear }) => {
        if (!active) return
        setState({ missions, totalThisYear, loading: false, error: null })
      })
      .catch((error) => {
        if (!active || error.name === 'AbortError') return
        setState({
          missions: [],
          totalThisYear: 0,
          loading: false,
          error: error.message,
        })
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [reloadKey])

  const retry = () => {
    setState((current) => ({ ...current, loading: true, error: null }))
    setReloadKey((current) => current + 1)
  }

  return { ...state, retry }
}
