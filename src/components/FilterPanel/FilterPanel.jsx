import { Controller } from 'react-hook-form'
import { useFilters } from '../../context/FiltersContext'

const categoryOptions = [
  { value: 'all', label: 'All missions' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'success', label: 'Successful' },
  { value: 'failure', label: 'Failed' },
]

const orderingOptions = [
  { value: '-net', label: 'Date (newest first)' },
  { value: 'net', label: 'Date (oldest first)' },
  { value: 'name', label: 'Name (A → Z)' },
  { value: '-name', label: 'Name (Z → A)' },
]

const limitOptions = [
  { value: '20', label: '20 launches' },
  { value: '50', label: '50 launches' },
  { value: '100', label: '100 launches' },
]

const labelClassName =
  'flex flex-col gap-1 text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400'

const controlClassName =
  'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'

export default function FilterPanel() {
  const { control, reset } = useFilters()

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Filters</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Search and narrow down the launch sample.
          </p>
        </div>
        <button
          type="button"
          onClick={() => reset()}
          className="w-fit rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Reset filters
        </button>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <label className={labelClassName}>
          Search
          <Controller
            control={control}
            name="search"
            render={({ field }) => (
              <input
                {...field}
                type="search"
                placeholder="Mission name…"
                className={controlClassName}
              />
            )}
          />
        </label>

        <label className={labelClassName}>
          Category
          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <select {...field} className={controlClassName}>
                {categoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
          />
        </label>

        <label className={labelClassName}>
          Sort by
          <Controller
            control={control}
            name="ordering"
            render={({ field }) => (
              <select {...field} className={controlClassName}>
                {orderingOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
          />
        </label>

        <label className={labelClassName}>
          Limit
          <Controller
            control={control}
            name="limit"
            render={({ field }) => (
              <select {...field} className={controlClassName}>
                {limitOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
          />
        </label>
      </div>
    </form>
  )
}
