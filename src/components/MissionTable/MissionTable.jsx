import { useState } from 'react'
import MissionDrilldown from '../MissionDrilldown/MissionDrilldown'
import MissionFilter from './MissionFilter'
import MissionRow from './MissionRow'

const skeletonRows = ['skeleton-1', 'skeleton-2', 'skeleton-3', 'skeleton-4', 'skeleton-5']

const sortAccessors = {
  name: (mission) => mission.name.toLowerCase(),
  date: (mission) => new Date(mission.date).getTime(),
  status: (mission) => mission.status.toLowerCase(),
}

function sortMissions(missions, { key, direction }) {
  const accessor = sortAccessors[key] ?? sortAccessors.name
  const factor = direction === 'desc' ? -1 : 1

  return [...missions].sort((first, second) => {
    const left = accessor(first)
    const right = accessor(second)

    if (typeof left === 'number') return (left - right) * factor
    return left.localeCompare(right) * factor
  })
}

export default function MissionTable({
  missions,
  categories,
  loading,
  error,
  onRetry,
}) {
  const [category, setCategory] = useState('all')
  const [selectedId, setSelectedId] = useState(null)
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' })

  const filteredMissions =
    category === 'all'
      ? missions
      : missions.filter((mission) => mission.category === category)

  const sortedMissions = sortMissions(filteredMissions, sortConfig)

  const selectedMission =
    missions.find((mission) => mission.id === selectedId) ?? null

  const handleSort = (key) => {
    setSortConfig((current) => {
      if (current.key === key) {
        return { key, direction: current.direction === 'asc' ? 'desc' : 'asc' }
      }

      return { key, direction: key === 'date' ? 'desc' : 'asc' }
    })
  }

  const ariaSort = (key) => {
    if (sortConfig.key !== key) return 'none'
    return sortConfig.direction === 'asc' ? 'ascending' : 'descending'
  }

  const sortIndicator = (key) => {
    if (sortConfig.key !== key) return '↕'
    return sortConfig.direction === 'asc' ? '▲' : '▼'
  }

  const headerText = loading
    ? 'Loading launches…'
    : error
      ? 'Could not load launches'
      : `${filteredMissions.length} of ${missions.length} missions`

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Missions</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {headerText}
          </p>
        </div>
        {!loading && !error ? (
          <MissionFilter
            value={category}
            onChange={(value) => {
              setCategory(value)
              setSelectedId(null)
            }}
            options={categories}
          />
        ) : null}
      </div>

      {loading ? (
        <div className="mt-4 space-y-2" role="status" aria-live="polite">
          {skeletonRows.map((row) => (
            <div
              key={row}
              className="h-10 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800"
            />
          ))}
        </div>
      ) : error ? (
        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-4 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
          <p>{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="w-fit rounded-lg bg-rose-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-500"
          >
            Retry
          </button>
        </div>
      ) : missions.length === 0 ? (
        <p className="mt-4 rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
          The API returned no launches for this period.
        </p>
      ) : (
        <>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-140 text-left text-sm">
              <thead className="text-xs tracking-wide text-slate-500 uppercase dark:text-slate-400">
                <tr>
                  <th aria-sort={ariaSort('name')} className="px-4 py-2">
                    <button
                      type="button"
                      onClick={() => handleSort('name')}
                      className="flex items-center gap-1 font-semibold uppercase transition hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      Mission <span aria-hidden="true">{sortIndicator('name')}</span>
                    </button>
                  </th>
                  <th aria-sort={ariaSort('date')} className="px-4 py-2">
                    <button
                      type="button"
                      onClick={() => handleSort('date')}
                      className="flex items-center gap-1 font-semibold uppercase transition hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      Date <span aria-hidden="true">{sortIndicator('date')}</span>
                    </button>
                  </th>
                  <th aria-sort={ariaSort('status')} className="px-4 py-2">
                    <button
                      type="button"
                      onClick={() => handleSort('status')}
                      className="flex items-center gap-1 font-semibold uppercase transition hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      Status <span aria-hidden="true">{sortIndicator('status')}</span>
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedMissions.map((mission) => (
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

          {sortedMissions.length === 0 ? (
            <p className="mt-4 rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
              No missions match the selected category.
            </p>
          ) : null}

          <MissionDrilldown
            mission={selectedMission}
            onClose={() => setSelectedId(null)}
          />
        </>
      )}
    </section>
  )
}
