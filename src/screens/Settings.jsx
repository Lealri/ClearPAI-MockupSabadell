import React, { useState } from 'react'
import { Bell, CreditCard, ShieldCheck, ChevronRight, User } from 'lucide-react'
import { ScreenHeader } from '../components/Header'
import { Card, Toggle } from '../components/ui'

function SettingRow({ label, description, checked, onChange, last }) {
  return (
    <div className={`flex items-center gap-3 py-3.5 ${last ? '' : 'border-b border-line'}`}>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink">{label}</p>
        {description && <p className="mt-0.5 text-xs text-ink-muted">{description}</p>}
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  )
}

function SectionCard({ icon: Icon, title, children }) {
  return (
    <div className="mb-4">
      <div className="mb-2 flex items-center gap-2 px-1">
        <Icon size={16} className="text-sabadell-blue" />
        <h3 className="text-sm font-bold text-ink">{title}</h3>
      </div>
      <Card className="px-4 py-1">{children}</Card>
    </div>
  )
}

export default function Settings({ user }) {
  const [s, setS] = useState({
    priceRise: true,
    trial3days: true,
    chargeAfterCancel: true,
    autoDetect: true,
    allowManual: true,
    reviewLinked: true,
    noBlockWithoutConfirm: true,
    confirmSensitive: true,
  })
  const set = (k) => (v) => setS((prev) => ({ ...prev, [k]: v }))

  return (
    <div className="animate-screen flex h-full flex-col">
      <ScreenHeader title="Ajustes" subtitle="Tu control y tus alertas" />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-28 pt-4">
        {/* Perfil */}
        <Card className="mb-4 flex items-center gap-3 p-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sabadell-soft text-sabadell-blue">
            <User size={24} />
          </span>
          <div className="flex-1">
            <p className="text-[15px] font-bold text-ink">{user.name} García</p>
            <p className="text-xs text-ink-muted">Cuenta Sabadell · ClearPAI activo</p>
          </div>
          <ChevronRight size={18} className="text-slate-300" />
        </Card>

        <SectionCard icon={Bell} title="Alertas">
          <SettingRow
            label="Avisar de subidas superiores a 1,00 €"
            checked={s.priceRise}
            onChange={set('priceRise')}
          />
          <SettingRow
            label="Avisar de free trials 3 días antes"
            checked={s.trial3days}
            onChange={set('trial3days')}
          />
          <SettingRow
            label="Avisar si aparece un cobro tras una baja confirmada"
            checked={s.chargeAfterCancel}
            onChange={set('chargeAfterCancel')}
            last
          />
        </SectionCard>

        <SectionCard icon={CreditCard} title="Suscripciones">
          <SettingRow
            label="Detectar pagos recurrentes automáticamente"
            checked={s.autoDetect}
            onChange={set('autoDetect')}
          />
          <SettingRow
            label="Permitir suscripciones manuales"
            checked={s.allowManual}
            onChange={set('allowManual')}
          />
          <SettingRow
            label="Revisar pagos vinculados"
            checked={s.reviewLinked}
            onChange={set('reviewLinked')}
            last
          />
        </SectionCard>

        <SectionCard icon={ShieldCheck} title="Seguridad">
          <SettingRow
            label="No bloquear pagos sin confirmación"
            description="ClearPAI nunca detiene un cobro sin que tú lo confirmes."
            checked={s.noBlockWithoutConfirm}
            onChange={set('noBlockWithoutConfirm')}
          />
          <SettingRow
            label="Confirmación previa antes de acciones sensibles"
            checked={s.confirmSensitive}
            onChange={set('confirmSensitive')}
            last
          />
        </SectionCard>

        <p className="px-1 pb-2 text-center text-[11px] text-ink-muted">
          ClearPAI · Banco Sabadell · Prototipo de demo
        </p>
      </div>
    </div>
  )
}
