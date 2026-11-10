import { useState } from 'react'
import AgencyChart from './components/AgencyChart/AgencyChart'
import Counter from './components/Counter/Counter'
import KpiCard from './components/KpiCard/KpiCard'
import DashboardLayout from './components/layout/DashboardLayout'
import MissionTable from './components/MissionTable/MissionTable'
import ThemeToggle from './components/ThemeToggle/ThemeToggle'
import { agencies, kpis, missionCategories, missions } from './data/mockData'

export default function App() {
  const [isDark, setIsDark] = useState(true)

  return (
    <div className={isDark ? 'dark' : ''}>
      <DashboardLayout
        title="Space Launches Dashboard"
        subtitle="Lab 1 mock data — no API requests yet"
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
          <MissionTable missions={missions} categories={missionCategories} />

          <div className="flex flex-col gap-6">
            <AgencyChart agencies={agencies} />
            <Counter title="Tracked missions" initialValue={5} />
          </div>
        </section>
      </DashboardLayout>
    </div>
  )
}
