import { ListChecks, Hourglass, CheckCircle2, CalendarClock } from 'lucide-react'

export default function Dashboard({ todos }) {
  const total = todos.length
  const completed = todos.filter((t) => t.completed).length
  const pending = total - completed
  const todayStr = new Date().toISOString().slice(0, 10)
  const dueToday = todos.filter((t) => t.dueDate === todayStr && !t.completed).length
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  const stats = [
    { label: 'Total', value: total, icon: ListChecks, tone: 'text-ink/60' },
    { label: 'Pending', value: pending, icon: Hourglass, tone: 'text-indigo-600' },
    { label: 'Due today', value: dueToday, icon: CalendarClock, tone: 'text-amber-600' },
    { label: 'Completed', value: completed, icon: CheckCircle2, tone: 'text-emerald-600' },
  ]

  return (
    <div className="bg-white-900 rounded-2xl border border-line shadow-soft p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-lg text-ink">Overviews</h2>
        <span className="font-mono text-xs text-ink/50">{percent}% complete</span>
      </div>

      <div className="h-2 w-full bg-indigo-50 rounded-full overflow-hidden mb-6 border border-indigo-100">
        <div
          className="h-full bg-gradient-to-r from-indigo-400 to-indigo-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
        
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <div
            key={label}
            className="flex flex-col items-center justify-center gap-1 py-3 rounded-xl bg-canvas border border-line"
          >
            <Icon size={16} className={tone} strokeWidth={2.2} />
            <span className="font-display font-semibold text-xl text-ink leading-none">
              {value}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink/45">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
