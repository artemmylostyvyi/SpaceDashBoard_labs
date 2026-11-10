import { formatDateTime } from '../../utils/formatDate'

export default function MissionDrilldown({ mission, onClose }) {
  if (!mission) {
    return (
      <div className="mt-5 rounded-xl border border-dashed border-slate-300 px-4 py-5 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
        Select a mission to see its rocket, launch pad and status.
      </div>
    )
  }

  return (
    <aside className="mt-5 rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-500/30 dark:bg-indigo-500/10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-300">
            Mission drilldown
          </p>
          <h3 className="text-lg font-bold">{mission.name}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-indigo-300 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-500/40 dark:text-indigo-200 dark:hover:bg-indigo-500/20"
        >
          Close
        </button>
      </div>

      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            Rocket
          </dt>
          <dd className="font-medium">{mission.rocket}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            Launch pad
          </dt>
          <dd className="font-medium">{mission.pad}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            Status
          </dt>
          <dd className="font-medium">{mission.status}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            Date
          </dt>
          <dd className="font-medium">{formatDateTime(mission.date)}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            Agency
          </dt>
          <dd className="font-medium">{mission.agency}</dd>
        </div>
      </dl>
    </aside>
  )
}
