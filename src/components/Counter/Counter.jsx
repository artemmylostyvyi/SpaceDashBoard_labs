import { useState } from 'react'

export default function Counter({
  title = 'Counter',
  initialValue = 0,
  step = 1,
  min = 0,
}) {
  const [count, setCount] = useState(initialValue)

  const increment = () => setCount((current) => current + step)
  const decrement = () => setCount((current) => Math.max(min, current - step))
  const reset = () => setCount(initialValue)

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Local useState stepper
      </p>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={decrement}
          aria-label="Decrease"
          className="h-10 w-10 rounded-full border border-slate-300 text-xl font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          -
        </button>

        <p className="min-w-16 text-center text-4xl font-bold tabular-nums">
          {count}
        </p>

        <button
          type="button"
          onClick={increment}
          aria-label="Increase"
          className="h-10 w-10 rounded-full border border-slate-300 text-xl font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={reset}
        className="mt-4 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
      >
        Reset
      </button>
    </section>
  )
}
