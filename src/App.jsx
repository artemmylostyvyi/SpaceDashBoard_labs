import { useState } from 'react'
import AgencyChart from './components/AgencyChart/AgencyChart'
import Counter from './components/Counter/Counter'
import KpiCard from './components/KpiCard/KpiCard'
import DashboardLayout from './components/layout/DashboardLayout'
import MissionTable from './components/MissionTable/MissionTable'
import ThemeToggle from './components/ThemeToggle/ThemeToggle'
import useLaunches from './hooks/useLaunches'
import { computeAgencies, computeKpis } from './utils/dashboardStats'

const missionCategories = [
  { value: 'all', label: 'All missions' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'success', label: 'Successful' },
  { value: 'failure', label: 'Failed' },
]

export default function App() {
  const [isDark, setIsDark] = useState(true)
  const { missions, totalThisYear, loading, error, retry } = useLaunches()

  const kpis = computeKpis(missions, totalThisYear)
  const agencies = computeAgencies(missions)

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

        <section className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <MissionTable
            missions={missions}
            categories={missionCategories}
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
