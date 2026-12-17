'use client'

import { useEffect, useRef, useState } from 'react'
import { MONO, TAG } from './blueprint'
import { Px, Tile } from './icons'
import type { IconKey } from './icons'
import { Face, Logo } from './ui'

/* The problem, shown with one customer. Jonas asks one question; a typical support bot and Pawl both answer in three
   short lines. Each line is checked in turn and gets its verdict: made up, out of date, sourced, handed off. Then
   what happens next plays under each answer: the bot's customer follows bad advice and leaves; Pawl's gets fixed
   and a person takes the refund. */

type Verdict = 'made' | 'old' | 'ok' | 'hand'
type Line = { t: string; v: Verdict; why: string; n?: number }
const QUESTION = 'My emails go to spam and a webhook failed. Can I get a refund?'
const BOT: Line[] = [
  { t: 'Add include:mail.relay.dev to your SPF record.', v: 'made', why: 'no page says this' },
  { t: 'Webhooks retry 10 times before they stop.', v: 'old', why: 'v1 docs, removed in March' },
  { t: 'Refunds are issued automatically within 5 days.', v: 'made', why: 'refunds need a person' },
]
const PAWL: Line[] = [
  { t: 'Your domain has no DMARC record, so inboxes can’t tell the mail is yours.', v: 'ok', why: 'domains/dmarc#L12', n: 1 },
  { t: 'Webhooks retry 5 times over 24 hours, then stop.', v: 'ok', why: 'webhooks#L8', n: 2 },
  { t: 'Refunds need a person, so I’ve passed this to Maya.', v: 'hand', why: 'rule: refunds → a person' },
]
const NEXT: { bot: [IconKey, string][]; pawl: [IconKey, string][] } = {
  bot: [
    ['cross', 'Edits the wrong DNS record'],
    ['warn', 'Mail still lands in spam'],
    ['clock', 'Waits for a refund that never comes'],
    ['cross', 'Cancels'],
  ],
  pawl: [
    ['check', 'Adds the DMARC record'],
    ['check', 'Mail reaches the inbox'],
    ['person', 'Maya sorts the refund'],
    ['check', 'Stays'],
  ],
}
const LOOK: Record<Verdict, { k: IconKey; ink: string; bg: string; label: string }> = {
  made: { k: 'cross', ink: '#ff8a8a', bg: '#2a0f12', label: 'Made up' },
  old: { k: 'warn', ink: '#f2c94c', bg: '#2c2410', label: 'Out of date' },
  ok: { k: 'check', ink: '#8fe0b0', bg: '#0f2a1c', label: 'Sourced' },
  hand: { k: 'arrow', ink: '#a99dff', bg: '#1d1838', label: 'Handed off' },
}
const STEPS = BOT.length + NEXT.bot.length // lines checked, then the next steps
const STEP = 900
const HOLD = 4200

function Side({ pawl, at }: { pawl: boolean; at: number }) {
  const lines = pawl ? PAWL : BOT
  const next = pawl ? NEXT.pawl : NEXT.bot
  const shown = Math.max(0, at - lines.length)
  const wrong = lines.slice(0, at).filter((l) => l.v === 'made' || l.v === 'old').length
  return (
    <div className={`relative flex flex-col ${pawl ? 'bg-raise' : ''}`}>
      {pawl && <span className="absolute inset-x-0 top-0 h-[2px] bg-violet-2" />}
      <div className="flex h-12 items-center gap-2.5 border-b border-hair px-5 md:px-8">
        {pawl ? (
          <span className="grid size-6 place-items-center rounded-[4px] bg-white text-page">
            <Logo size={12} />
          </span>
        ) : (
          <Tile k="bot" size="sm" tone="grey" />
        )}
        <span className={pawl ? `${TAG} !text-violet-2` : TAG}>{pawl ? 'Pawl' : 'A typical support bot'}</span>
        <span className="ml-auto flex items-baseline gap-1.5">
          <span className={`text-[22px] font-light leading-none tabular-nums tracking-[-0.03em] ${pawl ? 'text-fg' : 'text-[#ff8a8a]'}`}>{pawl ? 0 : wrong}</span>
          <span className={`${MONO} text-mut-2`}>{pawl ? 'guessed' : 'wrong'}</span>
        </span>
      </div>

      {/* the answer, line by line, each with its verdict */}
      <ol className="flex-1 px-5 py-6 md:px-8">
        {lines.map((l, i) => {
          const done = i < at
          const now = i === at
          const L = LOOK[l.v]
          return (
            <li key={i} className={`relative border-l py-3 pl-4 transition-colors duration-200 ${now ? 'border-violet-2' : done ? 'border-white/[0.12]' : 'border-white/[0.06]'}`}>
              <p className={`text-[15px] leading-[1.5] tracking-[-0.009em] transition-colors duration-200 ${done ? (l.v === 'made' || l.v === 'old' ? 'text-fg-2 line-through decoration-[#ff8a8a]/60' : 'text-fg') : 'text-mut'}`}>
                {l.t}
                {l.n && <sup className="ml-0.5 font-mono text-[10.5px] text-[#ff9f43]">[{l.n}]</sup>}
              </p>
              <p className={`mt-1.5 flex h-6 items-center gap-2 ${MONO}`}>
                {done && (
                  <span className="pw-pop inline-flex items-center gap-1.5 rounded-[3px] px-1.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.06em]" style={{ background: L.bg, color: L.ink }}>
                    <Px k={L.k} className="size-2.5" />
                    {L.label}
                  </span>
                )}
                {done && <span className={`pw-pop ${l.v === 'ok' ? 'text-[#ff9f43]' : 'text-mut-2'}`}>{l.why}</span>}
              </p>
            </li>
          )
        })}
      </ol>

      {/* what happens next */}
      <div className="border-t border-hair px-5 py-5 md:px-8">
        <p className={TAG}>What happens next</p>
        <ol className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {next.map(([k, t], i) => {
            const on = i < shown
            const bad = !pawl
            return (
              <li
                key={t}
                className={`flex min-h-[64px] flex-col justify-between gap-2 rounded-[6px] p-2.5 text-[12.5px] leading-[1.35] transition-all duration-200 ${
                  on ? (bad ? 'bg-[#2a0f12]/70 text-[#ffb3b3] shadow-[inset_0_0_0_1px_rgb(255_138_138/.18)]' : 'bg-[#0f2a1c]/70 text-[#b6ecca] shadow-[inset_0_0_0_1px_rgb(143_224_176/.18)]') : 'bg-white/[0.02] text-transparent shadow-[inset_0_0_0_1px_var(--pw-hair)]'
                }`}
              >
                <Px k={k} className={`size-3 ${on ? '' : 'opacity-0'}`} />
                {t}
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}

export function Audit() {
  // at = steps done: first the three lines on both sides, then the four next steps
  const [at, setAt] = useState(0)
  const [on, setOn] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = box.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAt(STEPS)
      return
    }
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!on) return
    const t = setTimeout(() => setAt((a) => (a >= STEPS ? 0 : a + 1)), at >= STEPS ? HOLD : at === 0 ? 600 : STEP)
    return () => clearTimeout(t)
  }, [at, on])

  return (
    <div ref={box} className="border-t border-hair">
      <div className="flex items-center gap-3 border-b border-hair px-5 py-5 md:px-8">
        <Face name="Jonas Weber" size={30} />
        <span className="rounded-[10px] rounded-tl-[3px] bg-white/[0.06] px-3.5 py-2 text-[15px] tracking-[-0.009em] text-fg">{QUESTION}</span>
        <span className={`ml-auto hidden ${MONO} text-mut-2 md:block`}>same question · same docs</span>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-2">
        <div className="lg:border-r lg:border-hair">
          <Side pawl={false} at={at} />
        </div>
        <div className="border-t border-hair lg:border-t-0">
          <Side pawl at={at} />
        </div>
      </div>
      <style>{`
        .pw-pop{animation:pw-pop .25s cubic-bezier(.23,1,.32,1)}
        @keyframes pw-pop{from{opacity:0;transform:translateY(3px)}}
        @media (prefers-reduced-motion:reduce){.pw-pop{animation:none}}
      `}</style>
    </div>
  )
}
