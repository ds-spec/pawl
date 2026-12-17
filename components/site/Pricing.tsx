import { PLANS, PRICING } from './content'
import { Intro } from './blueprint'
import { PxArrow, SlideArrow } from './icons'

/* Three plans as cells in the frame. The plan most teams pick is outlined in violet, with its tag sitting on the
   top edge. Each plan reads top to bottom: name chip, price, who it's for, a hairline, what's in it, and one button
   pinned to the bottom so the three line up. */

const CHIP = 'inline-flex h-6 items-center rounded-[2px] px-2 font-mono text-[11.5px] uppercase tracking-[0.06em]'

function Check({ on }: { on: boolean }) {
  return (
    <span aria-hidden className={`mt-[3px] grid size-[15px] shrink-0 place-items-center rounded-[2px] border ${on ? 'border-violet-2/70 bg-accent/15 text-violet-2' : 'border-white/20 text-fg-2'}`}>
      <svg viewBox="0 0 10 10" className="size-[9px]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 5.2 4.1 7.2 8 3" />
      </svg>
    </span>
  )
}

export function Pricing() {
  return (
    <>
      <Intro dim={`${PRICING.claim}.`} bright={PRICING.sub} />
      <div className="grid gap-px border-t border-hair bg-hair lg:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.name} className={`relative flex flex-col px-5 pb-16 pt-12 md:px-8 lg:pb-20 ${p.main ? 'z-10 bg-raise shadow-[inset_0_0_0_1px_rgb(110_91_255/.75)]' : 'bg-page'}`}>
            {p.main && (
              <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap border border-accent bg-page px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-fg">
                Most teams
              </span>
            )}

            <p>
              <span className={`${CHIP} ${p.main ? 'bg-accent/20 text-violet-2' : 'bg-white/[0.06] text-fg-2'}`}>{p.name}</span>
            </p>
            <p className="mt-5 flex items-baseline">
              <span className="mr-0.5 self-start pt-2 text-[18px] font-light text-mut">$</span>
              <span className="text-[60px] font-light leading-none tracking-[-0.05em] text-fg tabular-nums">{p.amt}</span>
              <span className="ml-2 text-[14px] text-mut-2">{p.per === 'per month' ? '/month' : p.per}</span>
            </p>
            {/* room for the founding note on every plan, so the three rules and lists start on one line */}
            <div className="mt-4 lg:min-h-[52px]">
              <p className="text-[15px] leading-[22px] text-mut">{p.line}</p>
              {p.note && (
                <p className="mt-2 flex items-center gap-2 text-[13px] text-fg-2">
                  <span className="size-1.5 rounded-[1px] bg-violet-2" />
                  {p.note}
                </p>
              )}
            </div>

            <div className="my-6 h-px bg-white/[0.08]" />

            <ul className="mb-10 space-y-3 text-[14.5px] leading-[21px] text-fg-2">
              <li className="flex gap-3 text-fg">
                <Check on={p.main} />
                {p.rule}
              </li>
              {p.feats.map((f) => (
                <li key={f} className="flex gap-3">
                  <Check on={p.main} />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href={p.href}
              className={`group/arrow mt-auto flex h-12 items-center justify-between gap-4 rounded-[4px] pl-4 pr-2.5 text-[15px] font-medium transition-colors ${
                p.main ? 'bg-accent text-white hover:bg-[#7d6cff]' : 'text-fg shadow-[inset_0_0_0_1px_var(--pw-hair-2)] hover:bg-white/[0.04]'
              }`}
            >
              {p.cta}
              <span className={`relative grid size-6 place-items-center overflow-hidden rounded-[3px] ${p.main ? 'bg-white/20' : 'bg-white/[0.08]'}`}>
                <SlideArrow />
              </span>
            </a>
          </div>
        ))}
      </div>
      <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-hair px-5 py-5 text-center text-[14px] text-mut md:px-10">
        <span className="text-fg-2">{PRICING.more[0]}</span> {PRICING.more[1]}
        <a href="mailto:hello@trypawl.com" className="group/arrow inline-flex items-center gap-2 text-violet-2 underline decoration-violet-2/30 underline-offset-4 hover:decoration-violet-2">
          {PRICING.more[2]}
          <PxArrow size={9} className="transition-transform duration-200 ease-out group-hover/arrow:translate-x-1" />
        </a>
      </p>
    </>
  )
}
