import React, { useState } from 'react'
import { Link2, Check, CheckCircle2, CreditCard } from 'lucide-react'
import { ScreenHeader } from '../components/Header'
import { Card, PrimaryButton, eur } from '../components/ui'
import { bankMovements, categories } from '../data/mockData'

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

export default function AddSubscription({ go, onSaved }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [frequency, setFrequency] = useState('Mensual')
  const [nextCharge, setNextCharge] = useState('')
  const [category, setCategory] = useState('Productividad')
  const [movement, setMovement] = useState(null)
  const [saved, setSaved] = useState(false)

  const canSave = name.trim() && price

  function handleSave() {
    setSaved(true)
  }

  if (saved) {
    return (
      <div className="animate-screen flex h-full flex-col">
        <ScreenHeader title="Añadir suscripción" onBack={() => go('subscriptions')} />
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <span className="animate-pop flex h-20 w-20 items-center justify-center rounded-full bg-success/15 text-success">
            <CheckCircle2 size={44} strokeWidth={2} />
          </span>
          <h2 className="mt-5 text-xl font-extrabold text-ink">Suscripción añadida</h2>
          <p className="mt-2 text-sm text-ink-muted">
            A partir de ahora ClearPAI podrá ayudarte a controlar este pago.
          </p>
          <div className="mt-8 w-full">
            <PrimaryButton onClick={() => go('subscriptions')}>Ver mis suscripciones</PrimaryButton>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-screen flex h-full flex-col">
      <ScreenHeader title="Añadir suscripción manual" onBack={() => go('subscriptions')} />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-28 pt-4">
        <div className="space-y-4">
          <Field label="Nombre del servicio">
            <input
              className={inputClass}
              placeholder="Ej. Canva Pro"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Precio (€)">
              <input
                className={inputClass}
                placeholder="0,00"
                inputMode="decimal"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </Field>
            <Field label="Frecuencia">
              <select
                className={inputClass}
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
              >
                <option>Mensual</option>
                <option>Anual</option>
                <option>Semanal</option>
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Próximo cobro">
              <input
                className={inputClass}
                placeholder="Ej. 7 julio"
                value={nextCharge}
                onChange={(e) => setNextCharge(e.target.value)}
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
        </div>

        {/* Vincular movimiento */}
        <div className="mt-6">
          <div className="mb-1 flex items-center gap-2">
            <Link2 size={16} className="text-sabadell-blue" />
            <h3 className="text-sm font-bold text-ink">Selecciona el pago relacionado</h3>
          </div>
          <p className="mb-3 text-xs text-ink-muted">
            Vincula la suscripción a un movimiento de tu cuenta Sabadell para un mejor seguimiento.
          </p>
          <div className="space-y-2.5">
            {bankMovements.map((m) => {
              const selected = movement === m.id
              return (
                <button
                  key={m.id}
                  onClick={() => setMovement(selected ? null : m.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                    selected
                      ? 'border-sabadell-blue bg-sabadell-soft'
                      : 'border-line bg-surface hover:border-sabadell-blue/30'
                  }`}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                    <CreditCard size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-ink">{m.merchant}</p>
                    <p className="text-xs text-ink-muted">{m.date}</p>
                  </div>
                  <span className="text-sm font-extrabold text-ink">{eur(m.amount)}</span>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                      selected ? 'border-sabadell-blue bg-sabadell-blue text-white' : 'border-slate-300'
                    }`}
                  >
                    {selected && <Check size={12} strokeWidth={3} />}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="relative z-40 mb-[68px] border-t border-line bg-surface px-4 py-3">
        <PrimaryButton disabled={!canSave} onClick={handleSave}>
          Guardar suscripción
        </PrimaryButton>
      </div>
    </div>
  )
}
