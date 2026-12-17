'use client'

import type { ReactNode } from 'react'
import { Cite, Face } from './ui'

const ANSWER = [
  'Your new domain has no DMARC record yet.',
  <>
    Add a TXT record at <Code>_dmarc.kitehq.com</Code> with <Code>p=none</Code>.
  </>,
  'Then send at about a fifth of your usual volume for a week.',
]

/* Pawl's chat widget as Relay's customers see it. Fixed row heights, one sentence per row. */
export function Widget({ at, onHold }: { at: number; onHold: (i: number | null) => void }) {
  return (
    <div className="overflow-hidden rounded-[14px] bg-[#111113] text-[13px] tracking-[-0.006em] shadow-[inset_0_1px_0_rgb(255_255_255/.07),0_0_0_1px_rgb(255_255_255/.1),0_32px_64px_-16px_rgb(0_0_0/.9),0_12px_24px_-12px_rgb(0_0_0/.7)]">
      {/* header */}
      <div className="flex h-12 items-center gap-2.5 border-b border-hair px-4">
        <Face name="Pawl" tone="pawl" size={22} />
        <div className="min-w-0 leading-[16px]">
          <p className="font-medium text-fg">Ask Relay</p>
          <p className="truncate text-[11.5px] text-mut-2">Answers from relay.dev/docs</p>
        </div>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[11px] text-mut-2">
          <span className="size-1.5 rounded-full bg-go" />
          3.8s
        </span>
        <span aria-hidden className="ml-1 grid size-6 place-items-center rounded-[6px] text-mut-2">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
            <path d="M2 2l6 6M8 2l-6 6" />
          </svg>
        </span>
      </div>

      {/* the question */}
      <div className="flex min-h-[84px] items-center justify-end gap-2 px-4">
        <p className="max-w-[290px] rounded-[12px] rounded-br-[4px] bg-raise-3 px-3 py-2 leading-[18px] text-fg-2 shadow-[inset_0_1px_0_rgb(255_255_255/.04)]">Since we moved to kitehq.com our emails land in spam. What did we miss?</p>
      </div>

      {/* the answer, one sentence per row, each with its source */}
      <p className="flex h-8 items-center gap-2 px-4 text-[12px] text-mut-2">
        <span className="font-medium text-fg-2">Pawl</span>
        2:41 PM
        <span className="ml-auto">3 sources</span>
      </p>
      <div onMouseLeave={() => onHold(null)}>
        {ANSWER.map((s, i) => (
          <div key={i} onMouseEnter={() => onHold(i)} className="grid min-h-12 cursor-default grid-cols-[20px_minmax(0,1fr)] items-center gap-2 px-4 md:h-12">
            <span className="-ml-1">
              <Cite n={i + 1} on={at === i} />
            </span>
            <p className="leading-[18px] transition-colors duration-500" style={{ color: at === i ? 'var(--pw-fg)' : 'var(--pw-mut)' }}>
              {s}
            </p>
          </div>
        ))}
      </div>

      {/* sources */}
      <div className="mx-4 mt-2 border-t border-hair pt-3">
        <div className="flex items-center gap-2.5 rounded-[8px] bg-raise px-3 py-2.5 shadow-[inset_0_0_0_1px_var(--pw-hair)]">
          <span className="grid size-7 shrink-0 place-items-center rounded-[6px] bg-raise-3 text-mut">
            <svg width="12" height="14" viewBox="0 0 12 14" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M2 1h5l3 3v9H2z" strokeLinejoin="round" />
              <path d="M4 7h4M4 9.5h3" strokeLinecap="round" />
            </svg>
          </span>
          <div className="min-w-0 leading-[16px]">
            <p className="text-fg-2">Sending domains</p>
            <p className="truncate font-mono text-[11px] text-mut-2">docs/sending/domains</p>
          </div>
          <span className="ml-auto flex gap-1 font-mono text-[10.5px] text-mut-2">
            {['L12', 'L13', 'L19'].map((l, i) => (
              <span key={l} className={`rounded-[4px] px-1 py-0.5 transition-colors duration-500 ${at === i ? 'bg-white/[0.08] text-fg-2' : ''}`}>
                {l}
              </span>
            ))}
          </span>
        </div>
        <p className="mt-2 text-[11.5px] text-mut-2">Checked against 498 pages. Nothing made up.</p>
      </div>

      {/* feedback */}
      <div className="flex h-10 items-center gap-1.5 px-4 text-[12px] text-mut-2">
        Did this answer it?
        <span className="rounded-[6px] px-2 py-1 text-fg-2 shadow-[inset_0_0_0_1px_var(--pw-hair-2)]">Yes</span>
        <span className="rounded-[6px] px-2 py-1 text-fg-2 shadow-[inset_0_0_0_1px_var(--pw-hair-2)]">No</span>
        <span className="ml-auto text-fg-2">Talk to a person</span>
      </div>

      {/* composer */}
      <div className="border-t border-hair p-3">
        <div className="flex h-9 items-center gap-2 rounded-[10px] bg-raise pl-3 pr-1.5 text-mut-2 shadow-[inset_0_0_0_1px_var(--pw-hair)]">
          Ask a follow-up
          <span className="ml-auto grid size-6 place-items-center rounded-[6px] bg-raise-3 text-fg-2">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 8.5v-7M2 4.5l3-3 3 3" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  )
}

function Code({ children }: { children: ReactNode }) {
  return <code className="rounded-[4px] bg-white/[0.06] px-1 py-px font-mono text-[0.86em] text-fg-2">{children}</code>
}
