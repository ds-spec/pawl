'use client'

import { useState } from 'react'
import { MONO } from './blueprint'

/* In the box: twelve line diagrams, one per feature. Each is drawn in 1px strokes on a 64 grid: solid lines for the
   thing, dotted lines for guides, and one small filled square as the only accent. Hover a cell (or tap it) and the
   strokes draw themselves in once, the accent turns violet (orange on Sources, where it marks a citation). */

type Ico = {
  t: string
  line: string[] // solid strokes, drawn in on hover
  dot?: string[] // dotted guides
  acc: [number, number, number?] // the filled square: x, y, size (default 3)
  cite?: boolean
}

const ICONS: Ico[] = [
  {
    t: 'Sources',
    line: ['M20 12h18l8 8v32H20Z', 'M38 12v8h8', 'M25 26h14', 'M25 32h16', 'M25 38h10', 'M25 44h12'],
    dot: ['M42 39.5h12'],
    acc: [37, 38],
    cite: true,
  },
  {
    t: 'Handoff rules',
    line: ['M10 32h17.5', 'M32.5 32a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0', 'M32 30.5C38 30.5 39 20 46 20h4', 'M32 33.5C38 33.5 39 44 46 44'],
    dot: ['M30 12v8', 'M30 44v8'],
    acc: [46, 41, 6],
  },
  {
    t: 'Gaps report',
    line: ['M14 50V30h6v20', 'M23 50V22h6v28', 'M41 50V34h6v16', 'M10 50h44'],
    dot: ['M32 50V26h6v24'],
    acc: [33.5, 19],
  },
  {
    t: 'Any model',
    line: ['M12 18C26 18 30 32 40 32', 'M12 32H40', 'M12 46C26 46 30 32 40 32', 'M45 32a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0', 'M45 32h5'],
    dot: ['M12 12v40'],
    acc: [50.5, 30.5],
  },
  {
    t: 'Self-host',
    line: ['M14 14h36v10H14Z', 'M14 27h36v10H14Z', 'M14 40h36v10H14Z', 'M19 19h10', 'M19 32h10', 'M19 45h10'],
    dot: ['M10 55h44'],
    acc: [43, 30.5],
  },
  {
    t: 'MCP',
    line: ['M10 24h14v16H10Z', 'M40 24h14v16H40Z', 'M24 32h5', 'M29 28h4v8h-4Z', 'M33 30h3', 'M33 34h3'],
    dot: ['M36 32h4'],
    acc: [45, 30, 4],
  },
  {
    t: 'Website widget',
    line: ['M10 14h44v36H10Z', 'M10 21h44', 'M34 36h16v9h-9l-3 3v-3h-4Z'],
    dot: ['M15 28h20', 'M15 33h14'],
    acc: [37, 39],
  },
  {
    t: 'Slack',
    line: ['M12 14h5v5h-5Z', 'M21 16.5h20', 'M18 28h4', 'M24 26h4v4h-4Z', 'M31 28h14', 'M18 38h4', 'M31 38h10'],
    dot: ['M14.5 22v16'],
    acc: [24, 36, 4],
  },
  {
    t: 'Email',
    line: ['M12 18h40v28H12Z', 'M12 18l20 15 20-15'],
    dot: ['M12 46l14-12', 'M52 46L38 34'],
    acc: [30.5, 36],
  },
  {
    t: 'Evals',
    line: ['M10 44h8v-6h8v4h8v-12h8v-8h12'],
    dot: ['M10 32h44', 'M10 52h44'],
    acc: [40.5, 20.5],
  },
  {
    t: 'Re-sync docs',
    line: ['M19 28a14 14 0 0 1 25-6', 'M45 16v7h-7', 'M45 36a14 14 0 0 1-25 6', 'M19 48v-7h7'],
    dot: ['M32 12v6', 'M32 46v6'],
    acc: [30.5, 30.5],
  },
  {
    t: 'Export JSON',
    line: ['M24 14c-4 0-5 2-5 5v7c0 3-2 6-5 6 3 0 5 3 5 6v7c0 3 1 5 5 5', 'M40 14c4 0 5 2 5 5v7c0 3 2 6 5 6-3 0-5 3-5 6v7c0 3-1 5-5 5'],
    dot: ['M27 26h10', 'M27 32h8', 'M27 38h10'],
    acc: [36.5, 30.5],
  },
]

// drawn on a 64 grid, shown at 84px; the stroke is scaled down so it lands on 1 screen pixel
const SIZE = 84
const SW = 64 / SIZE

function Icon({ ico, on, play }: { ico: Ico; on: boolean; play: number }) {
  const [x, y, s = 3] = ico.acc
  return (
    // remounting on each new hover replays the draw-in once; at rest (play 0) the strokes are simply there
    <svg key={play} aria-hidden viewBox="0 0 64 64" width={SIZE} height={SIZE} fill="none" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 overflow-visible">
      {ico.dot?.map((d) => (
        <path key={d} d={d} strokeWidth={SW} strokeDasharray="1 2.5" style={{ stroke: on ? 'rgb(255 255 255 / .4)' : 'rgb(255 255 255 / .24)', transition: 'stroke 300ms ease' }} />
      ))}
      {ico.line.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          strokeWidth={SW}
          className={play ? 'pw-draw' : undefined}
          style={{ stroke: on ? 'rgb(255 255 255 / .92)' : 'rgb(255 255 255 / .6)', transition: 'stroke 300ms ease', animationDelay: `${i * 60}ms` }}
        />
      ))}
      <rect x={x} y={y} width={s} height={s} style={{ fill: on ? (ico.cite ? '#ffa94d' : '#a99dff') : ico.cite ? 'rgb(255 159 67 / .7)' : 'rgb(255 255 255 / .85)', transition: 'fill 200ms ease' }} />
    </svg>
  )
}

export function IconGrid() {
  const [hover, setHover] = useState<number | null>(null)
  const [play, setPlay] = useState(0)
  const enter = (i: number) => {
    if (hover === i) return
    setHover(i)
    setPlay((p) => p + 1)
  }

  return (
    <ul className="grid grid-cols-2 gap-px border-t border-hair bg-hair sm:grid-cols-3 lg:grid-cols-6" onMouseLeave={() => setHover(null)}>
      {ICONS.map((c, i) => {
        const on = hover === i
        return (
          <li
            key={c.t}
            onMouseEnter={() => enter(i)}
            onClick={() => enter(i)}
            className={`relative flex h-[170px] flex-col items-center justify-center gap-4 transition-colors duration-300 sm:h-[210px] ${on ? 'bg-raise' : 'bg-page'}`}
          >
            <span className={`absolute left-3 top-3 ${MONO} transition-colors duration-300 ${on ? 'text-violet-2' : 'text-white/20'}`}>{String(i + 1).padStart(2, '0')}</span>
            <Icon ico={c} on={on} play={on ? play : 0} />
            <span className={`font-mono text-[11.5px] uppercase tracking-[0.08em] transition-colors duration-300 ${on ? 'text-fg' : 'text-mut'}`}>{c.t}</span>
            {(c.t === 'Slack' || c.t === 'Email') && <span className="absolute right-3 top-3 rounded-[2px] bg-white/[0.08] px-1.5 font-mono text-[9.5px] uppercase tracking-[0.06em] text-mut-2">soon</span>}
          </li>
        )
      })}
    </ul>
  )
}
