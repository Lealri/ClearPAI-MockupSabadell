import React from 'react'
import {
  TrendingUp,
  Calendar,
  Cpu,
  Hand,
  Tag,
  FileText,
  XCircle,
  CheckCircle2,
  Info,
  BadgeCheck,
} from 'lucide-react'
import { ScreenHeader } from '../components/Header'
import { Card, Badge, PrimaryButton, SecondaryButton, GhostButton, eur, statusTone, BrandAvatar } from '../components/ui'

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <span className="flex items-center gap-2 text-sm text-ink-muted">
        <Icon size={16} /> {label}
      </span>
      <span className="text-sm font-semibold text-ink">{value}</span>
    </div>
  )
}

export default function SubscriptionDetail({ subscription: s, go, onMarkReviewed }) {
  if (!s) return null
  const hasIncrease = s.status === 'Subida detectada' && s.previousPrice
  const isCancelled = s.status === 'Cancelada'
  const diff = hasIncrease ? s.price - s.previousPrice : 0
  const maxHist = Math.max(...s.history.map((h) => h.value))

  return (
    <div className="animate-screen flex h-full flex-col">
      <ScreenHeader title={s.name} subtitle="Detalle de suscripción" onBack={() => go('subscriptions')} />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-28 pt-4">
        {/* Encabezado servicio */}
        <div className="mb-4 flex items-center gap-3">
          <BrandAvatar name={s.name} initial={s.initial} color={s.color} size={52} />
          <div>
            <h2 className="text-xl font-extrabold text-ink">{s.name}</h2>
            <p className="flex items-center gap-1 text-xs text-ink-muted">
              {s.detection === 'Manual' ? <Hand size={12} /> : <Cpu size={12} />}
              {s.detection === 'Manual'
                ? 'Añadida manualmente'
                : 'Suscripción detectada automáticamente'}
            </p>
          </div>
        </div>

        {/* Precio actual */}
        <Card className="mb-3 p-4">
          <p className="text-[13px] font-medium text-ink-muted">Precio actual</p>
          <div className="mt-1 flex items-end gap-2">
            <span className="text-3xl font-extrabold tracking-tight text-ink">{eur(s.price)}</span>
            <span className="pb-1 text-sm text-ink-muted">/{s.frequency.toLowerCase()}</span>
          </div>
        </Card>

        {isCancelled && (
          <Card className="mb-3 flex items-center gap-3 border-success/20 bg-green-50/60 p-4">
            <BadgeCheck size={22} className="shrink-0 text-success" />
            <div>
              <p className="text-sm font-bold text-ink">Suscripción cancelada</p>
              <p className="text-xs text-ink-muted">
                ClearPAI está revisando futuros cobros relacionados.
              </p>
            </div>
          </Card>
        )}

        {/* Alerta de subida */}
        {hasIncrease && (
          <Card className="mb-3 border-warning/30 bg-amber-50/70 p-4">
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-warning" strokeWidth={2.4} />
              <p className="text-sm font-bold text-ink">Subida de precio detectada</p>
            </div>
            <p className="mt-1.5 text-sm text-ink-muted">
              Antes pagabas <span className="font-semibold text-ink">{eur(s.previousPrice)}</span>.
              Ahora pagas <span className="font-semibold text-ink">{eur(s.price)}</span>.
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-warning/15 px-3 py-1.5 text-sm font-bold text-warning">
              Diferencia: +{eur(diff)}/mes
            </div>
          </Card>
        )}

        {/* Histórico de pagos */}
        <Card className="mb-3 p-4">
          <p className="mb-3 text-sm font-bold text-ink">Histórico de pagos</p>
          <div className="space-y-2.5">
            {s.history.map((h) => {
              const isPeak = h.value === maxHist && hasIncrease
              return (
                <div key={h.month} className="flex items-center gap-3">
                  <span className="w-12 text-xs font-medium text-ink-muted">{h.month}</span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(h.value / maxHist) * 100}%`,
                        background: isPeak ? '#F59E0B' : '#006DFF',
                      }}
                    />
                  </div>
                  <span
                    className={`w-16 text-right text-sm font-semibold ${
                      isPeak ? 'text-warning' : 'text-ink'
                    }`}
                  >
                    {eur(h.value)}
                  </span>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Datos */}
        <Card className="mb-3 divide-y divide-line px-4 py-1">
          <InfoRow icon={Calendar} label="Próximo cobro" value={s.nextCharge} />
          <InfoRow icon={Tag} label="Categoría" value={s.category} />
          <InfoRow
            icon={s.detection === 'Manual' ? Hand : Cpu}
            label="Detección"
            value={s.detection}
          />
          <div className="flex items-center justify-between py-2.5">
            <span className="flex items-center gap-2 text-sm text-ink-muted">
              <Info size={16} /> Estado
            </span>
            <Badge tone={statusTone(s.status)}>{s.status}</Badge>
          </div>
        </Card>

        {/* Explicación */}
        {hasIncrease && (
          <p className="mb-4 px-1 text-xs text-ink-muted">
            ClearPAI ha detectado un cambio en el importe recurrente asociado a esta suscripción.
          </p>
        )}

        {/* Acciones */}
        {!isCancelled && (
          <div className="space-y-2.5">
            <SecondaryButton icon={FileText}>Revisar condiciones</SecondaryButton>
            <PrimaryButton icon={XCircle} onClick={() => go('cancel-subscription', { id: s.id })}>
              Cancelar suscripción
            </PrimaryButton>
            {hasIncrease && (
              <GhostButton icon={CheckCircle2} onClick={() => onMarkReviewed(s.id)}>
                Marcar como revisada
              </GhostButton>
            )}
          </div>
        )}

        <p className="mt-4 px-1 text-[11px] text-ink-muted">
          ClearPAI solo te avisará de cambios relevantes. Puedes ajustar los umbrales desde
          configuración.
        </p>
      </div>
    </div>
  )
}
