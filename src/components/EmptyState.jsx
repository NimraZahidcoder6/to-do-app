import { ClipboardList, SearchX } from 'lucide-react'

const COPY = {
  'no-todos': {
    icon: ClipboardList,
    title: 'No tasks yet',
    body: 'Add a task above to start planning your day.',
  },
  'no-results': {
    icon: SearchX,
    title: 'No matches here',
    body: 'Try a different search or filter.',
  },
}

export default function EmptyState({ variant = 'no-todos' }) {
  const { icon: Icon, title, body } = COPY[variant]

  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6 rounded-xl border border-dashed border-line bg-paper/40">
      <span className="flex items-center justify-center w-11 h-11 rounded-full bg-indigo-50 border border-indigo-100 mb-3">
        <Icon size={19} className="text-indigo-500" strokeWidth={2} />
      </span>
      <p className="font-display font-semibold text-base text-ink mb-1">{title}</p>
      <p className="text-sm text-ink/50">{body}</p>
    </div>
  )
}