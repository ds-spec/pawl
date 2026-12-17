import type { ReactNode } from 'react'
import { Dither } from './Dither'
import { SlideArrow } from './icons'

/* The page is drawn like a spec sheet, after Command Code and Autumn: one column between two rails, a label band
   over each section (// THE PROBLEM), hatched bands between some. Orange is Pawl's citation colour. */

export function Column({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-[1280px] md:border-x md:border-hair">{children}</div>
}

const Node = ({ side }: { side: 'l' | 'r' }) => (
  <span aria-hidden className={`absolute -top-[4.5px] z-10 hidden size-[9px] rounded-[1px] bg-page shadow-[inset_0_0_0_1px_var(--pw-hair-2)] md:block ${side === 'l' ? '-left-[5px]' : '-right-[5px]'}`} />
)

/* one section: the line and nodes, then the label band */
export const SECTIONS = 11

export function Row({ id, label, tag, n, children, className = '', hatch = true }: { id?: string; label?: string; tag?: string; n?: number; children: ReactNode; className?: string; hatch?: boolean }) {
  return (
    <section id={id} aria-label={label ?? tag} className={`relative scroll-mt-16 border-t border-hair ${className}`}>
      <Node side="l" />
      <Node side="r" />
      {tag && (
        <p className="flex h-11 items-center gap-3 border-b border-hair px-5 font-mono text-[11px] uppercase tracking-[0.06em] text-mut-2 md:px-10">
          {n && (
            <>
              <span>
                [ <span className="text-violet-2">{String(n).padStart(2, '0')}</span> / {String(SECTIONS).padStart(2, '0')} ]
              </span>
              <span className="text-mut-2/60">·</span>
            </>
          )}
          {tag}
        </p>
      )}
      {children}
      {hatch && <Hatch />}
    </section>
  )
}

/* a hatched band between sections */
export function Hatch() {
  return (
    <div
      aria-hidden
      className="h-6 border-t border-hair"
      style={{ backgroundImage: 'repeating-linear-gradient(135deg, var(--pw-hair-2) 0 1px, transparent 1px 7px)' }}
    />
  )
}

/* Autumn's big two-tone heading: light weight, the first part grey */
export function Big({ dim, bright, className = '' }: { dim: ReactNode; bright: ReactNode; className?: string }) {
  return (
    <h2 className={`text-[34px] font-light leading-[1.1] tracking-[-0.03em] md:text-[46px] ${className}`}>
      <span className="text-mut">{dim}</span>
      <br />
      <span className="text-fg">{bright}</span>
    </h2>
  )
}

export function Slash({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-[20px] leading-[1.4] tracking-[-0.02em] text-fg md:text-[26px] ${className}`}>
      <span className="text-accent">//</span> {children}
    </p>
  )
}

// the same two looks as BlockButton, for plain links: solid white main action, dark hairline for the rest
export const VIOLET_BTN = 'rounded-[6px] bg-[#ededef] text-[#0b0b0c] shadow-[inset_0_1px_0_rgb(255_255_255/.6),0_1px_2px_rgb(0_0_0/.4)] hover:bg-white'
export const GHOST_BTN = 'rounded-[6px] bg-white/[0.03] text-fg shadow-[inset_0_0_0_1px_var(--pw-hair-2)] hover:bg-white/[0.07]'

/* the square arrow box inside a button */
export function ArrowBox({ light = false }: { light?: boolean }) {
  return (
    <span className={`relative grid size-6 place-items-center overflow-hidden rounded-[3px] ${light ? 'bg-white/20' : 'bg-white/[0.08]'}`}>
      <SlideArrow />
    </span>
  )
}

/* the dither, rising from the bottom of a `group` cell on hover; keep it in a band with no text over it */
export function HoverGlow({ className = 'h-40' }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-0 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-hover:duration-150 ${className}`}>
      <Dither scene="fade" px={3} className="blur-[1.5px]" />
    </div>
  )
}

export const MONO = 'font-mono text-[11.5px] leading-[19px]'
export const TAG = 'font-mono text-[10.5px] uppercase tracking-[0.08em] text-mut-2'

/* a faint dot grid for stages that hold a window */
export const DOTS = 'bg-[radial-gradient(rgb(255_255_255/.07)_1px,transparent_1px)] [background-size:16px_16px]'

/* a heading on the left, a line on the right, the way every section opens */
export function Intro({ dim, bright, children }: { dim: ReactNode; bright: ReactNode; children?: ReactNode }) {
  return (
    <div className={`grid items-end gap-8 px-5 md:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] ${children ? 'py-16 md:py-20' : 'py-12 md:py-16'}`}>
      <Big dim={dim} bright={bright} />
      {children && <div className="max-w-[420px] text-[15px] leading-[1.6] text-mut-2">{children}</div>}
    </div>
  )
}
