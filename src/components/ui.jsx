import React from 'react'
import { X } from 'lucide-react'

// ---------- Helpers ----------
export const eur = (value) =>
  new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
  }).format(value)

// Formatea una fecha ISO (yyyy-mm-dd) a "1 de julio". Si no es válida, devuelve el valor tal cual.
export function formatEsDate(iso) {
  if (!iso) return ''
  const d = new Date(`${iso}T00:00:00`)
  if (isNaN(d.getTime())) return iso
  return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long' }).format(d)
}

// Días desde hoy hasta una fecha ISO (puede ser negativo).
export function daysUntil(iso) {
  if (!iso) return null
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const d = new Date(`${iso}T00:00:00`)
  if (isNaN(d.getTime())) return null
  return Math.round((d - today) / 86400000)
}

// Etiqueta tipo "5 días" / "1 día" / "hoy".
export function endsInLabel(iso) {
  const n = daysUntil(iso)
  if (n == null) return ''
  if (n <= 0) return 'hoy'
  if (n === 1) return '1 día'
  return `${n} días`
}

// ---------- Brand avatar (logo placeholder) ----------
export function BrandAvatar({ name, initial, color = '#0F172A', size = 44 }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-2xl font-bold text-white"
      style={{ width: size, height: size, background: color, fontSize: size * 0.42 }}
      aria-hidden="true"
    >
      {initial || name?.[0]}
    </div>
  )
}

// ---------- Card ----------
export function Card({ className = '', children, ...props }) {
  return (
    <div
      className={`rounded-2xl border border-line bg-surface shadow-card ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

// ---------- Modal (bottom sheet) ----------
export function Modal({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div className="absolute inset-0 z-[60] flex items-end justify-center">
      <button
        type="button"
        aria-label="Cerrar"
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40"
      />
      <div className="animate-sheet relative z-10 w-full rounded-t-3xl border-t border-line bg-surface px-5 pb-6 pt-5 shadow-2xl">
        <div className="mb-3 flex items-start justify-between gap-3">
          {title && <h3 className="text-lg font-extrabold text-ink">{title}</h3>}
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-muted transition hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

// ---------- Badge ----------
const badgeStyles = {
  neutral: 'bg-slate-100 text-ink-muted',
  blue: 'bg-sabadell-soft text-sabadell-dark',
  success: 'bg-green-50 text-success',
  warning: 'bg-amber-50 text-warning',
  danger: 'bg-red-50 text-danger',
}

export function Badge({ tone = 'neutral', children, className = '', icon: Icon }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${badgeStyles[tone]} ${className}`}
    >
      {Icon && <Icon size={13} strokeWidth={2.4} />}
      {children}
    </span>
  )
}

// Map a subscription/trial status string to a badge tone
export function statusTone(status) {
  switch (status) {
    case 'Subida detectada':
    case 'Requiere revisión':
      return 'warning'
    case 'Cancelada':
      return 'neutral'
    case 'Recordatorio programado':
    case 'Añadida manualmente':
      return 'blue'
    case 'Cancelación programada':
    case 'Activa':
      return 'success'
    default:
      return 'neutral'
  }
}

// ---------- Buttons ----------
export function PrimaryButton({ children, className = '', icon: Icon, ...props }) {
  return (
    <button
      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sabadell-blue px-4 py-3.5 text-[15px] font-semibold text-white shadow-sm transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
      {...props}
    >
      {Icon && <Icon size={18} strokeWidth={2.2} />}
      {children}
    </button>
  )
}

export function SecondaryButton({ children, className = '', icon: Icon, ...props }) {
  return (
    <button
      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sabadell-blue/40 bg-surface px-4 py-3.5 text-[15px] font-semibold text-sabadell-blue transition active:scale-[0.98] hover:bg-sabadell-soft ${className}`}
      {...props}
    >
      {Icon && <Icon size={18} strokeWidth={2.2} />}
      {children}
    </button>
  )
}

export function GhostButton({ children, className = '', icon: Icon, ...props }) {
  return (
    <button
      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-[15px] font-semibold text-ink-muted transition active:scale-[0.98] hover:bg-slate-50 ${className}`}
      {...props}
    >
      {Icon && <Icon size={18} strokeWidth={2.2} />}
      {children}
    </button>
  )
}

// ---------- Section title ----------
export function SectionTitle({ children, action }) {
  return (
    <div className="mb-2.5 flex items-center justify-between">
      <h3 className="text-sm font-bold tracking-wide text-ink-muted uppercase">{children}</h3>
      {action}
    </div>
  )
}

// ---------- Toggle switch ----------
export function Toggle({ checked, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        checked ? 'bg-sabadell-blue' : 'bg-slate-300'
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-[22px]' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}
