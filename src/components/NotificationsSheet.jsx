import React from 'react'
import { X, TrendingUp, Clock, BellOff } from 'lucide-react'
import { Badge } from './ui'

// Pocas notificaciones, solo lo relevante (principio de producto de ClearPAI).
const items = [
  {
    id: 'n1',
    icon: TrendingUp,
    tone: 'warning',
    tag: 'Subida de precio',
    title: 'Netflix ha subido de precio',
    detail: 'Ha pasado de 15,99 € a 17,99 €.',
    time: 'Hace 2 días',
  },
  {
    id: 'n2',
    icon: Clock,
    tone: 'blue',
    tag: 'Free trial',
    title: 'Notion AI termina pronto',
    detail: 'Tu prueba gratuita termina en 3 días.',
    time: 'Ayer',
  },
]

export default function NotificationsSheet({ open, onClose }) {
  if (!open) return null
  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end">
      <button
        aria-label="Cerrar"
        onClick={onClose}
        className="animate-fade absolute inset-0 bg-slate-900/40"
      />
      <div className="animate-sheet relative max-h-[80%] overflow-y-auto no-scrollbar rounded-t-3xl bg-canvas pb-6 shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-line bg-canvas px-5 py-4">
          <div>
            <h2 className="text-lg font-extrabold text-ink">Notificaciones</h2>
            <p className="text-xs text-ink-muted">Solo te avisamos de lo relevante</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-ink-muted transition hover:bg-slate-200"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-2.5 px-4 pt-4">
          {items.map((n) => {
            const Icon = n.icon
            return (
              <div
                key={n.id}
                className="flex gap-3 rounded-2xl border border-line bg-surface p-3.5 shadow-card"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    n.tone === 'warning' ? 'bg-amber-50 text-warning' : 'bg-sabadell-soft text-sabadell-blue'
                  }`}
                >
                  <Icon size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <Badge tone={n.tone}>{n.tag}</Badge>
                    <span className="text-[11px] text-ink-muted">{n.time}</span>
                  </div>
                  <p className="text-sm font-bold text-ink">{n.title}</p>
                  <p className="text-xs text-ink-muted">{n.detail}</p>
                </div>
              </div>
            )
          })}

          <div className="flex items-center justify-center gap-2 py-4 text-xs text-ink-muted">
            <BellOff size={14} />
            ClearPAI mantiene las notificaciones al mínimo.
          </div>
        </div>
      </div>
    </div>
  )
}
