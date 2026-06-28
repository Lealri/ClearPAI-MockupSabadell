import React from 'react'
import { ChevronLeft, Bell } from 'lucide-react'

// Two header variants:
//  - Brand header (dashboard / top-level tabs): blue, with greeting.
//  - Sub-screen header: white, with back button + title.

export function BrandHeader({ name, onBell, notifications = 0 }) {
  return (
    <div className="bg-sabadell-blue px-5 pb-5 pt-3 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 text-[13px] font-extrabold">
            S
          </div>
          <span className="text-[15px] font-bold tracking-tight">
            Sabadell <span className="font-medium text-white/70">·</span> ClearPAI
          </span>
        </div>
        <button
          onClick={onBell}
          className="relative rounded-full p-1.5 transition hover:bg-white/10"
          aria-label="Notificaciones"
        >
          <Bell size={20} strokeWidth={2} />
          {notifications > 0 && (
            <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-slate-900">
              {notifications}
            </span>
          )}
        </button>
      </div>

      <div className="mt-4">
        <h1 className="text-2xl font-extrabold tracking-tight">Hola, {name}</h1>
        <p className="text-sm text-white/80">Tu control inteligente de suscripciones</p>
      </div>
    </div>
  )
}

export function ScreenHeader({ title, subtitle, onBack, action }) {
  return (
    <div className="sticky top-0 z-30 flex items-center gap-2 border-b border-line bg-surface/90 px-3 py-3 backdrop-blur">
      {onBack && (
        <button
          onClick={onBack}
          className="rounded-full p-1.5 text-ink transition hover:bg-slate-100"
          aria-label="Volver"
        >
          <ChevronLeft size={24} strokeWidth={2.2} />
        </button>
      )}
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-lg font-bold leading-tight text-ink">{title}</h1>
        {subtitle && <p className="truncate text-xs text-ink-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
