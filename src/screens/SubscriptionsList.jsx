import React, { useState } from 'react'
import { Search, ChevronRight, Plus, Cpu, Hand } from 'lucide-react'
import { ScreenHeader } from '../components/Header'
import { Badge, BrandAvatar, eur, statusTone } from '../components/ui'

const filters = ['Todas', 'Activas', 'Subida de precio', 'Manuales', 'Detectadas']

function matchesFilter(sub, filter) {
  switch (filter) {
    case 'Activas':
      return sub.status === 'Activa'
    case 'Subida de precio':
      return sub.status === 'Subida detectada'
    case 'Manuales':
      return sub.detection === 'Manual'
    case 'Detectadas':
      return sub.detection === 'Automática'
    default:
      return true
  }
}

export default function SubscriptionsList({ subscriptions, go }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('Todas')

  const visible = subscriptions.filter(
    (s) => matchesFilter(s, filter) && s.name.toLowerCase().includes(query.toLowerCase()),
  )

  const total = subscriptions
    .filter((s) => s.status !== 'Cancelada')
    .reduce((acc, s) => acc + s.price, 0)

  return (
    <div className="animate-screen flex h-full flex-col">
      <ScreenHeader
        title="Suscripciones"
        subtitle="Controla tus pagos recurrentes"
        action={
          <button
            onClick={() => go('add-subscription')}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-sabadell-blue text-white transition active:scale-95"
            aria-label="Añadir suscripción"
          >
            <Plus size={20} strokeWidth={2.4} />
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-28 pt-3">
        {/* Total */}
        <div className="mb-3 flex items-baseline justify-between rounded-2xl bg-sabadell-soft px-4 py-3">
          <span className="text-sm font-semibold text-sabadell-dark">Total mensual</span>
          <span className="text-xl font-extrabold text-sabadell-dark">{eur(total)}</span>
        </div>

        {/* Buscador */}
        <div className="relative mb-3">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar suscripción"
            className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-3 text-[15px] text-ink outline-none transition focus:border-sabadell-blue"
          />
        </div>

        {/* Filtros */}
        <div className="-mx-4 mb-3 flex gap-2 overflow-x-auto no-scrollbar px-4">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition ${
                filter === f
                  ? 'border-sabadell-blue bg-sabadell-blue text-white'
                  : 'border-line bg-surface text-ink-muted'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Lista */}
        <div className="space-y-2.5">
          {visible.map((s) => (
            <button
              key={s.id}
              onClick={() => go('subscription-detail', { id: s.id })}
              className="flex w-full items-center gap-3 rounded-2xl border border-line bg-surface p-3.5 text-left shadow-card transition active:scale-[0.99] hover:border-sabadell-blue/30"
            >
              <BrandAvatar name={s.name} initial={s.initial} color={s.color} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[15px] font-bold text-ink">{s.name}</p>
                  <span className="shrink-0 text-[15px] font-extrabold text-ink">{eur(s.price)}</span>
                </div>
                <div className="mt-0.5 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1 text-[11px] text-ink-muted">
                    {s.detection === 'Manual' ? <Hand size={12} /> : <Cpu size={12} />}
                    {s.detection} · {s.nextCharge}
                  </span>
                </div>
                <div className="mt-1.5">
                  <Badge tone={statusTone(s.status)}>{s.status}</Badge>
                </div>
              </div>
              <ChevronRight size={18} className="shrink-0 text-slate-300" />
            </button>
          ))}

          {visible.length === 0 && (
            <p className="py-10 text-center text-sm text-ink-muted">
              No hay suscripciones para este filtro.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
