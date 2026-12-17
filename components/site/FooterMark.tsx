'use client'

import { useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { WORDMARK } from './content'

/* The PAWL block wordmark across the footer, made to be played with. The pixels under the pointer light violet and
   fade slowly behind it like a trail; a click sends a pink ripple out from where you pressed. */

const TONE = ['#7a5cff', '#9d7bff', '#c07bef', '#f472d0']

export function FooterMark() {
  const rects = useMemo(() => {
    const out: [number, number][] = []
    WORDMARK.forEach((line, row) =>
      [...line].forEach((ch, x) => {
        if (ch === '█' || ch === '▀') out.push([x, row * 2])
        if (ch === '█' || ch === '▄') out.push([x, row * 2 + 1])
      }),
    )
    return out
  }, [])
  const w = Math.max(...WORDMARK.map((l) => l.trimEnd().length))
  const svg = useRef<SVGSVGElement>(null)
  const [p, setP] = useState<[number, number] | null>(null)
  const [burst, setBurst] = useState<{ x: number; y: number; id: number } | null>(null)

  const at = (e: React.PointerEvent): [number, number] | null => {
    const r = svg.current?.getBoundingClientRect()
    if (!r) return null
    return [((e.clientX - r.left) / r.width) * w, ((e.clientY - r.top) / r.height) * 4]
  }

  return (
    <svg
      ref={svg}
      viewBox={`-0.1 -0.1 ${w + 0.2} 4.2`}
      className="block h-auto w-full cursor-crosshair touch-none select-none"
      onPointerMove={(e) => setP(at(e))}
      onPointerLeave={() => setP(null)}
      onPointerDown={(e) => {
        const q = at(e)
        if (q) setBurst({ x: q[0], y: q[1], id: Date.now() })
      }}
      role="img"
      aria-label="Pawl"
    >
      {rects.map(([x, y]) => {
        const d = p ? Math.hypot(x + 0.5 - p[0], y + 0.5 - p[1]) : 99
        const lit = d < 1.9
        const bd = burst ? Math.hypot(x + 0.5 - burst.x, y + 0.5 - burst.y) : 0
        const style: CSSProperties = {
          fill: lit ? TONE[Math.min(TONE.length - 1, Math.floor(d * 2))] : 'rgb(255 255 255 / .08)',
          transition: lit ? 'fill 90ms ease-out' : 'fill 1.1s ease-out',
          animation: burst ? `pw-burst .7s ease-out ${bd * 55}ms` : undefined,
        }
        return <rect key={`${x}-${y}-${burst?.id ?? 0}`} x={x + 0.04} y={y + 0.04} width={0.92} height={0.92} rx={0.06} style={style} />
      })}
      <style>{`
        @keyframes pw-burst{0%{fill:rgb(255 255 255 / .08)}30%{fill:#f472d0}100%{fill:rgb(255 255 255 / .08)}}
        @media (prefers-reduced-motion:reduce){rect{animation:none!important;transition:none!important}}
      `}</style>
    </svg>
  )
}
