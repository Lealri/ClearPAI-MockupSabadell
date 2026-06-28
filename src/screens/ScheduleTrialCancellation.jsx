import React, { useState } from 'react'
import { ShieldCheck, BellRing, CheckCircle2, CalendarClock } from 'lucide-react'
import { ScreenHeader } from '../components/Header'
import { Card, PrimaryButton, eur, formatEsDate, BrandAvatar } from '../components/ui'

const presets = ['24 h antes', '48 h antes', '3 días antes']

const inputClass =
  'w-full rounded-xl border border-line bg-surface px-3.5 py-3 text-[15px] text-ink outline-none transition focus:border-sabadell-blue'

export default function ScheduleTrialCancellation({ trial, go, onScheduled }) {
  // Prellenado si ya había un recordatorio (al editar)
  const existing = trial?.reminder
  const startIsCustom = existing?.option === 'Fecha personalizada'
  const [selected, setSelected] = useState(
    startIsCustom ? 'Fecha personalizada' : existing?.option || '3 días antes',
  )
  const [customIso, setCustomIso] = useState(startIsCustom ? existing?.iso || '' : '')
  const [done, setDone] = useState(false)
  const [saved, setSaved] = useState(null)

  if (!trial) return null

  const isCustom = selected === 'Fecha personalizada'
  const canConfirm = !isCustom || !!customIso

  function handleConfirm() {
    const reminder = isCustom
      ? { option: 'Fecha personalizada', iso: customIso, date: formatEsDate(customIso) }
      : { option: selected, iso: null, date: null }
    setSaved(reminder)
    onScheduled(trial.id, reminder)
    setDone(true)
  }

  if (done) {
    return (
      <div className="animate-screen flex h-full flex-col">
        <ScreenHeader title="Recordatorio programado" onBack={() => go('trials')} />
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <span className="animate-pop flex h-20 w-20 items-center justify-center rounded-full bg-success/15 text-success">
            <CheckCircle2 size={44} strokeWidth={2} />
          </span>
          <h2 className="mt-5 text-xl font-extrabold text-ink">Recordatorio programado</h2>
          <p className="mt-2 text-sm text-ink-muted">
            {saved?.option === 'Fecha personalizada' ? (
              <>
                Te avisaremos el <span className="font-semibold text-ink">{saved.date}</span> sobre{' '}
                <span className="font-semibold text-ink">{trial.name}</span>.
              </>
            ) : (
              <>
                Te avisaremos{' '}
                <span className="font-semibold text-ink">{saved?.option?.toLowerCase()}</span> de que
                termine la prueba de <span className="font-semibold text-ink">{trial.name}</span> (
                {trial.endDate}).
              </>
            )}
          </p>
          <p className="mt-1 text-xs text-ink-muted">No cancelaremos nada sin tu confirmación.</p>
          <div className="mt-8 w-full">
            <PrimaryButton onClick={() => go('trials')}>Volver a free trials</PrimaryButton>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-screen flex h-full flex-col">
      <ScreenHeader title="Programar recordatorio" onBack={() => go('trials')} />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-28 pt-4">
        {/* Servicio */}
        <div className="mb-4 flex items-center gap-3">
          <BrandAvatar name={trial.name} initial={trial.initial} color={trial.color} size={52} />
          <div>
            <h2 className="text-xl font-extrabold text-ink">{trial.name}</h2>
            <p className="text-xs text-ink-muted">Prueba gratuita</p>
          </div>
        </div>

        <Card className="mb-4 divide-y divide-line px-4 py-1">
          <div className="flex items-center justify-between py-3">
            <span className="flex items-center gap-2 text-sm text-ink-muted">
              <CalendarClock size={16} /> Fin de prueba
            </span>
            <span className="text-sm font-semibold text-ink">{trial.endDate}</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-sm text-ink-muted">Precio después de la prueba</span>
            <span className="text-sm font-bold text-warning">{eur(trial.priceAfterTrial)}/mes</span>
          </div>
        </Card>

        {/* Selector de aviso */}
        <div className="mb-2 flex items-center gap-2 px-1">
          <BellRing size={16} className="text-sabadell-blue" />
          <h3 className="text-sm font-bold text-ink">¿Cuándo quieres el aviso?</h3>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {[...presets, 'Fecha personalizada'].map((opt) => {
            const active = selected === opt
            return (
              <button
                key={opt}
                onClick={() => setSelected(opt)}
                className={`rounded-xl border px-3 py-3.5 text-sm font-semibold transition ${
                  active
                    ? 'border-sabadell-blue bg-sabadell-soft text-sabadell-dark'
                    : 'border-line bg-surface text-ink-muted'
                }`}
              >
                {opt}
              </button>
            )
          })}
        </div>

        {/* Fecha personalizada */}
        {isCustom && (
          <div className="mt-3">
            <label className="block">
              <span className="mb-1.5 block text-[13px] font-semibold text-ink">
                Elige el día del aviso
              </span>
              <input
                type="date"
                className={inputClass}
                value={customIso}
                onChange={(e) => setCustomIso(e.target.value)}
              />
            </label>
            {customIso && (
              <p className="mt-1.5 px-1 text-xs text-ink-muted">
                Te avisaremos el{' '}
                <span className="font-semibold text-ink">{formatEsDate(customIso)}</span>.
              </p>
            )}
          </div>
        )}

        {/* Mensaje de seguridad */}
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-sabadell-blue/20 bg-sabadell-soft p-4">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-sabadell-blue" />
          <p className="text-sm text-sabadell-dark">
            Te avisaremos antes de que termine la prueba.{' '}
            <span className="font-semibold">No cancelaremos nada sin tu confirmación.</span>
          </p>
        </div>
      </div>

      <div className="relative z-40 mb-[68px] border-t border-line bg-surface px-4 py-3">
        <PrimaryButton icon={BellRing} disabled={!canConfirm} onClick={handleConfirm}>
          {existing ? 'Guardar recordatorio' : 'Programar recordatorio'}
        </PrimaryButton>
      </div>
    </div>
  )
}
