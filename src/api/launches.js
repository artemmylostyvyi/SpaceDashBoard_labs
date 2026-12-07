const API_BASE = 'https://ll.thespacedevs.com/2.3.0'

function buildUrl({ year, limit }) {
  const start = `${year}-01-01T00:00:00Z`
  const end = `${year}-12-31T23:59:59Z`
  const params = new URLSearchParams({
    mode: 'normal',
    ordering: '-net',
    limit: String(limit),
    net__gte: start,
    net__lte: end,
  })

  return `${API_BASE}/launches/?${params.toString()}`
}

function resolveCategory(status) {
  const label = `${status?.abbrev ?? ''} ${status?.name ?? ''}`.toLowerCase()

  if (label.includes('success')) return 'success'
  if (label.includes('failure')) return 'failure'

  return 'upcoming'
}

function normalizeLaunch(raw) {
  const category = resolveCategory(raw.status)
  const pad = [raw.pad?.name, raw.pad?.location?.name].filter(Boolean).join(', ')

  return {
    id: raw.id,
    name: raw.name ?? 'Unnamed launch',
    date: raw.net,
    agency: raw.launch_service_provider?.name ?? 'Unknown agency',
    rocket: raw.rocket?.configuration?.name ?? 'Unknown rocket',
    pad: pad || 'Unknown pad',
    status: raw.status?.name ?? raw.status?.abbrev ?? 'Unknown status',
    category,
  }
}

export async function fetchLaunches({
  year = new Date().getFullYear(),
  limit = 60,
  signal,
} = {}) {
  const response = await fetch(buildUrl({ year, limit }), { signal })

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`)
  }

  const payload = await response.json()
  const missions = (payload.results ?? []).map(normalizeLaunch)

  return {
    missions,
    totalThisYear: payload.count ?? missions.length,
  }
}
