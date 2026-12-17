'use client'

import { Dither } from './Dither'
import { REPO_LIVE, WORDMARK } from './content'
import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { SlideArrow } from './icons'
import { BlockButton } from './BlockButton'

/* The hero, after Firecrawl (dark): big hairline cells, faint pixel glyphs in a few,
   bracket tags in the corners, character dust around the centre.
   Terminal, after opencode, Crush and Ghostty: a real TUI, not a picture of a window. A block-letter wordmark,
   boxes with their label cut into the top border, a spinner and a block progress bar while it reads, footnotes in
   the answer, a status line at the bottom, a block cursor. Everything sits on one character grid. */

const OR = 'text-[#ff9f43]'
const SPIN = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏']

/* a scripted run: the stage advances on its own and loops; `at` counts ticks inside the stage */
function useRun(stages: number[], ms = 90) {
  const [s, setS] = useState(0)
  const [at, setAt] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => {
      setS((x) => (x + 1) % stages.length)
      setAt(0)
    }, stages[s])
    return () => clearTimeout(t)
  }, [s, stages])
  useEffect(() => {
    const i = setInterval(() => setAt((x) => x + 1), ms)
    return () => clearInterval(i)
  }, [ms])
  return [s, at] as const
}

/* a box whose label sits in the top border, like a lipgloss panel */
function Box({ label, right, children, tone = 'dim' }: { label?: string; right?: ReactNode; children: ReactNode; tone?: 'dim' | 'violet' | 'orange' }) {
  const border = tone === 'violet' ? 'border-[#6e5bff]/70' : tone === 'orange' ? 'border-[#ff9f43]/45' : 'border-white/[0.14]'
  const ink = tone === 'violet' ? 'text-violet-2' : tone === 'orange' ? OR : 'text-mut-2'
  return (
    <div className={`relative rounded-[4px] border px-3 pb-2 pt-3 ${border}`}>
      {label && <span className={`absolute -top-[9px] left-2 bg-[#0b0b0d] px-1.5 text-[11px] leading-[16px] ${ink}`}>{label}</span>}
      {right && <span className="absolute -top-[9px] right-2 bg-[#0b0b0d] px-1.5 text-[11px] leading-[16px] text-mut-2">{right}</span>}
      {children}
    </div>
  )
}

const FRAME = 'bg-[#0b0b0d] font-mono text-[12.5px] leading-[20px]'

/* ---------- Terminal A: the TUI ---------- */

const FILES: [string, string, boolean][] = [
  ['domains/dmarc.md', '42 lines', true],
  ['domains/index.md', '18 lines', true],
  ['sending/spf.md', '31 lines', false],
  ['limits.md', '12 lines', false],
]
const STAGES = [1800, 2600, 1800, 4200]

function Tui() {
  // 0 typing, 1 reading, 2 answering, 3 done
  const [stage, at] = useRun(STAGES)
  const q = 'why do our emails land in spam?'
  const typed = stage === 0 ? q.slice(0, Math.min(q.length, at + 1)) : q
  const read = stage === 1 ? Math.min(FILES.length, Math.floor(at / 6) + 1) : stage > 1 ? FILES.length : 0
  const bar = stage === 1 ? Math.min(12, Math.floor(at / 2.3)) : 12
  const ans = 'Your domain has no DMARC record, so inboxes can’t tell your mail is really yours.'
  const shownAns = stage === 2 ? ans.slice(0, Math.min(ans.length, at * 5)) : ans

  return (
    <div className={`flex h-full flex-col overflow-hidden text-fg-2 ${FRAME}`}>
      <div className="flex items-end justify-between gap-6 px-5 pt-5">
        <pre className="text-[13px] leading-[14px] text-violet-2">{WORDMARK.join('\n')}</pre>
        <div className="text-right text-[11px] leading-[17px] text-mut-2">
          <p>v0.4.1 · relay docs</p>
          <p>
            <span className="text-fg-2">214</span> pages · <span className="text-[#8fe0b0]">●</span> ready
          </p>
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-4 px-5 pb-4 pt-5">
        <p>
          <span className="text-violet-2">›</span> <span className="text-fg">{typed}</span>
          {stage === 0 && <span className="ml-px inline-block h-[15px] w-[8px] translate-y-[3px] bg-fg/80" />}
        </p>

        {stage >= 1 && (
          <div>
            <p className="text-mut">
              <span className="text-violet-2">{stage === 1 ? SPIN[at % SPIN.length] : '✓'}</span> {stage === 1 ? 'reading' : 'read'} your docs{'  '}
              <span className="text-violet-2">{'▰'.repeat(bar)}</span>
              <span className="text-white/15">{'▱'.repeat(12 - bar)}</span>
            </p>
            <div className="mt-1 pl-1">
              {FILES.slice(0, read).map(([f, n, used], i) => (
                <p key={f} className="grid grid-cols-[18px_minmax(0,190px)_80px_auto] gap-2">
                  <span className="text-white/20">{i === FILES.length - 1 ? '└' : '├'}</span>
                  <span className={`truncate ${used ? 'text-fg-2' : 'text-mut-2'}`}>{f}</span>
                  <span className="text-mut-2/70">{n}</span>
                  <span className={used ? OR : 'text-mut-2/60'}>{used ? 'used' : 'skipped'}</span>
                </p>
              ))}
            </div>
          </div>
        )}

        {stage >= 2 && (
          <Box label="answer" right={stage >= 3 ? '3.4s' : SPIN[at % SPIN.length]} tone="violet">
            <p className="text-fg">
              {stage === 2 ? (
                shownAns
              ) : (
                <>
                  Your domain has no DMARC record<span className={OR}>[1]</span>, so inboxes can’t tell your mail is really yours. Add the TXT record under Settings → Domains<span className={OR}>[2]</span>.
                </>
              )}
            </p>
          </Box>
        )}
        {stage >= 3 && (
          <Box label="sources" tone="orange">
            <p>
              <span className={OR}>[1]</span> domains/dmarc.md<span className="text-mut-2">:12</span> <span className="ml-2 text-mut-2">Set up DMARC</span>
            </p>
            <p>
              <span className={OR}>[2]</span> domains/index.md<span className="text-mut-2">:3</span> <span className="ml-2 text-mut-2">Domain settings</span>
            </p>
          </Box>
        )}
      </div>

      <div className="px-5 pb-3">
        <div className="flex h-10 items-center rounded-[4px] border border-white/[0.14] bg-white/[0.02] px-3">
          <span className="text-violet-2">›</span>
          <span className="ml-2 h-[15px] w-[8px] shrink-0 bg-violet-2/80" style={{ opacity: at % 10 < 5 ? 1 : 0 }} />
          <span className="ml-1 truncate text-mut-2">ask Relay’s docs anything</span>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 bg-white/[0.03] px-5 py-1.5 text-[11px] text-mut-2">
        <span className="truncate">
          <span className="rounded-[2px] bg-violet-2 px-1.5 text-[#15112e]">ANSWER</span> <span className="ml-2">claude-sonnet</span> <span className="mx-1.5 text-white/20">│</span> 2 sources <span className="mx-1.5 text-white/20">│</span> 0 guessed
        </span>
        <span className="hidden shrink-0 sm:inline">
          <span className="text-fg-2">esc</span> stop <span className="ml-3 text-fg-2">↵</span> ask <span className="ml-3 text-fg-2">h</span> hand off
        </span>
      </div>
    </div>
  )
}

/* ---------- the hero ---------- */

const GLYPHS = ['10101 01010 10101 01010 10101', '11011 11011 00000 11011 11011', '00100 01110 11111 01110 00100', '11100 10000 11111 00001 00111']
function Glyph({ g, className }: { g: string; className: string }) {
  return (
    <svg aria-hidden width="30" height="30" viewBox="0 0 5 5" shapeRendering="crispEdges" className={`absolute text-white/[0.12] ${className}`}>
      {g.split(' ').flatMap((r, y) => r.split('').map((b, x) => (b === '1' ? <rect key={`${x}${y}`} x={x + 0.12} y={y + 0.12} width=".76" height=".76" fill="currentColor" /> : null)))}
    </svg>
  )
}

function Dust() {
  const rows = useMemo(() => {
    let seed = 7
    const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const set = '·.:·+··.'
    return Array.from({ length: 16 }, (_, y) =>
      Array.from({ length: 150 }, (_, x) => {
        const cx = (x - 75) / 75
        const cy = (y - 8) / 8
        const d = Math.sqrt(cx * cx * 0.6 + cy * cy)
        return d > 0.5 && d < 1.05 && r() > 0.55 ? set[Math.floor(r() * set.length)] : ' '
      }).join(''),
    ).join('\n')
  }, [])
  return <pre aria-hidden className="pointer-events-none absolute left-1/2 top-[-70px] -translate-x-1/2 select-none text-[11px] leading-[14px] text-white/[0.13]">{rows}</pre>
}

/* ---------- the same answer, where customers see it ---------- */

function Cite({ n }: { n: number }) {
  return <sup className="ml-0.5 font-mono text-[10px] text-[#ff9f43]">[{n}]</sup>
}
const SOURCES: [string, string][] = [
  ['Set up DMARC', 'domains/dmarc.md:12'],
  ['Domain settings', 'domains/index.md:3'],
]

/* the widget, docked on a ghost of relay.dev */
function Website() {
  return (
    <div className="relative h-full overflow-hidden bg-[#0b0b0d] font-sans">
      <div className="flex h-9 items-center gap-3 border-b border-white/[0.07] px-4 font-mono text-[11px] text-mut-2">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-white/[0.12]" />
          ))}
        </span>
        <span className="rounded-[3px] bg-white/[0.05] px-2 py-0.5">relay.dev/docs/domains</span>
      </div>
      {/* the page behind, as grey bars */}
      <div aria-hidden className="space-y-3 p-6 opacity-50">
        <div className="h-4 w-48 rounded-[2px] bg-white/[0.10]" />
        {[90, 84, 70, 0, 88, 76, 60, 0, 80, 66].map((w, i) => (w ? <div key={i} className="h-2.5 rounded-[2px] bg-white/[0.06]" style={{ width: `${w * 0.55}%` }} /> : <div key={i} className="h-2" />))}
      </div>
      <div className="absolute bottom-5 right-5 w-[min(380px,calc(100%-40px))] overflow-hidden rounded-[10px] bg-[#141416] shadow-[0_0_0_1px_rgb(255_255_255/.1),0_30px_70px_-20px_rgb(0_0_0/.9)]">
        <div className="flex h-11 items-center justify-between border-b border-white/[0.07] px-4 text-[13px] text-fg">
          Ask Relay
          <span className="text-[11px] text-mut-2">answers from the docs</span>
        </div>
        <div className="space-y-3 p-4 text-[13px] leading-[1.5]">
          <p className="ml-auto w-fit max-w-[85%] rounded-[8px] bg-accent px-3 py-2 text-white">Why do our emails land in spam?</p>
          <p className="text-fg-2" style={{ animation: 'pw-up .5s ease-out' }}>
            Your domain has no DMARC record
            <Cite n={1} />, so inboxes can’t tell your mail is really yours. Add the TXT record under Settings → Domains
            <Cite n={2} />.
          </p>
          <div className="space-y-1.5">
            {SOURCES.map(([t, r], i) => (
              <p key={r} className="flex items-center gap-2 rounded-[4px] bg-white/[0.04] px-2.5 py-1.5 text-[12px]" style={{ animation: `pw-up .5s ${0.3 + i * 0.15}s ease-out both` }}>
                <span className="font-mono text-[10.5px] text-[#ff9f43]">[{i + 1}]</span>
                <span className="text-fg-2">{t}</span>
                <span className="ml-auto truncate font-mono text-[10.5px] text-mut-2">{r}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* the same answer in a Slack thread */
function Slack() {
  return (
    <div className="h-full overflow-hidden bg-[#0b0b0d] font-sans">
      <div className="flex h-9 items-center gap-2 border-b border-white/[0.07] px-4 text-[12.5px] text-fg">
        <span className="text-mut-2">#</span> help-relay
        <span className="ml-2 text-[11px] text-mut-2">Relay community · 1,204 members</span>
      </div>
      <div className="space-y-5 p-5 text-[13.5px] leading-[1.5]">
        <div className="flex gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-[6px] bg-[#2a2a2e] text-[12px] text-fg-2">D</span>
          <div>
            <p>
              <span className="font-medium text-fg">Dana Kim</span> <span className="ml-1 text-[11px] text-mut-2">2:14 PM</span>
            </p>
            <p className="text-fg-2">why do our emails land in spam? started this week</p>
          </div>
        </div>
        <div className="flex gap-3" style={{ animation: 'pw-up .5s ease-out' }}>
          <span className="grid size-8 shrink-0 place-items-center rounded-[6px] bg-accent font-mono text-[11px] text-white">P</span>
          <div className="min-w-0">
            <p>
              <span className="font-medium text-fg">Pawl</span> <span className="ml-1 rounded-[3px] bg-white/[0.08] px-1 text-[10px] text-mut">APP</span> <span className="ml-1 text-[11px] text-mut-2">2:14 PM</span>
            </p>
            <p className="text-fg-2">
              Your domain has no DMARC record
              <Cite n={1} />, so inboxes can’t tell your mail is really yours. Add the TXT record under Settings → Domains
              <Cite n={2} />.
            </p>
            <div className="mt-2 border-l-2 border-[#ff9f43]/60 pl-3 text-[12px]">
              {SOURCES.map(([t, r], i) => (
                <p key={r} className="truncate">
                  <span className="font-mono text-[10.5px] text-[#ff9f43]">[{i + 1}]</span> <span className="text-violet-2 underline decoration-violet-2/30 underline-offset-2">{t}</span> <span className="font-mono text-[10.5px] text-mut-2">{r}</span>
                </p>
              ))}
            </div>
            <p className="mt-2 flex gap-1.5 text-[11px]">
              <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-fg-2">✅ 3</span>
              <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-fg-2">🙏 1</span>
            </p>
          </div>
        </div>
        <div className="flex gap-3" style={{ animation: 'pw-up .5s .8s ease-out both' }}>
          <span className="grid size-8 shrink-0 place-items-center rounded-[6px] bg-[#2a2a2e] text-[12px] text-fg-2">J</span>
          <div>
            <p>
              <span className="font-medium text-fg">Jonas Weber</span> <span className="ml-1 text-[11px] text-mut-2">2:16 PM</span>
            </p>
            <p className="text-fg-2">can someone refund our last invoice? we were double charged</p>
          </div>
        </div>
        <div className="flex gap-3" style={{ animation: 'pw-up .5s 1.4s ease-out both' }}>
          <span className="grid size-8 shrink-0 place-items-center rounded-[6px] bg-accent font-mono text-[11px] text-white">P</span>
          <div>
            <p>
              <span className="font-medium text-fg">Pawl</span> <span className="ml-1 rounded-[3px] bg-white/[0.08] px-1 text-[10px] text-mut">APP</span> <span className="ml-1 text-[11px] text-mut-2">2:16 PM</span>
            </p>
            <p className="text-fg-2">
              Refunds need a person, so I won’t guess. <span className="text-violet-2">@maya</span> has the thread and a drafted reply.
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-[3px] bg-[#2c2410] px-2 py-0.5 font-mono text-[10.5px] tracking-[0.06em] text-[#f2c94c]">
              <span className="size-1.5 bg-[#f2c94c]" /> HANDED OFF
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

const TABS = [
  { k: 'terminal', label: 'Terminal', note: 'test it', ms: STAGES.reduce((a, b) => a + b, 0) },
  { k: 'website', label: 'Website', note: 'your widget', ms: 6000 },
  { k: 'slack', label: 'Slack', note: 'soon', ms: 6000 },
] as const

/* the terminal, then the same answer on the website and in Slack, on a loop; a click stops the loop */
function Showcase() {
  const [i, setI] = useState(0)
  const [pinned, setPinned] = useState(false)
  const [round, setRound] = useState(0)
  useEffect(() => {
    if (pinned) return
    const t = setTimeout(() => {
      setI((x) => {
        const n = (x + 1) % TABS.length
        if (n === 0) setRound((r) => r + 1)
        return n
      })
    }, TABS[i].ms)
    return () => clearTimeout(t)
  }, [i, pinned])
  const tab = TABS[i]
  return (
    <div>
      <div role="tablist" aria-label="Where the answer shows up" className="mx-auto mb-4 flex w-fit gap-1 rounded-[6px] bg-white/[0.04] p-1 shadow-[inset_0_0_0_1px_var(--pw-hair-2)]">
        {TABS.map((t, j) => (
          <button
            key={t.k}
            role="tab"
            aria-selected={i === j}
            type="button"
            onClick={() => {
              setI(j)
              setPinned(true)
              setRound((r) => r + 1)
            }}
            className={`relative h-8 overflow-hidden rounded-[4px] px-3 text-[12.5px] transition-colors ${i === j ? 'bg-white/[0.08] text-fg' : 'text-mut-2 hover:text-fg-2'}`}
          >
            {t.label}
            <span className="ml-1.5 hidden font-mono text-[10.5px] text-mut-2 sm:inline">{t.note}</span>
            {i === j && !pinned && <span key={`${round}-${j}`} className="absolute bottom-0 left-0 h-px bg-violet-2" style={{ animation: `pw-fill ${t.ms}ms linear forwards` }} />}
          </button>
        ))}
      </div>
      <div className="overflow-hidden rounded-[10px] shadow-[0_0_0_1px_rgb(255_255_255/.09),0_50px_120px_-40px_rgb(0_0_0/1),0_0_0_8px_rgb(255_255_255/.025)]">
        <div className="h-[520px]">
          {tab.k === 'terminal' && <Tui key={round} />}
          {tab.k === 'website' && <Website key={round} />}
          {tab.k === 'slack' && <Slack key={round} />}
        </div>
      </div>
      <style>{`@keyframes pw-fill{from{width:0}to{width:100%}}@keyframes pw-up{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </div>
  )
}

export function Hero({ spots, taken, waitlist }: { spots: number; taken: number | null; waitlist: string }) {
  return (
    <div className="relative overflow-hidden">
      {/* the ground: Pawl's dithered light rising behind the showcase, the top left clean black */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[620px] opacity-80 [mask-image:linear-gradient(transparent,#000_45%)]">
        <Dither scene="glow" px={4} />
      </div>
      <div aria-hidden className="absolute inset-0 hidden md:block">
        <Glyph g={GLYPHS[0]} className="left-[7%] top-[62px]" />
        <Glyph g={GLYPHS[1]} className="right-[9%] top-[70px]" />
        <Glyph g={GLYPHS[2]} className="left-[13%] top-[250px]" />
        <Glyph g={GLYPHS[3]} className="right-[14%] top-[260px]" />
        <span className="absolute left-6 top-5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-mut-2/70">[ 214 pages ]</span>
        <span className="absolute right-6 top-5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-mut-2/70">[ .md · .mdx ]</span>
        <span className="absolute left-6 top-[300px] font-mono text-[10.5px] uppercase tracking-[0.08em] text-mut-2/70">[ L12 ]</span>
        <span className="absolute right-6 top-[300px] font-mono text-[10.5px] uppercase tracking-[0.08em] text-mut-2/70">[ 0 guessed ]</span>
      </div>

      <div className="relative px-5 pt-20 text-center md:pt-24">
        <a href={`#${waitlist}`} className="group/pill group/arrow inline-flex h-7 items-center gap-2 rounded-[3px] bg-white/[0.05] pl-2.5 pr-1 text-[12px] text-fg-2 shadow-[inset_0_0_0_1px_var(--pw-hair-2)] transition-colors hover:text-fg">
          <span className="size-1.5 rounded-full bg-accent" />
          {taken !== null && taken >= spots ? `First ${spots} are in · next round open` : `Waitlist open · closes at ${spots} teams`}
          <span className="relative grid size-5 place-items-center overflow-hidden rounded-[3px] bg-white/[0.08] text-fg-2 transition-colors duration-150 group-hover/pill:bg-accent group-hover/pill:text-white">
            <SlideArrow size={9} />
          </span>
        </a>
        <h1 className="mx-auto mt-6 max-w-[980px] text-[40px] font-medium leading-[1.04] tracking-[-0.04em] [text-wrap:balance] md:text-[64px]">
          Answer every customer in seconds.
          <br />
          <span className="text-violet-2">Never with a guess.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[560px] text-[16px] leading-[1.55] text-mut">
          Pawl answers from your docs, links every sentence to the page it came from, and hands anything it isn’t sure of to your team. Fewer tickets for you, no made-up answers for them. <span className="rounded-[3px] bg-white/[0.06] px-1.5 text-fg-2">{REPO_LIVE ? 'It’s open source.' : 'Open source at launch.'}</span>
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <BlockButton href={`#${waitlist}`}>Apply to join</BlockButton>
          {REPO_LIVE && <InitCopy />}
        </div>
        <p className="mt-4 text-[12px] tabular-nums text-mut-2">
          {taken ?? '–'} of {spots} spots taken
        </p>
      </div>

      <div className="relative mx-auto mt-14 max-w-[860px] px-4 pb-20">
        <Dust />
        <div className="relative">
          <Showcase />
        </div>
      </div>
    </div>
  )
}

export function InitCopy() {
  const [done, setDone] = useState(false)
  return (
    <BlockButton
      tone="dark"
      icon={done ? 'check' : 'prompt'}
      onClick={() => {
        navigator.clipboard?.writeText('npx pawl init')
        setDone(true)
        setTimeout(() => setDone(false), 1500)
      }}
    >
      <span className="font-mono text-[13.5px]">
        <span className="text-mut-2">$</span> {done ? 'copied' : 'npx pawl init'}
      </span>
    </BlockButton>
  )
}
