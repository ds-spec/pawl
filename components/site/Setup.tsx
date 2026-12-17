'use client'

import { useEffect, useRef, useState } from 'react'
import { Big, DOTS, MONO, Row, TAG } from './blueprint'
import { REPO_LIVE } from './content'
import type { IconKey } from './icons'
import { Window } from './Works'

/* Set up by your coding agent. On the right, the agent's session as it really looks in Claude Code: the prompt, then
   each tool call with its result folded under it, a small diff, a status line. On the left, the same session as six
   steps that light up as the agent reaches them, and under them the three commands for doing it by hand. */

type Step = { tool: string; arg?: string; out: string; diff?: string[]; k: IconKey; label: string }
const PROMPT = 'Set up Pawl on our docs and add the widget to the app.'
const STEPS: Step[] = [
  { tool: 'Skill', arg: 'pawl', out: 'Read SKILL.md', k: 'doc', label: 'Reads the Pawl skill' },
  { tool: 'Bash', arg: 'npx pawl@latest init', out: 'Installed the pawl CLI', k: 'plug', label: 'Installs the CLI' },
  { tool: 'Bash', arg: 'pawl login', out: 'Opened your browser · signed in as maya@relay.dev', k: 'person', label: 'You sign in, in your browser' },
  { tool: 'Bash', arg: 'pawl sources add docs.relay.dev', out: 'Read 412 pages in 3 min', k: 'sync', label: 'Reads your docs' },
  { tool: 'Update', arg: 'app/layout.tsx', out: '2 lines added', diff: ["import { Pawl } from 'pawl/react'", '<Pawl project="relay" />'], k: 'globe', label: 'Adds the widget' },
  { tool: 'Bash', arg: 'pawl ask "how do I verify a domain?"', out: 'Answered with 2 sources in 3.1 sec', k: 'check', label: 'Tests an answer' },
]
const DONE = 'Pawl is live on docs.relay.dev and in the app. One diff to review.'
const CMDS: [string, string][] = [
  ['npx pawl init', 'adds the skill and the CLI'],
  ['pawl login', 'signs in, in your browser'],
  ['pawl sources add docs.relay.dev', 'reads your docs'],
]
const SPIN = '✻✽✶✳✢·'

function Copy({ text }: { text: string }) {
  const [ok, setOk] = useState(false)
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(text)
        setOk(true)
        setTimeout(() => setOk(false), 1400)
      }}
      className={`ml-auto shrink-0 rounded-[3px] px-2 py-1 ${MONO} text-mut-2 opacity-0 transition-opacity hover:text-fg group-hover/row:opacity-100 max-md:opacity-100`}
    >
      {ok ? 'copied' : 'copy'}
    </button>
  )
}

function Block({ n, title, note, last, children }: { n: string; title: string; note: string; last?: boolean; children: React.ReactNode }) {
  return (
    <div className={`px-5 py-8 md:px-10 ${last ? '' : 'border-b border-hair'}`}>
      <p className="flex items-baseline gap-3">
        <span className={`${MONO} text-violet-2`}>{n}</span>
        <span className="text-[15px] font-medium tracking-[-0.011em] text-fg">{title}</span>
      </p>
      <p className="mb-4 mt-1.5 max-w-[420px] pl-[30px] text-[13.5px] leading-[1.55] text-mut">{note}</p>
      <div className="pl-[30px] max-sm:pl-0">{children}</div>
    </div>
  )
}

export function Setup() {
  // at: how many steps have finished; step `at` is running. Past STEPS.length the agent has signed off.
  const [at, setAt] = useState(-1)
  const [tick, setTick] = useState(0)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = box.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAt(STEPS.length + 1)
      return
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setAt((a) => (a < 0 ? 0 : a)), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (at < 0 || at > STEPS.length) return
    const t = setTimeout(() => setAt((a) => a + 1), at === 0 ? 700 : 1150)
    return () => clearTimeout(t)
  }, [at])
  const done = at > STEPS.length
  useEffect(() => {
    if (done || at < 0) return
    const t = setInterval(() => setTick((x) => x + 1), 120)
    return () => clearInterval(t)
  }, [done, at])

  return (
    <Row id="agents" tag="Setup" n={7} label="Set up by your coding agent">
      <div className="border-b border-hair px-5 pb-12 pt-16 md:px-10 md:pt-20">
        <Big dim="Live in one prompt." bright="Your coding agent sets it up." />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <div className="flex flex-col lg:border-r lg:border-hair">
          <Block n="01" title="Paste this into your coding agent" note="It reads the Pawl skill, installs the CLI, reads your docs and adds the widget. You sign in once, in your browser.">
            <div className="group/row flex items-start gap-3 rounded-[6px] bg-white/[0.04] p-3.5 shadow-[inset_0_0_0_1px_var(--pw-hair)]">
              <span className="font-mono text-[13px] leading-[20px] text-mut-2">&gt;</span>
              <span className="text-[14px] leading-[20px] tracking-[-0.009em] text-fg">{PROMPT}</span>
              <Copy text={PROMPT} />
            </div>
          </Block>
          <Block n="02" title="Review one diff" note="Two lines in your layout. Nothing else in your code changes." last>
            <div className="overflow-hidden rounded-[6px] font-mono text-[12.5px] leading-[22px] shadow-[inset_0_0_0_1px_var(--pw-hair)]">
              <p className="border-b border-hair px-3 text-mut-2">app/layout.tsx</p>
              {STEPS[4].diff!.map((d) => (
                <p key={d} className="flex gap-2 truncate bg-[#0f2a1c]/60 px-3 text-[#8fe0b0]">
                  <span className="opacity-60">+</span>
                  {d}
                </p>
              ))}
            </div>
          </Block>
          <div className="group/row mt-auto border-t border-hair px-5 py-5 md:px-10">
            <p className={`flex items-center ${TAG}`}>
              [ Or by hand ]
              {REPO_LIVE ? <Copy text={CMDS.map(([c]) => c).join('\n')} /> : <span className="ml-auto rounded-[2px] bg-white/[0.06] px-1.5 normal-case tracking-normal text-mut-2">at launch</span>}
            </p>
            <div className="mt-3 space-y-1 font-mono text-[12.5px] leading-[20px]">
              {CMDS.map(([c, d]) => (
                <p key={c} className="flex gap-3">
                  <span className="truncate text-fg-2">
                    <span className="text-violet-2">$</span> {c}
                  </span>
                  <span className="ml-auto shrink-0 text-mut-2 max-sm:hidden"># {d}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div ref={box} className={`relative flex items-center border-t border-hair p-4 py-12 md:p-10 lg:border-t-0 ${DOTS}`}>
          <Window title="~/relay — claude" className="relative w-full">
            {/* the whole session's height is kept from the start, so nothing jumps as lines arrive */}
            <div className="min-h-[452px] p-5 font-mono text-[12.5px] leading-[20px] md:p-6">
              <p className="rounded-[4px] bg-white/[0.06] px-3 py-2 text-fg">
                <span className="text-mut-2">&gt;</span> {PROMPT}
              </p>
              <div className="mt-4 space-y-3">
                {STEPS.map((s, i) => {
                  if (i > at) return null
                  const fin = i < at
                  return (
                    <div key={i} style={{ animation: 'pw-in .35s ease-out' }}>
                      <p className="flex gap-2 text-fg-2">
                        <span className={fin ? 'text-[#8fe0b0]' : 'animate-pulse text-violet-2'}>⏺</span>
                        <span className="min-w-0 truncate">
                          <span className="font-semibold text-fg">{s.tool}</span>
                          {s.arg && <span className="text-mut">({s.arg})</span>}
                        </span>
                      </p>
                      {fin && (
                        <div className="pl-[18px] text-mut-2" style={{ animation: 'pw-in .3s ease-out' }}>
                          <p className="flex gap-2">
                            <span className="text-white/25">⎿</span>
                            <span className="min-w-0 truncate">{s.out}</span>
                          </p>
                          {s.diff && (
                            <div className="ml-5 mt-1.5 overflow-hidden rounded-[4px] shadow-[inset_0_0_0_1px_var(--pw-hair)]">
                              {s.diff.map((d) => (
                                <p key={d} className="flex gap-2 bg-[#0f2a1c]/70 px-2.5 text-[#8fe0b0]">
                                  <span className="opacity-60">+</span>
                                  <span className="min-w-0 truncate">{d}</span>
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
                {done && (
                  <p className="flex gap-2 pt-1 text-fg" style={{ animation: 'pw-in .35s ease-out' }}>
                    <span>⏺</span>
                    <span>{DONE}</span>
                  </p>
                )}
              </div>
            </div>
            <div className={`flex h-9 items-center gap-3 border-t border-white/[0.07] px-5 ${MONO}`}>
              {done ? (
                <span className="text-[#8fe0b0]">✓ done</span>
              ) : (
                <span className="text-violet-2">
                  {SPIN[tick % SPIN.length]} {at < 0 ? 'waiting' : 'working'}
                </span>
              )}
              <span className="text-white/20">│</span>
              <span className="tabular-nums text-mut-2">
                {Math.max(0, Math.min(at, STEPS.length))}/{STEPS.length} steps
              </span>
              <span className="ml-auto text-mut-2">{done ? '1 diff to review' : 'claude-code'}</span>
            </div>
          </Window>
        </div>
      </div>
      <style>{`@keyframes pw-in { from { opacity: 0; transform: translateY(4px) } }`}</style>
    </Row>
  )
}
