import { useState } from 'react'
import MissionDrilldown from '../MissionDrilldown/MissionDrilldown'
import MissionFilter from './MissionFilter'
import MissionRow from './MissionRow'

export default function MissionTable({ missions, categories }) {
  const [category, setCategory] = useState('all')
  const [selectedId, setSelectedId] = useState(null)

  const filteredMissions =
    category === 'all'
      ? missions
      : missions.filter((mission) => mission.category === category)

  const selectedMission =
    missions.find((mission) => mission.id === selectedId) ?? null

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Missions</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {filteredMissions.length} of {missions.length} missions
          </p>
        </div>
        <MissionFilter
          value={category}
          onChange={setCategory}
          options={categories}
        />
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-140 text-left text-sm">
          <thead className="text-xs tracking-wide text-slate-500 uppercase dark:text-slate-400">
            <tr>
              <th className="px-4 py-2 font-semibold">Mission</th>
              <th className="px-4 py-2 font-semibold">Date</th>
              <th className="px-4 py-2 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredMissions.map((mission) => (
              <MissionRow
                key={mission.id}
                mission={mission}
                isSelected={mission.id === selectedId}
                onSelect={setSelectedId}
              />
            ))}
          </tbody>
        </table>
      </div>

      {filteredMissions.length === 0 ? (
        <p className="mt-4 rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
          No missions match the selected category.
        </p>
      ) : null}

      <MissionDrilldown
        mission={selectedMission}
        onClose={() => setSelectedId(null)}
      />
    </section>
  )
}
