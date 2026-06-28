import React, { useState } from 'react'
import {
  ExternalLink,
  Mail,
  Copy,
  Check,
  Lock,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Info,
} from 'lucide-react'
import { ScreenHeader } from '../components/Header'
import { Card, PrimaryButton, SecondaryButton, eur, BrandAvatar } from '../components/ui'

const emailText = `Asunto: Solicitud de cancelación de suscripción

Hola,

Quiero solicitar la cancelación de mi suscripción asociada a este correo. Por favor, confirmad la baja del servicio y que no se realizarán próximos cargos.

Gracias.`

function StepDot({ n, active, done }) {
  return (
    <div
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${
        done
          ? 'bg-success text-white'
          : active
            ? 'bg-sabadell-blue text-white'
            : 'bg-slate-200 text-slate-500'
      }`}
    >
      {done ? <Check size={14} strokeWidth={3} /> : n}
    </div>
  )
}

export default function CancelSubscription({ subscription: s, go, onConfirmed }) {
  const [showEmail, setShowEmail] = useState(false)
  const [copied, setCopied] = useState(false)
  const [providerActioned, setProviderActioned] = useState(false)
  const [check1, setCheck1] = useState(false) // he cancelado en el proveedor
  const [check2, setCheck2] = useState(false) // quiero que ClearPAI revise
  const [done, setDone] = useState(false)

  if (!s) return null

  const canConfirm = check1 && check2

  function copyEmail() {
    try {
      navigator.clipboard?.writeText(emailText)
    } catch (e) {
      /* clipboard no disponible en el mockup */
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  if (done) {
    return (
      <div className="animate-screen flex h-full flex-col">
        <ScreenHeader title="Baja confirmada" onBack={() => go('subscriptions')} />
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <span className="animate-pop flex h-20 w-20 items-center justify-center rounded-full bg-success/15 text-success">
            <CheckCircle2 size={44} strokeWidth={2} />
          </span>
          <h2 className="mt-5 text-xl font-extrabold text-ink">Suscripción marcada como cancelada</h2>
          <p className="mt-2 text-sm text-ink-muted">
            ClearPAI revisará futuros cobros relacionados con {s.name} y te avisará si detecta alguno.
          </p>
          <div className="mt-5 w-full rounded-2xl border border-success/20 bg-green-50/70 p-4">
            <p className="text-xs font-medium text-ink-muted">Ahorro estimado</p>
            <p className="text-2xl font-extrabold text-success">{eur(s.price)}/mes</p>
          </div>
          <div className="mt-8 w-full space-y-2.5">
            <PrimaryButton onClick={() => go('savings')}>Ver mi ahorro</PrimaryButton>
            <SecondaryButton onClick={() => go('subscriptions')}>
              Volver a suscripciones
            </SecondaryButton>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-screen flex h-full flex-col">
      <ScreenHeader
        title="Cancelar suscripción"
        subtitle={s.name}
        onBack={() => go('subscription-detail', { id: s.id })}
      />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-28 pt-4">
        {/* Servicio */}
        <div className="mb-4 flex items-center gap-3">
          <BrandAvatar name={s.name} initial={s.initial} color={s.color} size={48} />
          <div>
            <h2 className="text-lg font-extrabold text-ink">{s.name}</h2>
            <p className="text-xs text-ink-muted">{eur(s.price)}/mes</p>
          </div>
        </div>

        {/* Mensaje principal de cancelación segura */}
        <Card className="mb-4 border-sabadell-blue/20 bg-sabadell-soft p-4">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-sabadell-blue" />
            <p className="text-sm font-bold text-sabadell-dark">Cancelación segura</p>
          </div>
          <p className="mt-1.5 text-sm text-sabadell-dark/90">
            Primero debes cancelar la suscripción en el proveedor. Después podrás confirmar la baja
            en ClearPAI para bloquear o revisar futuros cobros relacionados.
          </p>
        </Card>

        {/* PASO 1 — Cancelar en el proveedor */}
        <div className="mb-3 flex items-center gap-2.5">
          <StepDot n={1} active={!providerActioned} done={providerActioned} />
          <h3 className="text-sm font-bold text-ink">Cancela en el proveedor</h3>
        </div>
        <div className="ml-3.5 space-y-2.5 border-l-2 border-line pl-5">
          <PrimaryButton
            icon={ExternalLink}
            onClick={() => {
              setProviderActioned(true)
            }}
          >
            Abrir página de cancelación
          </PrimaryButton>
          <SecondaryButton
            icon={Mail}
            onClick={() => {
              setShowEmail((v) => !v)
              setProviderActioned(true)
            }}
          >
            Preparar email de cancelación
          </SecondaryButton>

          {showEmail && (
            <Card className="animate-sheet overflow-hidden p-0">
              <div className="flex items-center justify-between border-b border-line px-3.5 py-2.5">
                <span className="text-xs font-bold text-ink-muted">Email de cancelación</span>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded-lg bg-sabadell-soft px-2.5 py-1 text-xs font-semibold text-sabadell-blue transition active:scale-95"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? 'Copiado' : 'Copiar'}
                </button>
              </div>
              <pre className="whitespace-pre-wrap px-3.5 py-3 font-sans text-[13px] leading-relaxed text-ink">
                {emailText}
              </pre>
            </Card>
          )}
        </div>

        {/* PASO 2 — Confirmar en ClearPAI */}
        <div className="mb-3 mt-6 flex items-center gap-2.5">
          <StepDot n={2} active={providerActioned && !canConfirm} done={canConfirm} />
          <h3 className="text-sm font-bold text-ink">Confirma la baja en ClearPAI</h3>
        </div>

        {!providerActioned ? (
          <div className="ml-3.5 flex items-start gap-2.5 border-l-2 border-line pl-5 text-sm text-ink-muted">
            <Lock size={16} className="mt-0.5 shrink-0" />
            <p>
              Disponible cuando hayas iniciado la cancelación con el proveedor. Así evitamos bloquear
              un cobro de un servicio que sigue activo.
            </p>
          </div>
        ) : (
          <div className="ml-3.5 space-y-2.5 border-l-2 border-sabadell-blue/30 pl-5">
            <CheckItem
              checked={check1}
              onChange={() => setCheck1((v) => !v)}
              label="He cancelado la suscripción en el proveedor."
            />
            <CheckItem
              checked={check2}
              onChange={() => setCheck2((v) => !v)}
              label="Quiero que ClearPAI revise futuros cobros relacionados."
            />
          </div>
        )}

        {/* PASO 3 — Control de futuros cobros (solo tras confirmar) */}
        <div className="mb-3 mt-6 flex items-center gap-2.5">
          <StepDot n={3} active={canConfirm} done={false} />
          <h3 className="text-sm font-bold text-ink">Revisión de futuros cobros</h3>
        </div>
        <div className="ml-3.5 flex items-start gap-2.5 border-l-2 border-line pl-5 text-sm text-ink-muted">
          <Info size={16} className="mt-0.5 shrink-0" />
          <p>
            Solo tras confirmar la baja, ClearPAI vigilará y te avisará de cualquier cobro
            relacionado con {s.name}. Nunca bloqueamos pagos sin tu confirmación.
          </p>
        </div>
      </div>

      <div className="relative z-40 mb-[68px] border-t border-line bg-surface px-4 py-3">
        <PrimaryButton
          icon={canConfirm ? ArrowRight : Lock}
          disabled={!canConfirm}
          onClick={() => {
            onConfirmed(s.id)
            setDone(true)
          }}
        >
          Confirmar baja y controlar futuros cobros
        </PrimaryButton>
      </div>
    </div>
  )
}

function CheckItem({ checked, onChange, label }) {
  return (
    <button
      onClick={onChange}
      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${
        checked ? 'border-sabadell-blue bg-sabadell-soft' : 'border-line bg-surface'
      }`}
    >
      <span
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition ${
          checked ? 'border-sabadell-blue bg-sabadell-blue text-white' : 'border-slate-300'
        }`}
      >
        {checked && <Check size={13} strokeWidth={3} />}
      </span>
      <span className="text-sm font-medium text-ink">{label}</span>
    </button>
  )
}
