import React from 'react'
import { ShieldCheck, TrendingUp, Trophy, Sparkles } from 'lucide-react'
import { ScreenHeader } from '../components/Header'
import { Card, eur } from '../components/ui'
import { BarChart } from '../components/charts'

export default function Savings({ monthlySavings, savingsHistory, achievements }) {
  const yearly = monthlySavings * 12

  return (
    <div className="animate-screen flex h-full flex-col">
      <ScreenHeader title="Tu ahorro" subtitle="El valor que genera ClearPAI" />

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-28 pt-4">
        {/* Card principal */}
        <Card className="mb-4 overflow-hidden border-success/20 p-0">
          <div className="bg-gradient-to-br from-success to-green-600 p-5 text-white">
            <div className="flex items-center gap-2 text-white/90">
              <ShieldCheck size={18} />
              <span className="text-sm font-semibold">Ahorro de este mes</span>
            </div>
            <p className="mt-2 text-[40px] font-extrabold leading-none tracking-tight">
              {eur(monthlySavings)}
            </p>
            <p className="mt-2 text-sm text-white/90">
              Equivale a {eur(yearly)} al año si mantienes este ritmo.
            </p>
          </div>
        </Card>

        {/* Evolución */}
        <Card className="mb-4 p-4">
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp size={16} className="text-success" />
            <h3 className="text-sm font-bold text-ink">Evolución del ahorro</h3>
          </div>
          <BarChart data={savingsHistory} color="#16A34A" height={120} />
        </Card>

        {/* Logros */}
        <div className="mb-4">
          <div className="mb-2 flex items-center gap-2 px-1">
            <Trophy size={16} className="text-warning" />
            <h3 className="text-sm font-bold text-ink">Logros</h3>
          </div>
          <div className="space-y-2.5">
            {achievements.map((a) => (
              <Card key={a.title} className="flex items-center gap-3 p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                  <Trophy size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-ink">{a.title}</p>
                  <p className="text-xs text-ink-muted">{a.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Refuerzo positivo */}
        <div className="flex items-center gap-3 rounded-2xl bg-sabadell-soft p-4">
          <Sparkles size={20} className="shrink-0 text-sabadell-blue" />
          <p className="text-sm font-semibold text-sabadell-dark">
            Vas por buen camino. Tu dinero está mejor protegido.
          </p>
        </div>
      </div>
    </div>
  )
}
