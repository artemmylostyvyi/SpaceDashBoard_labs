import { fetchLaunches } from '../api/launches'
import useFetch from './useFetch'

export default function useLaunches(params) {
  const { data, loading, error, retry } = useFetch(fetchLaunches, params)

  return {
    missions: data?.missions ?? [],
    totalThisYear: data?.totalThisYear ?? 0,
    loading,
    error,
    retry,
  }
}
