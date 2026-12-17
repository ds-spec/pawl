'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import { DOTS, Intro, MONO, Row } from './blueprint'

/* The API, after Firecrawl's code tabs: the request in four flavours on the left, the same JSON answer on the
   right. Every sentence comes back with its source, so a team can build its own surface on Pawl. */

const CODE: Record<string, string> = {
  Node: `// npm i pawl
import { Pawl } from "pawl"

const pawl = new Pawl({ apiKey: process.env.PAWL_KEY })

const answer = await pawl.ask({
  question: "Why do our emails land in spam?",
  channel: "website",
})`,
  Python: `# pip install pawl
from pawl import Pawl

pawl = Pawl(api_key=os.environ["PAWL_KEY"])

answer = pawl.ask(
    question="Why do our emails land in spam?",
    channel="website",
)`,
  cURL: `curl https://api.trypawl.com/v1/ask \\
  -H "Authorization: Bearer $PAWL_KEY" \\
  -d '{
    "question": "Why do our emails land in spam?",
    "channel": "website"
  }'`,
  MCP: `# in Claude, Cursor or any MCP client
{
  "mcpServers": {
    "relay-docs": {
      "url": "https://relay.trypawl.com/mcp"
    }
  }
}`,
}

const JSON_OUT = `{
  "answer": "Your domain has no DMARC record...",
  "sentences": [
    {
      "text": "Your domain has no DMARC record.",
      "source": "docs/domains/dmarc#L12"
    },
    {
      "text": "Add the TXT record from Settings.",
      "source": "docs/domains#L3"
    }
  ],
  "sure": true,
  "handoff": null,
  "ms": 3412
}`

/* a small highlighter: comments grey, strings pink, sources orange, keywords violet */
function paint(src: string): ReactNode[] {
  return src.split('\n').map((line, i) => {
    const out: ReactNode[] = []
    const re = /(\/\/.*$|#\s.*$)|("(?:docs\/[^"]*)")|("[^"]*"|'[^']*')|\b(import|from|const|await|new|curl)\b/g
    let last = 0
    let m: RegExpExecArray | null
    while ((m = re.exec(line))) {
      if (m.index > last) out.push(line.slice(last, m.index))
      const [t] = m
      const cls = m[1] ? 'text-mut-2' : m[2] ? 'text-[#ff9f43]' : m[3] ? 'text-[#f9a8d4]' : 'text-violet-2'
      out.push(
        <span key={m.index} className={cls}>
          {t}
        </span>,
      )
      last = m.index + t.length
    }
    if (last < line.length) out.push(line.slice(last))
    return (
      <div key={i} className="flex whitespace-pre">
        <span className="w-8 shrink-0 select-none pr-3 text-right text-mut-2/60">{i + 1}</span>
        <span>{out}</span>
      </div>
    )
  })
}

const EXTRA: [string, string, string][] = [
  ['Streams', 'Sentences arrive as they’re written, each with its source.', 'stream: true'],
  ['Handoffs', 'A webhook fires when Pawl hands a question to a person.', 'on: "handoff"'],
  ['Typed', 'TypeScript and Python SDKs, the same shape as the JSON.', 'Answer, Source'],
]

export function Api() {
  const tabs = Object.keys(CODE)
  const [tab, setTab] = useState(tabs[0])
  const file = tab === 'MCP' ? 'mcp.json' : tab === 'cURL' ? 'terminal' : tab === 'Python' ? 'ask.py' : 'ask.ts'
  return (
    <Row id="api" tag="API" n={8} label="The API">
      <Intro dim="Put answers anywhere." bright="One call, every sentence sourced." />

      <div className={`group relative overflow-hidden border-t border-hair p-4 pb-20 md:p-10 md:pb-24 ${DOTS}`}>
        {/* one window, the request and the answer side by side */}
        <div className="relative overflow-hidden rounded-[10px] bg-[#0b0b0c] shadow-[0_0_0_1px_rgb(255_255_255/.1),0_40px_90px_-30px_rgb(0_0_0/.95)]">
          <div className="grid border-b border-white/[0.07] lg:grid-cols-2">
            <div className="flex h-11 items-center gap-1 overflow-x-auto px-2 [scrollbar-width:none] lg:border-r lg:border-white/[0.07]">
              {tabs.map((t) => (
                <button key={t} type="button" onClick={() => setTab(t)} className={`relative h-11 shrink-0 px-3 font-mono text-[12px] transition-colors ${tab === t ? 'text-fg' : 'text-mut-2 hover:text-fg-2'}`}>
                  {t}
                  {tab === t && <span className="absolute inset-x-3 bottom-0 h-px bg-violet-2" />}
                </button>
              ))}
              <span className={`ml-auto shrink-0 pr-2 ${MONO} text-mut-2`}>{file}</span>
            </div>
            <div className={`hidden h-11 items-center gap-2 px-5 lg:flex ${MONO}`}>
              <span className="rounded-[2px] bg-[#0f2a1c] px-1.5 text-[#8fe0b0]">200</span>
              <span className="text-fg-2">response</span>
              <span className="ml-auto text-mut-2">application/json</span>
            </div>
          </div>
          <div className="grid lg:grid-cols-2">
            <div key={tab} className="h-[340px] overflow-auto py-4 pr-4 font-mono text-[12.5px] leading-[21px] text-fg-2 lg:border-r lg:border-white/[0.07]" style={{ animation: 'pw-in .35s ease-out' }}>
              {paint(CODE[tab])}
            </div>
            <div className="h-[340px] overflow-auto border-t border-white/[0.07] bg-violet-ink/60 py-4 pr-4 font-mono text-[12.5px] leading-[21px] text-fg-2 lg:border-t-0">{paint(JSON_OUT)}</div>
          </div>
          <div className={`flex h-9 items-center gap-3 overflow-hidden whitespace-nowrap border-t border-white/[0.07] px-4 ${MONO} text-mut-2`}>
            <span className="text-violet-2">POST</span> /v1/ask
            <span className="text-white/20">│</span>
            <span className="tabular-nums">3.4s</span>
            <span className="text-white/20">│</span>
            <span>
              <span className="text-[#ff9f43]">2</span> sources
            </span>
            <span className="text-white/20">│</span>
            <span>0 guessed</span>
          </div>
        </div>
      </div>

      <div className="grid gap-px border-t border-hair bg-hair md:grid-cols-3">
        {EXTRA.map(([t, , c]) => (
          <div key={t} className="bg-page px-5 py-5 md:px-10">
            <p className="flex items-baseline justify-between gap-4 text-[14px] text-fg">
              {t}
              <span className={`${MONO} text-violet-2`}>{c}</span>
            </p>
          </div>
        ))}
      </div>
      <style>{`@keyframes pw-in { from { opacity: 0; transform: translateY(4px) } }`}</style>
    </Row>
  )
}
