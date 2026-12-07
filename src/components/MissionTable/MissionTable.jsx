import { useState } from 'react'
import MissionDrilldown from '../MissionDrilldown/MissionDrilldown'
import MissionRow from './MissionRow'

const skeletonRows = [
  'skeleton-1',
  'skeleton-2',
  'skeleton-3',
  'skeleton-4',
  'skeleton-5',
]

export default function MissionTable({ missions, loading, error, onRetry }) {
  const [selectedId, setSelectedId] = useState(null)

  const selectedMission =
    missions.find((mission) => mission.id === selectedId) ?? null

  const headerText = loading
    ? 'Loading launches…'
    : error
      ? 'Could not load launches'
      : `${missions.length} missions in view`

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div>
        <h2 className="text-lg font-semibold">Missions</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {headerText}
        </p>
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
          No launches match the current filters.
        </p>
      ) : (
        <>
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
                {missions.map((mission) => (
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

          <MissionDrilldown
            mission={selectedMission}
            onClose={() => setSelectedId(null)}
          />
        </>
      )}
    </section>
  )
}
