const API_BASE = 'https://ll.thespacedevs.com/2.3.0'

const DEFAULT_ORDERING = '-net'

function buildUrl({ year, limit = 50, search = '', ordering = DEFAULT_ORDERING }) {
  const start = `${year}-01-01T00:00:00Z`
  const end = `${year}-12-31T23:59:59Z`
  const params = new URLSearchParams({
    mode: 'normal',
    ordering,
    limit: String(limit),
    net__gte: start,
    net__lte: end,
  })

  const trimmedSearch = search.trim()
  if (trimmedSearch) {
    params.set('search', trimmedSearch)
  }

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

function filterByCategory(missions, category) {
  if (!category || category === 'all') return missions

  return missions.filter((mission) => mission.category === category)
}

export async function fetchLaunches({
  year = new Date().getFullYear(),
  limit = 50,
  search = '',
  ordering = DEFAULT_ORDERING,
  category = 'all',
  signal,
} = {}) {
  const response = await fetch(buildUrl({ year, limit, search, ordering }), {
    signal,
  })

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`)
  }

  const payload = await response.json()
  const missions = (payload.results ?? []).map(normalizeLaunch)

  return {
    missions: filterByCategory(missions, category),
    totalThisYear: payload.count ?? missions.length,
  }
}
