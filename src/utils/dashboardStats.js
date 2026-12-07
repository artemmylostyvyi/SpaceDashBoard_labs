import { formatDate } from './formatDate'

function countAgencies(missions) {
  const totals = new Map()

  for (const mission of missions) {
    const current = totals.get(mission.agency) ?? 0
    totals.set(mission.agency, current + 1)
  }

  return [...totals.entries()]
    .map(([name, launches]) => ({
      id: name.toLowerCase().replace(/\s+/g, '-'),
      name,
      launches,
    }))
    .sort((first, second) => second.launches - first.launches)
}

export function computeAgencies(missions) {
  return countAgencies(missions)
}

export function computeKpis(missions, totalThisYear) {
  const now = Date.now()
  const upcoming = missions
    .filter((mission) => new Date(mission.date).getTime() >= now)
    .sort((first, second) => new Date(first.date) - new Date(second.date))
  const nearest = upcoming[0]

  const completed = missions.filter(
    (mission) =>
      mission.category === 'success' || mission.category === 'failure',
  )
  const succeeded = completed.filter(
    (mission) => mission.category === 'success',
  ).length
  const successRate = completed.length
    ? `${((succeeded / completed.length) * 100).toFixed(1)}%`
    : '—'

  let nearestValue = '—'
  let nearestHint = 'No upcoming launches in sample'

  if (nearest) {
    const days = Math.max(
      0,
      Math.ceil((new Date(nearest.date).getTime() - now) / 86_400_000),
    )
    nearestValue = days === 0 ? 'Today' : `${days} days`
    nearestHint = `${nearest.name} · ${formatDate(nearest.date)}`
  }

  return [
    {
      id: 'nearest-launch',
      title: 'Nearest launch',
      value: nearestValue,
      change: nearest ? nearest.agency : '—',
      trend: 'neutral',
      hint: nearestHint,
    },
    {
      id: 'launches-this-year',
      title: 'Launches this year',
      value: String(totalThisYear || missions.length),
      change: 'Live API',
      trend: 'up',
      hint: `${missions.length} loaded in the table`,
    },
    {
      id: 'success-rate',
      title: 'Success rate',
      value: successRate,
      change: `${succeeded}/${completed.length}`,
      trend: completed.length ? 'up' : 'neutral',
      hint: 'completed launches in sample',
    },
  ]
}
