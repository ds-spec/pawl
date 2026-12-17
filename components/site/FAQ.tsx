'use client'

import { useState } from 'react'
import { FAQS, FAQ_HEAD, GITHUB, REPO_LIVE } from './content'
import { Big, MONO } from './blueprint'
import { PxArrow } from './icons'

/* Questions: the heading holds still on the left, numbered questions run down the right, the first one open.
   One answer is open at a time: opening a question closes the last. The answer slides open by animating the grid row
   from 0fr to 1fr, so it needs no measured height. Answers stay in the page for search and find-in-page. */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
      <div className="px-5 py-16 md:px-10 md:py-20 lg:border-r lg:border-hair">
        <div className="lg:sticky lg:top-28">
          <Big dim={`${FAQ_HEAD.claim}.`} bright="Answered." />
          <a href={REPO_LIVE ? `${GITHUB}/discussions` : 'mailto:hello@trypawl.com'} className="group/arrow mt-6 inline-flex items-center gap-2 text-[14px] text-violet-2 underline decoration-violet-2/30 underline-offset-4 hover:decoration-violet-2">
            {FAQ_HEAD.link}
            <PxArrow dir="ne" size={9} className="transition-transform duration-200 ease-out group-hover/arrow:-translate-y-0.5 group-hover/arrow:translate-x-0.5" />
          </a>
        </div>
      </div>
      <div className="border-t border-hair lg:border-t-0">
        {FAQS.map((f, i) => {
          const on = open === i
          return (
            <div key={f.q} data-open={on || undefined} className="group border-b border-hair transition-colors duration-200 last:border-b-0 data-[open]:bg-raise">
              <h3>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  aria-expanded={on}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(on ? null : i)}
                  className="flex w-full cursor-pointer items-center gap-5 px-5 py-6 text-left text-[16px] text-fg-2 transition-colors hover:text-fg group-data-[open]:text-fg md:px-10"
                >
                  <span className={`${MONO} text-mut-2 transition-colors group-data-[open]:text-violet-2`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1">{f.q}</span>
                  <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-[3px] text-mut shadow-[inset_0_0_0_1px_var(--pw-hair-2)]">
                    <svg viewBox="0 0 12 12" className="size-2.5 transition-transform duration-200 ease-out group-data-[open]:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <path d="M6 1.5v9M1.5 6h9" />
                    </svg>
                  </span>
                </button>
              </h3>
              <div
                id={`faq-a-${i}`}
                role="region"
                aria-labelledby={`faq-q-${i}`}
                className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-[240ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-data-[open]:grid-rows-[1fr] motion-reduce:transition-none"
              >
                <div className="overflow-hidden" inert={!on}>
                  <p className="max-w-[620px] translate-y-[-4px] pb-7 pl-5 pr-5 text-[15px] leading-[1.65] text-mut opacity-0 transition-[opacity,translate] duration-200 ease-out group-data-[open]:translate-y-0 group-data-[open]:opacity-100 motion-reduce:transition-none md:pl-[86px] md:pr-10">
                    {f.a}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
