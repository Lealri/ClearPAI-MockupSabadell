import React from 'react'
import { CheckCircle2 } from 'lucide-react'

export default function Toast({ message }) {
  if (!message) return null
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-24 z-50 flex justify-center px-6">
      <div className="animate-sheet flex items-center gap-2 rounded-full bg-slate-900/92 px-4 py-2.5 text-sm font-semibold text-white shadow-lg">
        <CheckCircle2 size={16} className="text-green-400" />
        {message}
      </div>
    </div>
  )
}
