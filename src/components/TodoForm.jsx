import { useState } from 'react'
import { Plus } from 'lucide-react'
//add new tasks when user clicks add tasks button
const PRIORITIES = [
  { key: 'low', label: 'Low', dot: 'bg-emerald-500' },
  { key: 'medium', label: 'Medium', dot: 'bg-amber-500' },
  { key: 'high', label: 'High', dot: 'bg-rose-500' },
]

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')
  const [dueTime, setDueTime] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd({ text: trimmed, priority, dueDate, dueTime })
    setText('')
    setDueDate('')
    setDueTime('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-paper rounded-2xl border border-line shadow-soft p-3.5 flex flex-col gap-2.5"
    >
      <div className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task..."
          aria-label="New task"
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-canvas border border-line text-sm text-ink placeholder:text-ink/40 focus:bg-paper transition-colors"
        />

        <div className="flex items-center gap-1 px-1.5 py-1 rounded-xl bg-canvas border border-line shrink-0">
          {PRIORITIES.map((p) => (
            <button
              type="button"
              key={p.key}
              onClick={() => setPriority(p.key)}
              aria-pressed={priority === p.key}
              title={`${p.label} priority`}
              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                priority === p.key ? 'bg-paper shadow-sm' : 'opacity-50 hover:opacity-80'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${p.dot}`} />
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          aria-label="Due date"
          className="flex-1 px-3.5 py-2 rounded-xl bg-canvas border border-line text-sm text-ink/80"
        />
        <input
          type="time"
          value={dueTime}
          onChange={(e) => setDueTime(e.target.value)}
          aria-label="Due time"
          className="flex-1 px-3.5 py-2 rounded-xl bg-canvas border border-line text-sm text-ink/80"
        />
        <button
          type="submit"
          className="flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors shrink-0"
        >
          <Plus size={16} strokeWidth={2.4} />
          Add task
        </button>
      </div>
    </form>
  )
}