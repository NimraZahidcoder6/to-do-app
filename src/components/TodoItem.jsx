import { useEffect, useRef, useState } from 'react'
import { Check, Trash2, Pencil, Clock } from 'lucide-react'

const PRIORITY_BAR = {
  low: 'bg-emerald-500',
  medium: 'bg-amber-500',
  high: 'bg-rose-500',
}

function getDueInfo(dueDate, dueTime, completed) {
  if (!dueDate) return null

  const due = new Date(`${dueDate}T${dueTime || '23:59'}`)
  const now = new Date()
  const todayStr = now.toISOString().slice(0, 10)

  const dateLabel = due.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  const timeLabel = dueTime
    ? due.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    : null

  let tone = 'bg-slate-100 text-slate-600 border-slate-200'
  let tag = null

  if (!completed) {
    if (due < now) {
      tone = 'bg-rose-50 text-rose-600 border-rose-200'
      tag = 'Overdue'
    } else if (dueDate === todayStr) {
      tone = 'bg-amber-50 text-amber-700 border-amber-200'
      tag = 'Today'
    }
  }

  const label = timeLabel ? `${dateLabel} · ${timeLabel}` : dateLabel
  return { label, tag, tone }
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing) inputRef.current?.focus()
  }, [isEditing])

  function saveEdit() {
    const trimmed = draft.trim()
    if (trimmed) onEdit(todo.id, { text: trimmed })
    else setDraft(todo.text)
    setIsEditing(false)
  }

  const dueInfo = getDueInfo(todo.dueDate, todo.dueTime, todo.completed)

  return (
    <li
      className={`group relative flex items-start gap-3 pl-4 pr-3 py-3 rounded-xl border transition-all animate-fadeUp overflow-hidden ${
        todo.completed ? 'bg-canvas/60 border-line' : 'bg-paper border-line hover:border-indigo-200'
      }`}
    >
      <span className={`absolute left-0 top-0 bottom-0 w-1 ${PRIORITY_BAR[todo.priority] || PRIORITY_BAR.medium}`} />

      <button
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark as not done' : 'Mark as done'}
        aria-pressed={todo.completed}
        className={`shrink-0 mt-0.5 flex items-center justify-center w-5 h-5 rounded-md border-2 transition-all ${
          todo.completed
            ? 'bg-indigo-600 border-indigo-600 animate-pop'
            : 'border-ink/25 hover:border-indigo-500'
        }`}
      >
        {todo.completed && <Check size={12} className="text-white" strokeWidth={3} />}
      </button>

      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') saveEdit()
              if (e.key === 'Escape') {
                setDraft(todo.text)
                setIsEditing(false)
              }
            }}
            className="w-full bg-transparent text-sm text-ink border-b border-indigo-400 focus:outline-none py-0.5"
          />
        ) : (
          <span
            onDoubleClick={() => setIsEditing(true)}
            className={`block text-sm leading-snug ${
              todo.completed ? 'text-ink/40 line-through' : 'text-ink'
            }`}
          >
            {todo.text}
          </span>
        )}

        {dueInfo && (
          <div className="mt-1.5 flex items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-mono text-[11px] ${dueInfo.tone}`}
            >
              <Clock size={11} strokeWidth={2.2} />
              {dueInfo.label}
            </span>
            {dueInfo.tag && (
              <span className="text-[10px] font-semibold uppercase tracking-wide text-current opacity-80">
                {dueInfo.tag}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity shrink-0">
        <button
          onClick={() => setIsEditing(true)}
          aria-label="Edit task"
          className="p-1.5 rounded-lg text-ink/40 hover:text-indigo-600 hover:bg-indigo-50"
        >
          <Pencil size={14} />
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          aria-label="Delete task"
          className="p-1.5 rounded-lg text-ink/40 hover:text-rose-600 hover:bg-rose-50"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </li>
  )
}