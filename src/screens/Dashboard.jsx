import React from 'react'
import {
  TrendingUp,
  ShieldCheck,
  ArrowUpRight,
  ChevronRight,
  Gift,
  CreditCard,
  Plus,
  AlertTriangle,
  Sparkles,
} from 'lucide-react'
import { BrandHeader } from '../components/Header'
import { Card, Badge, eur, BrandAvatar } from '../components/ui'
import { Sparkline } from '../components/charts'

function QuickStat({ label, value, tone = 'ink' }) {
  const toneClass = {
    ink: 'text-ink',
    warning: 'text-warning',
    success: 'text-success',
    blue: 'text-sabadell-blue',
  }[tone]
  return (
    <div className="flex flex-col rounded-xl border border-line bg-surface px-3 py-2.5">
      <span className={`text-xl font-extrabold leading-tight ${toneClass}`}>{value}</span>
      <span className="text-[11px] font-medium leading-tight text-ink-muted">{label}</span>
    </div>
  )
}

function ActionChip({ icon: Icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-1 flex-col items-center gap-1.5 rounded-xl border border-line bg-surface px-2 py-3 text-center transition active:scale-[0.97] hover:border-sabadell-blue/40 hover:bg-sabadell-soft"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sabadell-soft text-sabadell-blue">
        <Icon size={18} strokeWidth={2.2} />
      </span>
      <span className="text-[11px] font-semibold leading-tight text-ink">{label}</span>
    </button>
  )
}

export default function Dashboard({ user, spendHistory, alerts, summary, onBell, notifications, go }) {
  const diff = spendHistory[spendHistory.length - 1].value - spendHistory[spendHistory.length - 2].value

  return (
    <div className="animate-screen h-full overflow-y-auto no-scrollbar pb-28">
      <BrandHeader name={user.name} onBell={onBell} notifications={notifications} />

      <div className="-mt-3 space-y-4 rounded-t-3xl bg-canvas px-4 pt-5">
        {/* Gasto mensual */}
        <Card className="overflow-hidden p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[13px] font-medium text-ink-muted">Gasto mensual en suscripciones</p>
              <p className="mt-1 text-[34px] font-extrabold leading-none tracking-tight text-ink">
                {eur(user.monthlySubscriptionSpend)}
              </p>
            </div>
            <Badge tone={diff > 0 ? 'warning' : 'success'} icon={ArrowUpRight}>
              {diff > 0 ? '+' : ''}
              {eur(diff)}
            </Badge>
          </div>
          <p className="mt-1 text-xs text-ink-muted">
            {diff > 0 ? '+' : ''}
            {eur(diff)} vs mes anterior
          </p>
          <div className="mt-4">
            <Sparkline data={spendHistory} />
            <div className="mt-1 flex justify-between">
              {spendHistory.map((d) => (
                <span key={d.month} className="text-[10px] font-medium text-ink-muted">
                  {d.month}
                </span>
              ))}
            </div>
          </div>
        </Card>

        {/* Ahorro */}
        <Card className="flex items-center gap-3 border-success/20 bg-green-50/60 p-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
            <ShieldCheck size={22} strokeWidth={2.2} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-bold text-ink">
              Has ahorrado {eur(user.monthlySavings)} este mes
            </p>
            <p className="text-xs text-ink-muted">ClearPAI ha evitado un cobro innecesario.</p>
          </div>
          <button
            onClick={() => go('savings')}
            className="shrink-0 text-success transition hover:opacity-70"
            aria-label="Ver ahorro"
          >
            <ChevronRight size={20} />
          </button>
        </Card>

        {/* Alertas inteligentes */}
        <div>
          <div className="mb-2 flex items-center gap-2 px-1">
            <AlertTriangle size={16} className="text-warning" strokeWidth={2.4} />
            <h3 className="text-sm font-bold text-ink">
              {alerts.length} elementos requieren atención
            </h3>
          </div>
          <div className="space-y-2.5">
            {alerts.map((a) => (
              <button
                key={a.id}
                onClick={a.onClick}
                className="flex w-full items-center gap-3 rounded-2xl border border-line bg-surface p-3 text-left shadow-card transition active:scale-[0.99] hover:border-sabadell-blue/30"
              >
                <BrandAvatar name={a.name} initial={a.initial} color={a.color} size={42} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[15px] font-bold text-ink">{a.name}</p>
                    <Badge tone={a.tone}>{a.tag}</Badge>
                  </div>
                  <p className="truncate text-xs text-ink-muted">{a.detail}</p>
                </div>
                <ChevronRight size={18} className="shrink-0 text-slate-300" />
              </button>
            ))}
          </div>
        </div>

        {/* Resumen rápido */}
        <div>
          <h3 className="mb-2 px-1 text-sm font-bold text-ink">Resumen rápido</h3>
          <div className="grid grid-cols-2 gap-2.5">
            <QuickStat label="Suscripciones activas" value={summary.activeSubscriptions} />
            <QuickStat label="Free trials" value={summary.activeTrials} tone="blue" />
            <QuickStat label="Servicios con subida" value={summary.priceIncreases} tone="warning" />
            <QuickStat label="Posible ahorro" value={eur(summary.potentialSavings)} tone="success" />
          </div>
        </div>

        {/* Acciones rápidas */}
        <div>
          <h3 className="mb-2 px-1 text-sm font-bold text-ink">Acciones rápidas</h3>
          <div className="flex gap-2.5">
            <ActionChip icon={CreditCard} label="Ver suscripciones" onClick={() => go('subscriptions')} />
            <ActionChip icon={Plus} label="Añadir suscripción" onClick={() => go('add-subscription')} />
            <ActionChip icon={Gift} label="Revisar free trials" onClick={() => go('trials')} />
          </div>
        </div>

        {/* Pie informativo */}
        <div className="flex items-start gap-2 px-1 pt-1 text-[11px] text-ink-muted">
          <Sparkles size={14} className="mt-0.5 shrink-0 text-sabadell-blue" />
          <p>
            ClearPAI solo te avisa de lo relevante. Encontrarás el resto de la información dentro de
            cada sección, sin notificaciones innecesarias.
          </p>
        </div>
      </div>
    </div>
  )
}
