import React from 'react'
import { Signal, Wifi, BatteryFull } from 'lucide-react'

// Phone frame that centers a 390x844 viewport on desktop, with a faux status bar.
export default function MobileShell({ children }) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-5 px-4 py-6">
      <div className="text-center">
        <p className="text-sm font-semibold text-slate-500">Banco Sabadell · ClearPAI</p>
        <p className="text-xs text-slate-400">Prototipo de demo — datos ficticios</p>
      </div>

      <div
        className="relative overflow-hidden rounded-[2.6rem] border-[10px] border-slate-900 bg-canvas shadow-device"
        style={{ width: 390, height: 844 }}
      >
        {/* Notch */}
        <div className="pointer-events-none absolute left-1/2 top-0 z-50 h-7 w-40 -translate-x-1/2 rounded-b-2xl bg-slate-900" />

        {/* Status bar */}
        <div className="relative z-40 flex h-11 items-center justify-between bg-sabadell-blue px-6 pt-1 text-white">
          <span className="text-[13px] font-semibold">9:41</span>
          <div className="flex items-center gap-1.5">
            <Signal size={15} strokeWidth={2.4} />
            <Wifi size={15} strokeWidth={2.4} />
            <BatteryFull size={17} strokeWidth={2.2} />
          </div>
        </div>

        {/* App content */}
        <div className="relative h-[calc(844px-44px)]">{children}</div>
      </div>

      <p className="max-w-sm text-center text-xs text-slate-400">
        Mockup sin backend. Las cancelaciones, bloqueos y emails son simulados.
      </p>
    </div>
  )
}
