import React, { useState } from 'react'
import {
  Clock,
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  BellRing,
  XCircle,
  Pencil,
  Plus,
  BadgeCheck,
} from 'lucide-react'
import { ScreenHeader } from '../components/Header'
import {
  Card,
  Badge,
  Modal,
  PrimaryButton,
  SecondaryButton,
  GhostButton,
  eur,
  statusTone,
  BrandAvatar,
} from '../components/ui'

const inputClass =
  'w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-[15px] text-ink outline-none transition focus:border-sabadell-blue'

export default function Trials({ trials, go, onKeep, onEdit }) {
  const [keepId, setKeepId] = useState(null) // prueba pendiente de confirmar "Mantener"
  const [editTrial, setEditTrial] = useState(null) // prueba en edición

  const visible = trials.filter((t) => t.status !== 'Cancelada')
  const potentialSpend = visible.reduce((acc, t) => acc + t.priceAfterTrial, 0)
  const keepTarget = trials.find((t) => t.id === keepId)

  return (
    <div className="animate-screen flex h-full flex-col">
      <ScreenHeader
        title="Free trials"
        subtitle="Evita cobros inesperados"
        action={
          <button
            onClick={() => go('add-trial')}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-sabadell-blue text-white transition active:scale-95"
            aria-label="Añadir free trial"
          >
            <Plus size={20} strokeWidth={2.4} />
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-28 pt-4">
        {/* Resumen */}
        <Card className="mb-4 overflow-hidden border-warning/20 p-0">
          <div className="bg-amber-50/70 p-4">
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-warning" strokeWidth={2.4} />
              <p className="text-[15px] font-bold text-ink">{visible.length} free trials activos</p>
            </div>
            <p className="mt-1 text-sm text-ink-muted">
              Posible gasto si no cancelas:{' '}
              <span className="font-bold text-warning">{eur(potentialSpend)}</span>
            </p>
          </div>
        </Card>

        <div className="space-y-3">
          {visible.map((t) => {
            const scheduled = t.status === 'Recordatorio programado'
            return (
              <Card key={t.id} className="p-4">
                <div className="flex items-center gap-3">
                  <BrandAvatar name={t.name} initial={t.initial} color={t.color} size={46} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-bold text-ink">{t.name}</p>
                    <p className="flex items-center gap-1 text-xs text-ink-muted">
                      <CalendarClock size={12} /> Termina en {t.endsIn} · {t.endDate}
                    </p>
                  </div>
                  <button
                    onClick={() => setEditTrial(t)}
                    aria-label="Editar prueba"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink-muted transition hover:bg-slate-50 active:scale-95"
                  >
                    <Pencil size={15} />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between rounded-xl bg-canvas px-3 py-2.5">
                  <span className="text-xs text-ink-muted">Precio tras la prueba</span>
                  <span className="text-sm font-extrabold text-ink">
                    {eur(t.priceAfterTrial)}/mes
                  </span>
                </div>

                {scheduled && (
                  <div className="mt-3 flex items-center gap-2 rounded-xl bg-sabadell-soft px-3 py-2.5 text-sm text-sabadell-dark">
                    <BellRing size={16} />
                    <span className="font-semibold">
                      Recordatorio programado
                      {t.reminder?.date ? ` · te avisaremos el ${t.reminder.date}` : ''}
                    </span>
                  </div>
                )}

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <PrimaryButton
                    icon={XCircle}
                    className="px-2 py-2.5 text-sm"
                    onClick={() => go('cancel-trial', { id: t.id })}
                  >
                    Cancelar prueba
                  </PrimaryButton>
                  <SecondaryButton
                    icon={BellRing}
                    className="px-2 py-2.5 text-sm"
                    onClick={() => go('schedule-cancel', { id: t.id })}
                  >
                    {scheduled ? 'Editar recordatorio' : 'Programar aviso'}
                  </SecondaryButton>
                </div>

                <GhostButton className="mt-1.5 py-2 text-sm" onClick={() => setKeepId(t.id)}>
                  Mantener suscripción
                </GhostButton>
              </Card>
            )
          })}

          {visible.length === 0 && (
            <p className="py-10 text-center text-sm text-ink-muted">
              No tienes free trials activos ahora mismo.
            </p>
          )}
        </div>

        <p className="mt-4 px-1 text-[11px] text-ink-muted">
          No cancelaremos nada automáticamente. Solo te avisaremos antes de que termine cada prueba.
        </p>
      </div>

      {/* Popup: confirmar "Mantener" -> pasar a suscripciones activas */}
      <Modal open={!!keepTarget} onClose={() => setKeepId(null)} title="¿Mantener esta suscripción?">
        {keepTarget && (
          <>
            <div className="mb-4 flex items-center gap-3">
              <BrandAvatar
                name={keepTarget.name}
                initial={keepTarget.initial}
                color={keepTarget.color}
                size={46}
              />
              <div>
                <p className="text-[15px] font-bold text-ink">{keepTarget.name}</p>
                <p className="text-xs text-ink-muted">
                  Pasará a costar {eur(keepTarget.priceAfterTrial)}/mes
                </p>
              </div>
            </div>
            <div className="mb-4 flex items-start gap-2.5 rounded-xl bg-sabadell-soft p-3.5 text-sm text-sabadell-dark">
              <BadgeCheck size={18} className="mt-0.5 shrink-0 text-sabadell-blue" />
              <p>
                Dejará de ser una prueba gratuita y la moveremos a tus{' '}
                <span className="font-semibold">suscripciones activas</span> para seguir controlando
                sus cobros.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <SecondaryButton onClick={() => setKeepId(null)}>Cancelar</SecondaryButton>
              <PrimaryButton
                icon={CheckCircle2}
                onClick={() => {
                  const id = keepTarget.id
                  setKeepId(null)
                  onKeep(id)
                }}
              >
                Sí, mantener
              </PrimaryButton>
            </div>
          </>
        )}
      </Modal>

      {/* Popup: editar precio tras la prueba y fecha de fin */}
      <Modal open={!!editTrial} onClose={() => setEditTrial(null)} title="Editar free trial">
        {editTrial && (
          <EditTrialForm
            key={editTrial.id}
            trial={editTrial}
            onCancel={() => setEditTrial(null)}
            onSave={(changes) => {
              onEdit(editTrial.id, changes)
              setEditTrial(null)
            }}
          />
        )}
      </Modal>
    </div>
  )
}

function EditTrialForm({ trial, onCancel, onSave }) {
  const [price, setPrice] = useState(String(trial.priceAfterTrial).replace('.', ','))
  const [endsIn, setEndsIn] = useState(trial.endsIn || '')
  const [endDate, setEndDate] = useState(trial.endDate || '')

  const parsed = parseFloat(price.replace(',', '.'))
  const valid = !isNaN(parsed) && parsed >= 0 && endDate.trim().length > 0

  return (
    <>
      <div className="mb-4 flex items-start gap-2.5 rounded-xl bg-amber-50/70 p-3.5 text-xs text-ink-muted">
        <AlertCircle size={16} className="mt-0.5 shrink-0 text-warning" />
        <p>
          Ajusta el precio o la fecha si las condiciones del servicio han cambiado y no las estamos
          monitorizando automáticamente.
        </p>
      </div>

      <label className="mb-3 block">
        <span className="mb-1.5 block text-[13px] font-semibold text-ink">
          Precio tras la prueba (€/mes)
        </span>
        <input
          className={inputClass}
          inputMode="decimal"
          placeholder="0,00"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </label>

      <div className="mb-5 grid grid-cols-2 gap-3">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-semibold text-ink">Tiempo restante</span>
          <input
            className={inputClass}
            placeholder="Ej. 5 días"
            value={endsIn}
            onChange={(e) => setEndsIn(e.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-semibold text-ink">Fecha de fin</span>
          <input
            className={inputClass}
            placeholder="Ej. 4 julio"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <SecondaryButton onClick={onCancel}>Cancelar</SecondaryButton>
        <PrimaryButton
          disabled={!valid}
          onClick={() =>
            onSave({
              priceAfterTrial: Math.round(parsed * 100) / 100,
              endsIn: endsIn.trim(),
              endDate: endDate.trim(),
            })
          }
        >
          Guardar cambios
        </PrimaryButton>
      </div>
    </>
  )
}
