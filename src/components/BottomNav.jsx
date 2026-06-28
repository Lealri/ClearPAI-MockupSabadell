import React from 'react'
import { Home, CreditCard, Gift, PiggyBank, Settings } from 'lucide-react'

const tabs = [
  { id: 'dashboard', label: 'Inicio', icon: Home },
  { id: 'subscriptions', label: 'Suscripciones', icon: CreditCard },
  { id: 'trials', label: 'Free trials', icon: Gift },
  { id: 'savings', label: 'Ahorro', icon: PiggyBank },
  { id: 'settings', label: 'Ajustes', icon: Settings },
]

export default function BottomNav({ active, onNavigate }) {
  return (
    <nav className="absolute inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 shadow-nav backdrop-blur">
      <div className="flex items-stretch justify-between px-1 pb-5 pt-1.5">
        {tabs.map((tab) => {
          const isActive = tab.id === active
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className="flex flex-1 flex-col items-center gap-0.5 rounded-lg px-1 py-1.5 transition"
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 2}
                className={isActive ? 'text-sabadell-blue' : 'text-slate-400'}
              />
              <span
                className={`text-[10px] font-semibold leading-none ${
                  isActive ? 'text-sabadell-blue' : 'text-slate-400'
                }`}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
