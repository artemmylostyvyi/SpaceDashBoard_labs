import { formatDate } from '../../utils/formatDate'

const statusStyles = {
  upcoming: 'bg-sky-100 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
  success:
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  failure: 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
}

export default function MissionRow({ mission, isSelected, onSelect }) {
  return (
    <tr
      onClick={() => onSelect(mission.id)}
      className={`cursor-pointer border-t border-slate-100 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50 ${
        isSelected ? 'bg-indigo-50 dark:bg-indigo-500/10' : ''
      }`}
    >
      <td className="px-4 py-3">
        <p className="font-semibold text-slate-800 dark:text-slate-100">
          {mission.name}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {mission.agency}
        </p>
      </td>
      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
        {formatDate(mission.date)}
      </td>
      <td className="px-4 py-3">
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
            statusStyles[mission.category] ?? statusStyles.upcoming
          }`}
        >
          {mission.status}
        </span>
      </td>
    </tr>
  )
}
