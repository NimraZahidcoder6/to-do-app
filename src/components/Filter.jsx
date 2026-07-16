const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
]

export default function Filter({ current, onChange }) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-paper border border-line shrink-0">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          onClick={() => onChange(f.key)}
          aria-pressed={current === f.key}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            current === f.key
              ? 'bg-indigo-600 text-white'
              : 'text-ink/55 hover:text-ink hover:bg-canvas'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}