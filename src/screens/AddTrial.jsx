import React, { useState } from 'react'
import { CheckCircle2, CalendarClock } from 'lucide-react'
import { ScreenHeader } from '../components/Header'
import { PrimaryButton, formatEsDate, endsInLabel } from '../components/ui'
import { categories } from '../data/mockData'

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-semibold text-ink">{label}</span>
      {children}
    </label>
  )
}

const inputClass =
  'w-full rounded-xl border border-line bg-surface px-3.5 py-3 text-[15px] text-ink outline-none transition focus:border-sabadell-blue'

// Paleta para asignar un color de marca al nuevo trial
const palette = ['#0F172A', '#2563EB', '#DB2777', '#059669', '#D97706', '#7C3AED', '#0891B2']

export default function AddTrial({ go, onSave }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [endIso, setEndIso] = useState('')
  const [category, setCategory] = useState('Productividad')
  const [saved, setSaved] = useState(false)

  const parsed = parseFloat(price.replace(',', '.'))
  const canSave = name.trim().length > 0 && !isNaN(parsed) && parsed >= 0 && endIso

  function handleSave() {
    const trimmed = name.trim()
    onSave({
      name: trimmed,
      initial: trimmed[0]?.toUpperCase() || '?',
      priceAfterTrial: Math.round(parsed * 100) / 100,
      endDate: formatEsDate(endIso),
      endsIn: endsInLabel(endIso) || 'Por confirmar',
      category,
      color: palette[trimmed.length % palette.length],
    })
    setSaved(true)
  }

  if (saved) {
    return (
      <div className="animate-screen flex h-full flex-col">
        <ScreenHeader title="Añadir free trial" onBack={() => go('trials')} />
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <span className="animate-pop flex h-20 w-20 items-center justify-center rounded-full bg-success/15 text-success">
            <CheckCircle2 size={44} strokeWidth={2} />
          </span>
          <h2 className="mt-5 text-xl font-extrabold text-ink">Free trial añadido</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Te avisaremos antes de que termine para que decidas si lo mantienes o lo cancelas.
          </p>
          <div className="mt-8 w-full">
            <PrimaryButton onClick={() => go('trials')}>Ver mis free trials</PrimaryButton>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-screen flex h-full flex-col">
      <ScreenHeader title="Añadir free trial" onBack={() => go('trials')} />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-28 pt-4">
        <div className="space-y-4">
          <Field label="Nombre del servicio">
            <input
              className={inputClass}
              placeholder="Ej. Notion AI"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Precio tras la prueba (€)">
              <input
                className={inputClass}
                placeholder="0,00"
                inputMode="decimal"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </Field>
            <Field label="Categoría">
              <select
                className={inputClass}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="Fecha de fin de la prueba">
            <input
              type="date"
              className={inputClass}
              value={endIso}
              onChange={(e) => setEndIso(e.target.value)}
            />
          </Field>

          {endIso && (
            <div className="flex items-center gap-2 rounded-xl bg-sabadell-soft px-3.5 py-2.5 text-sm text-sabadell-dark">
              <CalendarClock size={16} />
              <span>
                Termina {endsInLabel(endIso) === 'hoy' ? 'hoy' : `en ${endsInLabel(endIso)}`} ·{' '}
                {formatEsDate(endIso)}
              </span>
            </div>
          )}
        </div>

        <p className="mt-6 px-1 text-[11px] text-ink-muted">
          ClearPAI no cancela nada por ti. Programaremos un recordatorio para que no se te pase el
          fin de la prueba.
        </p>
      </div>

      <div className="relative z-40 mb-[68px] border-t border-line bg-surface px-4 py-3">
        <PrimaryButton disabled={!canSave} onClick={handleSave}>
          Guardar free trial
        </PrimaryButton>
      </div>
    </div>
  )
}
