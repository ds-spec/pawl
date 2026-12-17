'use client'

import { useState } from 'react'
import { LICENSE, SPOTS, WAITLIST_ID } from './content'
import { useTaken } from './taken'
import { Brand } from './ui'
import { Hatch } from './blueprint'
import { Hero } from './Terminal'

/* The hero: Firecrawl's cells in black, the line, and Pawl's TUI with the same answer on the website and in Slack.
   Then the channels strip. */
export function Story() {
  const taken = useTaken()
  return (
    <>
      <section id="top" aria-label="Pawl" className="relative">
        <Hero spots={SPOTS} taken={taken} waitlist={WAITLIST_ID} />
      </section>
      <Channels />
      <Hatch />
    </>
  )
}

/* where Pawl answers: one cell each, like a logo strip. Only the widget and MCP are live at launch. */
const LIVE = ['Your site', 'Their AI, via MCP']
function Channels() {
  const places: [Parameters<typeof Brand>[0]['name'], string][] = [
    ['Website', 'Your site'],
    ['Slack', 'Slack'],
    ['Discord', 'Discord'],
    ['Gmail', 'Email'],
    ['Intercom', 'Intercom'],
    ['Zendesk', 'Zendesk'],
    ['Claude', 'Their AI, via MCP'],
  ]
  return (
    <div className="grid grid-cols-2 gap-px border-t border-hair bg-hair sm:grid-cols-4 lg:grid-cols-8">
      <p className="flex h-[88px] items-center bg-page px-5 text-[13px] leading-[1.4] text-mut-2 md:px-10 lg:px-6">
        Answers
        <br />
        wherever they ask
      </p>
      {places.map(([b, n]) => (
        <div key={n} className={`relative flex h-[88px] items-center justify-center gap-2.5 bg-page px-3 text-[13.5px] ${LIVE.includes(n) ? 'text-fg-2' : 'text-mut-2'}`}>
          <span className={LIVE.includes(n) ? '' : 'opacity-50'}>
            <Brand name={b} size={18} bare />
          </span>
          <span className="truncate">{n}</span>
          {!LIVE.includes(n) && <span className="absolute right-2 top-2 rounded-[2px] bg-white/[0.06] px-1 font-mono text-[9px] uppercase tracking-[0.06em] text-mut-2">soon</span>}
        </div>
      ))}
    </div>
  )
}
