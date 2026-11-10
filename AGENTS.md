# AGENTS.md

## Project

Space Launches Dashboard — lab 1 (KOP course). React + Vite SPA that will later
visualize launch data from The Space Devs API (ll.thespacedevs.com).
Lab 1 uses hardcoded mock data only; no network requests.

## Domain

- Mission/launch: name, date, agency, rocket, launch pad, status
- Agency: name, country, launch count
- KPIs: nearest upcoming launch, launches this year, success rate
- Drilldown: mission -> rocket, pad, status

## Stack

- Vite + React (JavaScript, no TypeScript)
- Tailwind CSS
- No chart library; simple CSS bar chart

## Commands

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run lint`

## Structure

```
src/
  main.jsx
  App.jsx
  index.css
  data/mockData.js
  utils/formatDate.js
  components/
    layout/DashboardLayout.jsx
    KpiCard/KpiCard.jsx
    Counter/Counter.jsx
    ThemeToggle/ThemeToggle.jsx
    MissionTable/MissionTable.jsx
    MissionTable/MissionFilter.jsx
    MissionTable/MissionRow.jsx
    MissionDrilldown/MissionDrilldown.jsx
    AgencyChart/AgencyChart.jsx
```

## Conventions

- One widget per folder under `src/components`.
- Presentational components receive data via props; no fetching inside widgets.
- State lives in the smallest component that needs it; lift only when shared.
- Immutable updates only (`map`/`filter`/spread), never mutate arrays/objects.
- Stable `key` from item `id`, never array index.
- Controlled inputs for filters and toggles.
- Callbacks passed as props (`onSelect`, `onChange`, `onReset`).
- All mock data in `src/data/mockData.js`.
- Use composition via `children` for layout wrappers.
- Tailwind utilities only; no design system.
- No real API, routing, or persistence in lab 1.

## Widgets

- `KpiCard` — reusable, rendered 3x with different props
- `Counter` — local `useState` stepper (+ / - / reset)
- `ThemeToggle` — local theme state + conditional rendering
- `MissionTable` + `MissionFilter` + `MissionDrilldown` — filtered list, row selection
- `AgencyChart` — launches per agency (CSS bars)

## Non-goals (lab 1)

- Real API calls, auth, routing, persistence, tests
- Premature abstraction or global state libraries
