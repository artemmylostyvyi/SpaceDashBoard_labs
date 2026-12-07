import { useCallback, useEffect, useState } from 'react'

export default function useFetch(fetcher, params = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  const serializedParams = JSON.stringify(params)

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    setLoading(true)
    setError(null)

    Promise.resolve(fetcher({ ...params, signal: controller.signal }))
      .then((result) => {
        if (!active) return

        setData(result)
        setError(null)
      })
      .catch((requestError) => {
        if (!active || requestError.name === 'AbortError') return

        setData(null)
        setError(requestError.message ?? 'Request failed')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
      controller.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher, serializedParams, reloadKey])

  const retry = useCallback(() => {
    setReloadKey((current) => current + 1)
  }, [])

  return { data, loading, error, retry }
}
