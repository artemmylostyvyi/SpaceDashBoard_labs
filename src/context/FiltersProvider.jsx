import { useMemo } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import useDebounce from '../hooks/useDebounce'
import { DEFAULT_FILTERS, FiltersContext } from './FiltersContext'

const CURRENT_YEAR = new Date().getFullYear()

export default function FiltersProvider({ children }) {
  const { control, reset } = useForm({ defaultValues: DEFAULT_FILTERS })

  const search = useWatch({ control, name: 'search' })
  const category = useWatch({ control, name: 'category' })
  const ordering = useWatch({ control, name: 'ordering' })
  const limit = useWatch({ control, name: 'limit' })

  const debouncedSearch = useDebounce(search, 400)

  const params = useMemo(
    () => ({
      year: CURRENT_YEAR,
      search: debouncedSearch ?? '',
      category: category ?? 'all',
      ordering: ordering ?? '-net',
      limit: Number(limit ?? '50'),
    }),
    [debouncedSearch, category, ordering, limit],
  )

  const value = useMemo(
    () => ({ control, reset, params }),
    [control, reset, params],
  )

  return (
    <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>
  )
}
