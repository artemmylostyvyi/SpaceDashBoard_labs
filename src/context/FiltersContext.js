import { createContext, useContext } from 'react'

export const DEFAULT_FILTERS = {
  search: '',
  category: 'all',
  ordering: '-net',
  limit: '50',
}

export const FiltersContext = createContext(null)

export function useFilters() {
  const context = useContext(FiltersContext)

  if (!context) {
    throw new Error('useFilters must be used within a FiltersProvider')
  }

  return context
}
