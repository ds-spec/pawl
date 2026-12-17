import type { ReactNode } from 'react'
import { Face } from './ui'
import { Px, Tile } from './icons'
import { IconGrid } from './IconGrid'
import { DocsFlow } from './DocsFlow'
import type { IconKey } from './icons'
import { Big, Intro, MONO, Row, TAG } from './blueprint'
import { Audit } from './Audit'
import { Playground } from './Playground'

/* The middle of the page: the numbers with their proof, the problem as a live audit, Pawl between your docs and
   your customers, Try it, and what's in the box. The violet dither only rises on hover. */

export function Sections() {
  return (
    <>
      <Stats />
      <Problem />
      <Solution />
      <Playground />
      <Features />
    </>
  )
}

/* ---------- the numbers ---------- */

function Stats() {
  const cells: { tag: string; k: IconKey; v: string; l: string; proof: ReactNode }[] = [
    { tag: 'Sourced', k: 'doc', v: '100%', l: 'of sentences link to a line', proof: <LinkedLines /> },
    { tag: 'Median', k: 'clock', v: '3.8s', l: 'from question to answer', proof: <Timeline /> },
    { tag: 'Guessed', k: 'fork', v: '0', l: 'unsure goes to a person', proof: <Fork /> },
    { tag: 'License', k: 'lock', v: 'MIT', l: 'your server, your model key', proof: <Yours /> },
  ]
  return (
    <Row tag="At a glance" n={1} label="Pawl at a glance">
      <div className="px-5 py-12 md:px-10 md:py-16">
        <Big dim="Fast for your customers." bright="Safe for you." />
      </div>
      <div className="grid grid-cols-1 border-t border-hair sm:grid-cols-2 lg:grid-cols-4">
        {cells.map((c) => (
          <div key={c.tag} className="group relative flex flex-col overflow-hidden border-hair px-5 pb-20 pt-6 md:px-8 max-sm:[&:not(:last-child)]:border-b sm:max-lg:[&:nth-child(-n+2)]:border-b sm:max-lg:[&:nth-child(odd)]:border-r lg:[&:not(:last-child)]:border-r">
            <div className="relative flex items-center gap-3">
              <Tile k={c.k} />
              <p className={TAG}>{c.tag}</p>
            </div>
            <p className="relative mt-8 text-[56px] font-light leading-none tracking-[-0.045em] text-fg md:text-[64px]">{c.v}</p>
            <p className="relative mt-3 text-[13.5px] text-mut">{c.l}</p>
            <div className="relative mt-8 h-[92px]">{c.proof}</div>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes pw-play{from{left:0}to{left:100%}}
        @keyframes pw-dash{to{stroke-dashoffset:0}}
        .pw-wire{stroke-dasharray:3 3;animation:pw-flow 1.2s linear infinite}
        @keyframes pw-flow{to{stroke-dashoffset:-12}}
        @media (prefers-reduced-motion:reduce){.pw-wire,.pw-playhead{animation:none!important}}
      `}</style>
    </Row>
  )
}

/* three sentences, each wired to the line of the page it came from */
function LinkedLines() {
  const ys = [12, 46, 80]
  const ws = [92, 70, 84]
  const hit = [20, 44, 68]
  return (
    <svg viewBox="0 0 240 92" className="h-full w-full" fill="none">
      {ys.map((y, i) => (
        <g key={y}>
          <rect x="0" y={y - 4} width={ws[i]} height="8" rx="2" className="fill-white/[0.14]" />
          <text x={ws[i] + 6} y={y + 3.5} className="fill-[#ff9f43] font-mono text-[9px]">[{i + 1}]</text>
          <path d={`M${ws[i] + 24} ${y} C 160 ${y}, 160 ${hit[i]}, 186 ${hit[i]}`} className="pw-wire stroke-[#ff9f43]/60" strokeWidth="1" />
        </g>
      ))}
      <rect x="186.5" y="4.5" width="52" height="83" rx="4" className="fill-white/[0.03] stroke-white/[0.14]" />
      {[12, 20, 28, 36, 44, 52, 60, 68, 76].map((y) => (
        <rect key={y} x="194" y={y - 1.5} width={hit.includes(y) ? 38 : 30} height="3" rx="1" className={hit.includes(y) ? 'fill-[#ff9f43]' : 'fill-white/[0.12]'} />
      ))}
    </svg>
  )
}

/* read, write, cite, with a playhead running the 3.8 seconds */
function Timeline() {
  const parts: [string, string, number][] = [
    ['read', 'bg-accent', 24],
    ['write', 'bg-violet-2/50', 55],
    ['cite', 'bg-[#ff9f43]/70', 21],
  ]
  return (
    <div className="pt-3">
      <div className="relative">
        <div className="flex h-6 gap-[3px]">
          {parts.map(([l, c, w]) => (
            <span key={l} className={`rounded-[2px] ${c}`} style={{ width: `${w}%` }} />
          ))}
        </div>
        <span className="pw-playhead absolute -bottom-1.5 -top-1.5 w-px bg-white shadow-[0_0_0_1px_rgb(0_0_0/.5)]" style={{ animation: 'pw-play 3.8s linear infinite' }} />
      </div>
      <div className={`mt-3 flex ${MONO} text-mut-2`}>
        {parts.map(([l, , w]) => (
          <span key={l} style={{ width: `${w}%` }}>
            {l}
          </span>
        ))}
      </div>
      <div className={`mt-1 flex justify-between ${MONO} text-white/25`}>
        <span>0s</span>
        <span>3.8s</span>
      </div>
    </div>
  )
}

/* one question splits: sure goes out answered, unsure goes to Maya */
function Fork() {
  return (
    <div className="relative h-full">
      <svg viewBox="0 0 120 92" className="absolute inset-y-0 left-0 h-full w-[120px]" fill="none">
        <circle cx="8" cy="46" r="5" className="fill-violet-2" />
        <path d="M14 46 H40 C60 46, 60 18, 84 18 H112" className="pw-wire stroke-[#8fe0b0]/70" strokeWidth="1.2" />
        <path d="M14 46 H40 C60 46, 60 74, 84 74 H112" className="pw-wire stroke-[#f2c94c]/70" strokeWidth="1.2" />
      </svg>
      <span className="absolute left-[124px] top-[6px] flex items-center gap-2">
        <span className="grid size-6 place-items-center rounded-full bg-[#0f2a1c] text-[#8fe0b0]">
          <Px k="check" className="size-3" />
        </span>
        <span className={`${MONO} text-fg-2`}>answered</span>
      </span>
      <span className="absolute left-[124px] top-[62px] flex items-center gap-2">
        <Face name="Maya Chen" size={24} />
        <span className={`${MONO} text-fg-2`}>@maya</span>
      </span>
    </div>
  )
}

/* your server and your key, nothing in between */
function Yours() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center gap-2">
        {(
          [
            ['server', 'your server'],
            ['lock', 'your key'],
          ] as [IconKey, string][]
        ).map(([k, l], i) => (
          <span key={l} className="flex items-center gap-2">
            {i > 0 && <span className="h-px w-5 bg-white/20" />}
            <span className="flex items-center gap-2 rounded-[4px] px-2 py-1.5 shadow-[inset_0_0_0_1px_var(--pw-hair-2)]">
              <Px k={k} className="size-3 text-violet-2" />
              <span className={`${MONO} text-fg-2`}>{l}</span>
            </span>
          </span>
        ))}
      </div>
      <div className={`rounded-[4px] bg-[#0b0b0c] px-3 py-2 ${MONO} shadow-[0_0_0_1px_rgb(255_255_255/.07)]`}>
        <p className="text-mut">
          <span className="text-violet-2">$</span> docker compose up
        </p>
        <p className="text-[#8fe0b0]">✓ pawl on :3000</p>
      </div>
    </div>
  )
}

/* ---------- the problem ---------- */

function Problem() {
  return (
    <Row tag="The problem" n={2} label="The problem">
      <Intro dim="One made-up answer" bright="costs you a customer." />
      <Audit />
    </Row>
  )
}

/* ---------- Pawl between your docs and your customers ---------- */

function Solution() {
  return (
    <Row tag="The solution" n={3} label="The solution">
      <div className="px-5 py-16 md:px-10 md:py-20">
        <Big dim="Your docs already have the answers." bright="Pawl gives them out." />
      </div>
      <DocsFlow />
    </Row>
  )
}

/* ---------- in the box ---------- */

function Features() {
  return (
    <Row id="features" tag="Features" n={5} label="Features">
      <div className="px-5 py-12 md:px-10 md:py-16">
        <Big dim="Everything in the box." bright="Nothing to build." />
      </div>
      <IconGrid />
    </Row>
  )
}
