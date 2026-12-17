'use client'

import { useEffect, useRef, useState } from 'react'
import { DOTS, MONO, TAG } from './blueprint'
import { Brand, Logo } from './ui'

/* "Your docs already have the answers. Pawl gives them out." drawn as a schematic, in the site's own language.
   Sources on the left as TUI rows; Pawl as a chip in the middle with one pin per row on each side; straight traces
   from each source into the chip, where orange packets (pages) flow in, and from the chip out to each channel, where
   violet packets (answers) flow out on live channels only. Inside the chip, read → cite → route light in turn. Slack
   and email are wired but dashed and dark: soon. Under it, a log line of answers going out. */

type BrandName = Parameters<typeof Brand>[0]['name']
const SOURCES: [BrandName, string, string, number][] = [
  ['Mintlify', 'docs', 'docs.relay.dev', 214],
  ['GitBook', 'help', 'help.relay.dev', 38],
  ['Notion', 'runbooks', 'notion.so/relay', 12],
  ['GitHub', 'sdk', 'relay/sdk', 6],
]
const OUTS: { b: BrandName; t: string; live: boolean; n: string }[] = [
  { b: 'Website', t: 'widget', live: true, n: '128/24h' },
  { b: 'Claude', t: 'mcp', live: true, n: '12/24h' },
  { b: 'Slack', t: 'slack', live: false, n: '' },
  { b: 'Email', t: 'email', live: false, n: '' },
]
const STAGES = ['read', 'cite', 'route']
const LOG: [string, string, string][] = [
  ['widget', 'Why do our emails land in spam?', '2 src · 3.1s'],
  ['mcp', 'How many times do webhooks retry?', '1 src · 2.4s'],
  ['widget', 'What’s the limit on the free plan?', '2 src · 2.9s'],
  ['widget', 'Can I get a refund?', '→ maya · rule'],
  ['mcp', 'Which regions do you send from?', '1 src · 3.4s'],
]
const ROW = 52
const HEAD = 40
const BAR = 8

function Bars({ n, full }: { n: number; full: boolean }) {
  const on = full ? BAR : Math.max(1, Math.round((n / 214) * BAR))
  return (
    <span aria-hidden className="tracking-[-0.05em]">
      <span className="text-violet-2">{'▰'.repeat(on)}</span>
      <span className="text-white/15">{'▱'.repeat(BAR - on)}</span>
    </span>
  )
}

export function DocsFlow() {
  const [stage, setStage] = useState(0)
  const [log, setLog] = useState(0)
  const [on, setOn] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = box.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!on) return
    const a = setInterval(() => setStage((s) => (s + 1) % STAGES.length), 700)
    const b = setInterval(() => setLog((l) => l + 1), 2100)
    return () => {
      clearInterval(a)
      clearInterval(b)
    }
  }, [on])

  const pinY = (i: number) => HEAD + ROW * i + ROW / 2
  const lines = [0, 1, 2].map((k) => LOG[(log + k) % LOG.length])

  return (
    <div ref={box} className={`border-t border-hair ${DOTS} ${on ? 'pw-on' : ''}`}>
      {/* status bar, like the TUI's */}
      <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-hair bg-page px-5 py-2.5 md:px-10 ${MONO} text-mut-2`}>
        <span className="rounded-[2px] bg-accent px-1.5 text-white">PAWL</span>
        <span>relay</span>
        <span className="text-white/20">│</span>
        <span>4 sources · 270 pages</span>
        <span className="text-white/20 max-sm:hidden">│</span>
        <span className="max-sm:hidden">synced 2m ago</span>
        <span className="ml-auto flex items-center gap-1.5 text-[#8fe0b0]">
          <span className="size-1.5 animate-pulse rounded-full bg-[#4cb782]" />
          answering
        </span>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-y-8 px-5 py-10 md:px-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_340px_minmax(0,1fr)] lg:gap-y-0">
        {/* in: sources */}
        <div className="overflow-hidden rounded-[6px] bg-page shadow-[inset_0_0_0_1px_var(--pw-hair-2)]">
          <p className={`flex items-center border-b border-hair px-4 ${TAG}`} style={{ height: HEAD }}>
            [ in ] sources
            <span className="ml-auto normal-case tracking-normal">pages</span>
          </p>
          {SOURCES.map(([b, t, url, n], i) => (
            <div key={t} className={`flex items-center gap-3 px-4 ${i ? 'border-t border-white/[0.05]' : ''}`} style={{ height: ROW }}>
              <Brand name={b} size={20} />
              <span className="min-w-0">
                <span className={`block truncate ${MONO} text-fg`}>{t}</span>
                <span className={`block truncate font-mono text-[10.5px] leading-[14px] text-mut-2`}>{url}</span>
              </span>
              <span className={`ml-auto flex shrink-0 items-center gap-2.5 ${MONO}`}>
                <span className="hidden sm:inline">
                  <Bars n={n} full />
                </span>
                <span className="w-7 text-right tabular-nums text-fg-2">{n}</span>
              </span>
            </div>
          ))}
        </div>

        {/* the chip and its traces */}
        <div className="relative hidden lg:block" style={{ height: HEAD + ROW * 4 }}>
          {SOURCES.map((_, i) => (
            <span key={`l${i}`} className="absolute left-0 h-px w-[64px] overflow-hidden bg-white/[0.16]" style={{ top: pinY(i) }}>
              <span className="pw-pkt-in absolute -top-[1.5px] size-[4px] bg-[#ff9f43]" style={{ animationDelay: `${i * 0.35}s` }} />
            </span>
          ))}
          {OUTS.map((o, i) => (
            <span
              key={`r${i}`}
              className={`absolute right-0 h-px w-[64px] overflow-hidden ${o.live ? 'bg-white/[0.16]' : 'bg-[repeating-linear-gradient(90deg,rgb(255_255_255/.12)_0_3px,transparent_3px_7px)]'}`}
              style={{ top: pinY(i) }}
            >
              {o.live && <span className="pw-pkt-out absolute -top-[1.5px] size-[4px] bg-violet-2" style={{ animationDelay: `${0.9 + i * 0.5}s` }} />}
            </span>
          ))}

          {/* the chip */}
          <div className="absolute inset-x-[64px] rounded-[6px] bg-[#0d0d0f] shadow-[inset_0_0_0_1px_rgb(255_255_255/.2),0_0_0_6px_rgb(255_255_255/.025)]" style={{ top: HEAD - 6, bottom: -6 }}>
            {[0, 1, 2, 3].map((i) => (
              <span key={`pl${i}`} className="absolute -left-[5px] h-[5px] w-[6px] bg-white/40" style={{ top: pinY(i) - HEAD + 6 - 2 }} />
            ))}
            {OUTS.map((o, i) => (
              <span key={`pr${i}`} className={`absolute -right-[5px] h-[5px] w-[6px] ${o.live ? 'bg-violet-2' : 'bg-white/20'}`} style={{ top: pinY(i) - HEAD + 6 - 2 }} />
            ))}
            {[0, 1, 2, 3].map((i) => (
              <span key={`ll${i}`} className="absolute left-2 font-mono text-[9px] leading-none text-white/25" style={{ top: pinY(i) - HEAD + 6 - 3 }}>
                in{i}
              </span>
            ))}
            {[0, 1, 2, 3].map((i) => (
              <span key={`lr${i}`} className="absolute right-2 font-mono text-[9px] leading-none text-white/25" style={{ top: pinY(i) - HEAD + 6 - 3 }}>
                out{i}
              </span>
            ))}
            {/* the notch on top, like a real package */}
            <span className="absolute left-1/2 top-0 h-[5px] w-5 -translate-x-1/2 rounded-b-full bg-white/[0.12]" />

            <div className="flex h-full flex-col items-center justify-center gap-4 px-5">
              <span className="grid size-10 place-items-center rounded-[6px] bg-white text-page">
                <Logo size={18} />
              </span>
              <div className="flex items-center gap-1.5">
                {STAGES.map((s, i) => (
                  <span key={s} className="flex items-center gap-1.5">
                    {i > 0 && <span className="text-white/20">→</span>}
                    <span
                      className={`rounded-[3px] px-1.5 py-0.5 font-mono text-[11px] transition-colors duration-150 ${
                        stage === i ? 'bg-accent text-white' : 'bg-white/[0.05] text-mut-2'
                      }`}
                    >
                      {s}
                    </span>
                  </span>
                ))}
              </div>
              <p className="whitespace-nowrap font-mono text-[10.5px] text-mut-2">0 guessed · all cited</p>
            </div>
          </div>
        </div>

        {/* the chip, stacked, on phones */}
        <div className="flex items-center justify-center gap-3 rounded-[6px] bg-[#0d0d0f] py-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/.2)] lg:hidden">
          <span className="grid size-8 place-items-center rounded-[5px] bg-white text-page">
            <Logo size={14} />
          </span>
          {STAGES.map((s, i) => (
            <span key={s} className={`rounded-[3px] px-1.5 py-0.5 font-mono text-[11px] ${stage === i ? 'bg-accent text-white' : 'bg-white/[0.05] text-mut-2'}`}>
              {s}
            </span>
          ))}
        </div>

        {/* out: channels */}
        <div className="overflow-hidden rounded-[6px] bg-page shadow-[inset_0_0_0_1px_var(--pw-hair-2)]">
          <p className={`flex items-center border-b border-hair px-4 ${TAG}`} style={{ height: HEAD }}>
            [ out ] channels
            <span className="ml-auto normal-case tracking-normal">answers</span>
          </p>
          {OUTS.map((o, i) => (
            <div key={o.t} className={`flex items-center gap-3 px-4 ${i ? 'border-t border-white/[0.05]' : ''} ${o.live ? '' : 'opacity-45'}`} style={{ height: ROW }}>
              <span className="font-mono text-[10.5px] text-white/25">OUT/0{i + 1}</span>
              <Brand name={o.b} size={20} />
              <span className={`${MONO} text-fg`}>{o.t}</span>
              {o.live ? (
                <span className={`ml-auto flex items-center gap-3 ${MONO}`}>
                  <span className="tabular-nums text-fg-2">{o.n}</span>
                  <span className="flex items-center gap-1.5 text-[#8fe0b0]">
                    <span className="size-1.5 rounded-full bg-[#4cb782]" />
                    live
                  </span>
                </span>
              ) : (
                <span className={`ml-auto flex items-center gap-1.5 ${MONO} text-mut-2`}>
                  <span className="size-1.5 rounded-full shadow-[inset_0_0_0_1px_rgb(255_255_255/.4)]" />
                  soon
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* the log */}
      <div className={`border-t border-hair bg-page px-5 py-3 md:px-10 ${MONO}`}>
        {lines.map(([ch, q, r], k) => (
          <p key={`${log}-${k}`} className={`flex gap-3 truncate ${k === 2 ? 'text-fg-2' : 'text-mut-2'} ${k === 2 && on ? 'pw-logline' : ''}`} style={{ opacity: 0.45 + k * 0.275 }}>
            <span className="w-[52px] shrink-0 text-white/30">{ch}</span>
            <span className="text-violet-2">←</span>
            <span className="min-w-0 truncate">{q}</span>
            <span className={`ml-auto shrink-0 ${r.startsWith('→') ? 'text-[#f2c94c]' : 'text-[#ff9f43]'}`}>{r}</span>
          </p>
        ))}
      </div>

      <style>{`
        .pw-pkt-in,.pw-pkt-out{opacity:0}
        .pw-on .pw-pkt-in{animation:pw-pkt 1.4s linear infinite}
        .pw-on .pw-pkt-out{animation:pw-pkt 1.4s linear infinite}
        @keyframes pw-pkt{0%{left:-4px;opacity:0}10%{opacity:1}90%{opacity:1}100%{left:100%;opacity:0}}
        .pw-logline{animation:pw-logline .3s ease-out}
        @keyframes pw-logline{from{opacity:0;transform:translateY(4px)}}
        @media (prefers-reduced-motion:reduce){.pw-pkt-in,.pw-pkt-out{display:none}}
      `}</style>
    </div>
  )
}
