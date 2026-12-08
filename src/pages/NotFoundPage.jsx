import { Link } from 'react-router-dom'
import DashboardLayout from '../components/layout/DashboardLayout'
import ThemeToggle from '../components/ThemeToggle/ThemeToggle'

export default function NotFoundPage() {
  return (
    <DashboardLayout
      title="Page not found"
      subtitle="This route does not exist"
      actions={<ThemeToggle />}
    >
      <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-12 text-center dark:border-slate-700">
        <p className="text-3xl font-bold">404</p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          The page you are looking for could not be found.
        </p>
        <Link
          to="/"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          <span aria-hidden="true">←</span> Back to dashboard
        </Link>
      </div>
    </DashboardLayout>
  )
}
