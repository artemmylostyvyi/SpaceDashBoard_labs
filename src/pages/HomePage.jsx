import AgencyChart from '../components/AgencyChart/AgencyChart'
import Counter from '../components/Counter/Counter'
import FilterPanel from '../components/FilterPanel/FilterPanel'
import KpiCard from '../components/KpiCard/KpiCard'
import DashboardLayout from '../components/layout/DashboardLayout'
import MissionTable from '../components/MissionTable/MissionTable'
import ThemeToggle from '../components/ThemeToggle/ThemeToggle'
import { useFilters } from '../context/FiltersContext'
import useLaunches from '../hooks/useLaunches'
import { computeAgencies, computeKpis } from '../utils/dashboardStats'

export default function HomePage() {
  const { params } = useFilters()
  const { missions, totalThisYear, loading, error, retry } = useLaunches(params)

  const kpis = computeKpis(missions, totalThisYear)
  const agencies = computeAgencies(missions)

  return (
    <DashboardLayout
      title="Space Launches Dashboard"
      subtitle="Live data from The Space Devs API"
      actions={<ThemeToggle />}
    >
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {kpis.map((kpi) => (
          <KpiCard key={kpi.id} {...kpi} />
        ))}
      </section>

      <FilterPanel />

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
  )
}
