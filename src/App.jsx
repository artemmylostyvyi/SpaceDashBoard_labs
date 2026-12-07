import { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import AgencyChart from './components/AgencyChart/AgencyChart'
import Counter from './components/Counter/Counter'
import FilterPanel from './components/FilterPanel/FilterPanel'
import KpiCard from './components/KpiCard/KpiCard'
import DashboardLayout from './components/layout/DashboardLayout'
import MissionTable from './components/MissionTable/MissionTable'
import ThemeToggle from './components/ThemeToggle/ThemeToggle'
import useDebounce from './hooks/useDebounce'
import useLaunches from './hooks/useLaunches'
import { computeAgencies, computeKpis } from './utils/dashboardStats'

const DEFAULT_FILTERS = {
  search: '',
  category: 'all',
  ordering: '-net',
  limit: '50',
}

const CURRENT_YEAR = new Date().getFullYear()

export default function App() {
  const [isDark, setIsDark] = useState(true)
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

  const { missions, totalThisYear, loading, error, retry } = useLaunches(params)

  const kpis = computeKpis(missions, totalThisYear)
  const agencies = computeAgencies(missions)

  const handleReset = () => reset(DEFAULT_FILTERS)

  return (
    <div className={isDark ? 'dark' : ''}>
      <DashboardLayout
        title="Space Launches Dashboard"
        subtitle="Live data from The Space Devs API"
        actions={
          <ThemeToggle
            isDark={isDark}
            onToggle={() => setIsDark((current) => !current)}
          />
        }
      >
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {kpis.map((kpi) => (
            <KpiCard key={kpi.id} {...kpi} />
          ))}
        </section>

        <FilterPanel control={control} onReset={handleReset} />

        <section className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <MissionTable
            missions={missions}
            loading={loading}
            error={error}
            onRetry={retry}
          />

          <div className="flex flex-col gap-6">
            <AgencyChart agencies={agencies} />
            <Counter title="Tracked missions" initialValue={5} />
          </div>
        </section>
      </DashboardLayout>
    </div>
  )
}
