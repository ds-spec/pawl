'use client'

import { BlockButton } from './BlockButton'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Row } from './blueprint'

/* Try it, after Firecrawl's hero input: pick a question or type your own and Pawl answers from Relay's (made-up)
   docs, a footnote on every sentence. Anything it doesn't know gets the honest answer: it won't guess, and a
   person gets the question. No network: the three answers are written out here. */

type Answer = { parts: { t: string; n?: number }[]; sources: { page: string; ref: string }[]; ms: string }
const KNOWN: Record<string, Answer> = {
  'Why do our emails land in spam?': {
    parts: [
      { t: 'Your domain has no DMARC record, so inboxes can’t tell your mail is really from you.', n: 1 },
      { t: ' Add the TXT record from Settings → Domains, then wait about an hour for DNS.', n: 2 },
    ],
    sources: [
      { page: 'Set up DMARC', ref: 'docs/domains/dmarc#L12' },
      { page: 'Domain settings', ref: 'docs/domains#L3' },
    ],
    ms: '3.4s',
  },
  'What’s the rate limit on the free plan?': {
    parts: [
      { t: 'The free plan sends up to 10 emails a second.', n: 1 },
      { t: ' Past that the API answers 429, and the reply says when to try again.', n: 1 },
    ],
    sources: [{ page: 'Rate limits', ref: 'docs/limits#L4' }],
    ms: '2.1s',
  },
  'Can I move to a new domain?': {
    parts: [
      { t: 'Yes. Add the new domain and verify it before you remove the old one,', n: 1 },
      { t: ' so nothing you send in between bounces.', n: 1 },
    ],
    sources: [{ page: 'Switching domains', ref: 'docs/domains/switch#L7' }],
    ms: '2.8s',
  },
}
const QUESTIONS = Object.keys(KNOWN)
const CHANNELS = ['Website', 'Slack', 'Email', 'MCP'] as const

export function Playground() {
  const [q, setQ] = useState(QUESTIONS[0])
  const [asked, setAsked] = useState<string | null>(null)
  const [shown, setShown] = useState(0) // characters of the answer shown so far
  const [ch, setCh] = useState<(typeof CHANNELS)[number]>('Website')
  const started = useRef(false)
  const box = useRef<HTMLDivElement>(null)

  const ask = (question: string) => {
    setQ(question)
    setAsked(question)
    setShown(0)
  }

  // ask the first question once the section scrolls into view
  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        ask(QUESTIONS[0])
      }
    }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const answer = asked ? KNOWN[asked] : undefined
  const total = answer ? answer.parts.reduce((a, p) => a + p.t.length, 0) : 0
  useEffect(() => {
    if (!asked || !answer || shown >= total) return
    const t = setTimeout(() => setShown((s) => Math.min(total, s + 3)), 16)
    return () => clearTimeout(t)
  }, [asked, answer, shown, total])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (q.trim()) ask(q.trim())
  }

  // render the answer up to `shown` characters, a footnote after each finished part
  let left = shown
  const done = answer && shown >= total

  return (
    <Row id="try" tag="Try it" n={4} label="Try Pawl">
      <div className="px-5 pt-16 text-center md:px-10 md:pt-20">
        <h2 className="text-[34px] font-light leading-[1.1] tracking-[-0.03em] text-mut md:text-[46px]">
          Ask <span className="font-normal text-fg">Relay’s docs</span> something
        </h2>
        <p className="mx-auto mt-4 max-w-[460px] text-[15px] leading-[1.6] text-mut-2">Relay is a made-up email API. Pick a question, or try one its docs can’t answer.</p>
      </div>

      <div ref={box} className="mx-auto max-w-[720px] px-4 pb-20 pt-10 md:px-0">
        <div className="flex flex-wrap justify-center gap-2">
          {QUESTIONS.map((x) => (
            <button key={x} type="button" onClick={() => ask(x)} className={`h-8 rounded-[3px] px-3 text-[12.5px] transition-colors ${asked === x ? 'bg-white/[0.08] text-fg shadow-[inset_0_0_0_1px_rgb(169_157_255/.45)]' : 'text-mut shadow-[inset_0_0_0_1px_var(--pw-hair-2)] hover:text-fg'}`}>
              {x}
            </button>
          ))}
        </div>

        {/* the input, in the frosted bezel */}
        <form onSubmit={submit} className="mt-5 rounded-[14px] bg-white/[0.07] p-[6px] shadow-[inset_0_0_0_1px_rgb(255_255_255/.14),0_40px_90px_-30px_rgb(0_0_0/.95)]">
          <div className="rounded-[9px] bg-[#0b0b0c] shadow-[0_0_0_1px_rgb(0_0_0/.6)]">
            <label className="flex h-14 items-center gap-3 px-4">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className="shrink-0 text-mut-2">
                <circle cx="7" cy="7" r="5" />
                <path d="M11 11l3.5 3.5" strokeLinecap="round" />
              </svg>
              <span className="sr-only">Question</span>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask anything about Relay" className="min-w-0 flex-1 bg-transparent text-[15px] text-fg outline-none placeholder:text-mut-2" />
            </label>
            <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] px-2 py-2">
              <div className="flex gap-1 overflow-x-auto [scrollbar-width:none]">
                {CHANNELS.map((c) => (
                  <button key={c} type="button" onClick={() => setCh(c)} className={`h-8 shrink-0 rounded-[3px] px-2.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors ${ch === c ? 'bg-white/[0.08] text-fg' : 'text-mut-2 hover:text-fg-2'}`}>
                    {c}
                    {(c === 'Slack' || c === 'Email') && <span className="ml-1.5 rounded-[2px] bg-white/[0.08] px-1 text-[9px] text-mut-2">soon</span>}
                  </button>
                ))}
              </div>
              <BlockButton type="submit" size="sm">
                Ask
              </BlockButton>
            </div>
          </div>
        </form>

        {/* the answer */}
        <div aria-live="polite" className="mt-6 min-h-[200px] rounded-[9px] px-1">
          {asked && answer && (
            <>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-mut-2">Pawl · via {ch}</p>
              <p className="mt-3 text-[18px] leading-[1.6] tracking-[-0.012em] text-fg">
                {answer.parts.map((p, i) => {
                  const take = Math.max(0, Math.min(p.t.length, left))
                  left -= p.t.length
                  if (!take) return null
                  return (
                    <span key={i}>
                      {p.t.slice(0, take)}
                      {take === p.t.length && p.n && <sup className="ml-0.5 font-mono text-[11px] text-[#ff9f43]">{p.n}</sup>}
                    </span>
                  )
                })}
                {!done && <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-pulse bg-violet-2" />}
              </p>
              <div className={`mt-6 space-y-2 transition-opacity duration-500 ${done ? 'opacity-100' : 'opacity-0'}`}>
                {answer.sources.map((s, i) => (
                  <p key={s.ref} className="flex items-center gap-3 text-[13px]">
                    <span className="grid size-5 place-items-center rounded-[2px] bg-[#ff9f43]/15 font-mono text-[10.5px] text-[#ff9f43]">{i + 1}</span>
                    <span className="text-fg-2">{s.page}</span>
                    <span className="truncate font-mono text-[11.5px] text-mut-2">{s.ref}</span>
                  </p>
                ))}
                <p className="pt-3 font-mono text-[11px] text-mut-2">
                  {answer.sources.length} {answer.sources.length === 1 ? 'source' : 'sources'} · 0 guessed · {answer.ms}
                </p>
              </div>
            </>
          )}
          {asked && !answer && (
            <div className="rounded-[4px] p-4 shadow-[inset_0_0_0_1px_rgb(242_201_76/.35)]">
              <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#f2c94c]">
                <span className="size-1.5 bg-[#f2c94c]" /> Handed off
              </p>
              <p className="mt-2 text-[16px] leading-[1.55] text-fg">I couldn’t find that in Relay’s docs, so I won’t guess. I’ve passed your question to Maya on the support team.</p>
              <p className="mt-3 font-mono text-[11px] text-mut-2">0 sources · 0 guessed · it’s now in the Gaps report</p>
            </div>
          )}
        </div>
      </div>
    </Row>
  )
}
