'use client'

import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Brand, Face } from './ui'
import { DOTS, Intro, MONO, Row } from './blueprint'
import { Widget } from './Widget'

/* How Pawl works, as a trace: five steps across the top with the time each one starts, and below them the step in
   words on the left and the real screen on the right. The steps play by themselves; click one to hold it. */

const STEPS: { t: string; d: string; cmd: string; at: string; facts: [string, string][]; screen: () => ReactNode }[] = [
  { t: 'A question arrives', d: 'On your site or from a customer’s own AI, with Slack and email soon. One queue, whatever the channel.', cmd: 'inbox', at: '+0.0s', facts: [['from', 'website widget'], ['customer', 'dana@acme.io'], ['queue', '5 open']], screen: () => <Ask /> },
  { t: 'Pawl reads your docs', d: 'Only the pages that answer it. Here, two of 498, and three lines in them.', cmd: 'pawl sources', at: '+0.4s', facts: [['searched', '498 pages'], ['read', '2 pages · 3 lines'], ['took', '0.9s']], screen: () => <Read /> },
  { t: 'It answers, with sources', d: 'Every sentence links to the line it came from, so the customer can check it.', cmd: 'widget', at: '+1.3s', facts: [['sentences', '2'], ['sourced', '2 of 2'], ['guessed', '0']], screen: () => <Answer /> },
  { t: 'Or hands it to a person', d: 'Refunds, legal and angry customers go to the right person, with a reply drafted.', cmd: 'rules', at: '+1.3s', facts: [['rule', 'refunds → person'], ['to', 'Maya Chen'], ['draft', 'ready to send']], screen: () => <Handoff /> },
  { t: 'It learns what’s missing', d: 'Questions your docs can’t answer become pages to write, ranked by how often they’re asked.', cmd: 'gaps', at: 'weekly', facts: [['gaps', '4 this week'], ['top', 'subdomains · 12×'], ['next', 'draft a page']], screen: () => <Learn /> },
]
const DUR = 6000

export function Works() {
  const [at, setAt] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => setAt((a) => (a + 1) % STEPS.length), DUR)
    return () => clearTimeout(t)
  }, [at, paused])
  const s = STEPS[at]

  return (
    <Row id="product" tag="How it works" n={6} label="How Pawl works">
      <Intro dim="Every answer" bright="shows its work." />

      <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {/* the trace */}
        <ol className="flex overflow-x-auto border-t border-hair [scrollbar-width:none] lg:grid lg:grid-cols-5">
          {STEPS.map((x, i) => {
            const on = at === i
            return (
              <li key={x.t} className="min-w-[210px] border-r border-hair last:border-r-0 lg:min-w-0">
                <button type="button" onClick={() => setAt(i)} aria-pressed={on} className={`relative flex h-full w-full flex-col gap-3 px-5 pb-5 pt-4 text-left transition-colors md:px-6 ${on ? 'bg-raise' : 'hover:bg-white/[0.02]'}`}>
                  <span className={`flex justify-between ${MONO} ${on ? 'text-violet-2' : 'text-mut-2'}`}>
                    <span>0{i + 1}</span>
                    <span className="tabular-nums">{x.at}</span>
                  </span>
                  <span className={`text-[14px] tracking-[-0.009em] ${on ? 'text-fg' : 'text-mut'}`}>{x.t}</span>
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.04]">
                    {i < at && <span className="absolute inset-0 bg-violet-2/35" />}
                    {on && <span key={`${at}-${paused}`} className="absolute inset-0 origin-left bg-violet-2" style={paused ? undefined : { animation: `pw-fill ${DUR}ms linear forwards` }} />}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>

        {/* the step */}
        <div className="grid grid-cols-[minmax(0,1fr)] border-t border-hair lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
          <div key={at} className="flex flex-col px-5 py-10 md:px-10 lg:border-r lg:border-hair" style={{ animation: 'pw-in .5s cubic-bezier(.23,1,.32,1)' }}>
            <p className="font-mono text-[88px] font-light leading-none tracking-[-0.06em] text-white/[0.07] md:text-[120px]">0{at + 1}</p>
            <h3 className="mt-6 text-[24px] tracking-[-0.022em] text-fg">{s.t}</h3>
            <dl className={`mt-auto pt-10 ${MONO}`}>
              {s.facts.map(([k, v]) => (
                <div key={k} className="flex h-9 items-center justify-between gap-4 border-t border-hair">
                  <dt className="text-mut-2">{k}</dt>
                  <dd className="truncate text-fg-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={`group relative overflow-hidden p-4 pb-20 md:p-10 md:pb-24 ${DOTS}`}>
            <Window title={`relay / ${s.cmd}`} className="relative">
              <div key={at} className="h-[440px] animate-[pw-in_.5s_cubic-bezier(.23,1,.32,1)]">
                {s.screen()}
              </div>
            </Window>
          </div>
        </div>
        <style>{`@keyframes pw-in { from { opacity: 0; transform: translateY(6px) } } @keyframes pw-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
      </div>
    </Row>
  )
}

/* A window in a thick frosted bezel, after Coder: a pale ring, then the dark screen inside. Square traffic lights,
   a mono title. On the pastel hero panel the bezel picks up the colour behind it. */
export function Window({ title, children, violet = false, className = '' }: { title: string; children: ReactNode; violet?: boolean; className?: string }) {
  return (
    <div className={`rounded-[14px] bg-white/[0.07] p-[6px] shadow-[inset_0_0_0_1px_rgb(255_255_255/.14),0_40px_90px_-30px_rgb(0_0_0/.95)] backdrop-blur-md ${className}`}>
      <div className={`overflow-hidden rounded-[9px] shadow-[0_0_0_1px_rgb(0_0_0/.6)] ${violet ? 'bg-violet-ink' : 'bg-[#0b0b0c]'}`}>
        <div className={`flex h-10 items-center gap-1.5 border-b px-4 ${violet ? 'border-white/[0.08]' : 'border-white/[0.07]'}`}>
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2.5 shrink-0 rounded-[2px] bg-white/[0.18]" />
          ))}
          <span className="ml-3 min-w-0 truncate font-mono text-[12px] text-mut">{title}</span>
        </div>
        {children}
      </div>
    </div>
  )
}

/* ---------- the screens ---------- */

function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="text-[14px]">
      <div className="grid h-11 grid-cols-[minmax(0,1fr)_120px_120px_56px] items-center gap-4 border-b border-hair px-5 text-[12.5px] text-mut-2 max-sm:grid-cols-[minmax(0,1fr)_96px]">
        {head.map((h, i) => (
          <span key={h} className={i > 1 ? 'max-sm:hidden' : ''}>
            {h}
          </span>
        ))}
      </div>
      {children}
    </div>
  )
}

const ROW = 'grid h-[60px] grid-cols-[minmax(0,1fr)_120px_120px_56px] items-center gap-4 border-b border-hair px-5 max-sm:grid-cols-[minmax(0,1fr)_96px]'

function Status({ c, children }: { c: 'go' | 'hold' | 'live'; children: ReactNode }) {
  return (
    <span className="flex items-center gap-2 text-[13px] text-fg-2">
      {c === 'live' ? <span className="size-2.5 animate-spin rounded-full border border-accent/40 border-t-violet-2 motion-reduce:animate-none" /> : <span className={`size-1.5 rounded-full ${c === 'go' ? 'bg-go' : 'bg-hold'}`} />}
      {children}
    </span>
  )
}

function Ask() {
  const rows: [Parameters<typeof Brand>[0]['name'], string, string, 'go' | 'hold' | 'live', string, string][] = [
    ['Website', 'Emails land in spam since we switched', 'Website', 'live', 'Answering', '2m'],
    ['Slack', 'What’s the rate limit on the free plan?', 'Slack', 'go', 'Answered', '9m'],
    ['Claude', 'List the DNS records Relay needs', 'MCP', 'go', 'Answered', '20m'],
    ['Gmail', 'We were charged twice this month', 'Email', 'hold', 'To Maya', '31m'],
    ['Discord', 'Is there a Python SDK?', 'Discord', 'go', 'Answered', '1h'],
  ]
  return (
    <Table head={['Question', 'Channel', 'Status', 'Time']}>
      {rows.map(([b, q, ch, c, st, w], i) => (
        <div key={q} className={`${ROW} ${i === 0 ? 'bg-raise-2' : ''}`}>
          <span className={`truncate ${i === 0 ? 'text-fg' : 'text-fg-2'}`}>{q}</span>
          <span className="flex items-center gap-2 text-[13px] text-mut">
            <Brand name={b} size={14} bare />
            {ch}
          </span>
          <span className="max-sm:hidden">
            <Status c={c}>{st}</Status>
          </span>
          <span className="text-right text-[13px] tabular-nums text-mut-2 max-sm:hidden">{w}</span>
        </div>
      ))}
    </Table>
  )
}

function Read() {
  const Tag = ({ children, on = false }: { children: string; on?: boolean }) => (
    <span className={`inline-block w-[52px] rounded-[3px] py-px text-center text-[10.5px] font-semibold ${on ? 'bg-accent text-white' : 'bg-white/[0.08] text-mut'}`}>{children}</span>
  )
  const lines: [string, string, boolean][] = [
    ['SKIP', 'Getting started', false],
    ['SKIP', 'API keys', false],
    ['READ', 'Set up DMARC · lines 12, 14', true],
    ['SKIP', 'Webhooks', false],
    ['READ', 'Warming up a new domain · line 3', true],
    ['SKIP', 'Billing', false],
  ]
  return (
    <div className="h-full bg-violet-ink p-6 font-mono text-[13px] leading-[1.9]">
      <p className="text-fg-2">
        <span className="text-violet-2">❯</span> pawl ask “Emails land in spam since we switched”
      </p>
      <p className="mt-3 text-mut">Searching 498 pages…</p>
      <div className="mt-2 space-y-1">
        {lines.map(([t, x, on]) => (
          <p key={x} className={on ? 'text-fg' : 'text-mut-2'}>
            <Tag on={on}>{t}</Tag> <span className="ml-2">{x}</span>
          </p>
        ))}
      </div>
      <p className="mt-4 text-[#8fe0b0]">✓ 2 pages, 3 lines · 0.9s</p>
    </div>
  )
}

function Answer() {
  const [at, setAt] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setAt((a) => (a + 1) % 3), 1800)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="flex h-full justify-center overflow-hidden bg-[radial-gradient(60%_60%_at_50%_0%,rgb(110_91_255/.12),transparent)] px-4 pt-6">
      <div className="w-full max-w-[400px]">
        <Widget at={at} onHold={() => {}} />
      </div>
    </div>
  )
}

function Handoff() {
  return (
    <div className="p-6 text-[14px]">
      <div className="flex gap-3">
        <Face name="Sam Ortiz" size={28} />
        <div>
          <p className="text-[13px] text-mut-2">Sam Ortiz · Email · 7:30 PM</p>
          <p className="mt-1 text-fg-2">We were charged twice this month. Can you refund one?</p>
        </div>
      </div>
      <p className="ml-10 mt-5 flex items-center gap-2 text-[13px] text-mut-2">
        <span className="size-1.5 rounded-full bg-hold" />
        Matched the rule <span className="text-fg-2">Refunds go to a person</span>. Pawl didn’t answer.
      </p>
      <div className="ml-10 mt-4 rounded-[10px] bg-raise-2 p-5 shadow-[inset_0_1px_0_rgb(255_255_255/.05),0_0_0_1px_var(--pw-hair-2)]">
        <div className="flex items-center gap-2.5">
          <Face name="Maya Chen" size={24} />
          <span className="text-fg">Handed to Maya Chen</span>
          <span className="ml-auto text-[13px] text-mut-2">Billing</span>
        </div>
        <p className="mt-4 leading-[1.6] text-fg-2">“Hi Sam, you’re right: you were charged twice on Dec 1. I’ve refunded the second $29. It should land in 3–5 days.”</p>
        <div className="mt-5 flex gap-2 text-[13px]">
          <span className="flex h-8 items-center rounded-[3px] bg-accent px-3.5 font-medium text-white">Review and send</span>
          <span className="flex h-8 items-center rounded-[3px] px-3.5 text-fg-2 shadow-[inset_0_0_0_1px_var(--pw-hair-2)]">Edit</span>
        </div>
      </div>
    </div>
  )
}

function Learn() {
  const gaps: [string, number][] = [
    ['Can I send from a subdomain?', 12],
    ['Do you support BIMI?', 7],
    ['How long do webhooks retry?', 5],
    ['Is there an EU region?', 4],
  ]
  return (
    <div className="text-[14px]">
      <div className="flex h-11 items-center justify-between border-b border-hair px-5 text-[12.5px] text-mut-2">
        <span>Not in your docs yet</span>
        <span>This week</span>
      </div>
      {gaps.map(([q, n], i) => (
        <div key={q} className={`flex h-[60px] items-center gap-4 border-b border-hair px-5 ${i === 0 ? 'bg-raise-2' : ''}`}>
          <span className="w-10 font-mono text-[13px] tabular-nums text-mut-2">{n}×</span>
          <span className={`min-w-0 flex-1 truncate ${i === 0 ? 'text-fg' : 'text-fg-2'}`}>{q}</span>
          {i === 0 ? <span className="flex h-8 shrink-0 items-center rounded-[3px] bg-accent px-3.5 text-[13px] font-medium text-white">Draft a page</span> : <span className="text-[13px] text-mut-2">No page</span>}
        </div>
      ))}
    </div>
  )
}
