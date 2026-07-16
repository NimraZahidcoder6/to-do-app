import { CalendarCheck2 } from 'lucide-react'

export default function Navbar() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <header className="border-b border-line bg-canvas/85 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-pink text white">
            <CalendarCheck2 size={16} strokeWidth={2.2} />
          </span>
          <span className="font-display font-semibold text-xl tracking-tight text-ink">
            Daybook
          </span>
        </div>
        <span className="font-mono text-xs text-ink/50 tracking-wide">{today}</span>
      </div>
    </header>
  )
}