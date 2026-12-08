import { Link, useParams } from 'react-router-dom'
import { fetchLaunch } from '../api/launches'
import DashboardLayout from '../components/layout/DashboardLayout'
import ThemeToggle from '../components/ThemeToggle/ThemeToggle'
import useFetch from '../hooks/useFetch'
import { formatDateTime } from '../utils/formatDate'

const statusStyles = {
  success:
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  failure: 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
  upcoming: 'bg-sky-100 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
}

function Detail({ label, value, sub }) {
  return (
    <div>
      <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
        {label}
      </dt>
      <dd className="mt-1 font-medium text-slate-800 dark:text-slate-100">
        {value || '—'}
      </dd>
      {sub ? (
        <dd className="text-sm text-slate-500 dark:text-slate-400">{sub}</dd>
      ) : null}
    </div>
  )
}

function BackLink() {
  return (
    <Link
      to="/"
      className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
    >
      <span aria-hidden="true">←</span> Back to dashboard
    </Link>
  )
}

export default function MissionDetailsPage() {
  const { id } = useParams()
  const { data: launch, loading, error, retry } = useFetch(fetchLaunch, { id })

  const notFound = !loading && !error && !launch

  return (
    <DashboardLayout
      title="Mission details"
      subtitle={launch?.name ?? 'Launch information'}
      actions={<ThemeToggle />}
    >
      <BackLink />

      {loading ? (
        <div className="space-y-3" role="status" aria-live="polite">
          <div className="h-32 animate-pulse rounded-2xl bg-white dark:bg-slate-900" />
          <div className="h-64 animate-pulse rounded-2xl bg-white dark:bg-slate-900" />
        </div>
      ) : error ? (
        <div className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-4 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
          <p>{error}</p>
          <button
            type="button"
            onClick={retry}
            className="w-fit rounded-lg bg-rose-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-500"
          >
            Retry
          </button>
        </div>
      ) : notFound ? (
        <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-10 text-center dark:border-slate-700">
          <p className="text-lg font-semibold">Mission not found</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            No launch matches the id{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 dark:bg-slate-800">
              {id}
            </code>
            .
          </p>
          <div className="mt-4 flex justify-center">
            <BackLink />
          </div>
        </div>
      ) : (
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
                {launch.missionType}
              </p>
              <h2 className="text-2xl font-bold">{launch.name}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {launch.agency}
                {launch.agencyCountry ? ` · ${launch.agencyCountry}` : ''}
              </p>
            </div>
            <span
              className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                statusStyles[launch.category] ?? statusStyles.upcoming
              }`}
            >
              {launch.status}
            </span>
          </header>

          {launch.description ? (
            <p className="mt-5 rounded-xl bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-600 dark:bg-slate-800/50 dark:text-slate-300">
              {launch.description}
            </p>
          ) : null}

          <dl className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <Detail label="Rocket" value={launch.rocket} sub={launch.rocketFamily} />
            <Detail label="Launch pad" value={launch.pad} sub={launch.padLocation} />
            <Detail
              label="Location"
              value={launch.padCountry}
              sub={launch.padLocation}
            />
            <Detail label="Orbit" value={launch.orbit} sub={launch.orbitAbbrev} />
            <Detail label="Mission type" value={launch.missionType} />
            <Detail label="Program" value={launch.program} />
            <Detail label="Launch date" value={formatDateTime(launch.date)} />
            <Detail
              label="Launch window"
              value={formatDateTime(launch.windowStart)}
              sub={`to ${formatDateTime(launch.windowEnd)}`}
            />
            <Detail
              label="Probability"
              value={
                launch.probability != null ? `${launch.probability}%` : '—'
              }
            />
          </dl>
        </article>
      )}
    </DashboardLayout>
  )
}
