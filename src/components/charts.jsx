import React from 'react'
import { eur } from './ui'

// Simple animated bar chart (mini gráficas del dashboard / ahorro)
export function BarChart({ data, color = '#006DFF', height = 96, valueFormatter = eur, highlightLast = true }) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className="flex items-end gap-2" style={{ height }}>
      {data.map((d, i) => {
        const isLast = i === data.length - 1
        const h = max === 0 ? 4 : Math.max((d.value / max) * (height - 26), 4)
        const active = highlightLast && isLast
        return (
          <div key={d.month} className="flex flex-1 flex-col items-center justify-end gap-1.5">
            <span
              className={`text-[10px] font-semibold ${active ? 'text-sabadell-blue' : 'text-ink-muted'}`}
            >
              {valueFormatter(d.value)}
            </span>
            <div
              className="w-full rounded-t-md animate-bar"
              style={{
                height: h,
                background: active ? color : '#CBD7E6',
                animationDelay: `${i * 70}ms`,
              }}
            />
            <span className="text-[10px] font-medium text-ink-muted">{d.month}</span>
          </div>
        )
      })}
    </div>
  )
}

// Tiny line / sparkline style trend used in the spend card
export function Sparkline({ data, color = '#006DFF', width = 240, height = 56 }) {
  const values = data.map((d) => d.value)
  const max = Math.max(...values)
  const min = Math.min(...values)
  const range = max - min || 1
  const stepX = width / (data.length - 1)
  const points = data.map((d, i) => {
    const x = i * stepX
    const y = height - ((d.value - min) / range) * (height - 8) - 4
    return [x, y]
  })
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ')
  const areaPath = `${path} L${width},${height} L0,${height} Z`
  const last = points[points.length - 1]
  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#spark-fill)" />
      <path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="4" fill={color} />
      <circle cx={last[0]} cy={last[1]} r="7" fill={color} fillOpacity="0.18" />
    </svg>
  )
}
