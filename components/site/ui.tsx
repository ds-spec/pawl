import type { ReactNode } from 'react'
import { BRANDS } from './brands'
import { WORDMARK } from './content'

/* The CLI's block-letter wordmark (WORDMARK in content.ts) drawn as pixels, so it stays crisp at any size and needs
   no monospace font. Each character is one column of two pixels: █ both, ▀ top, ▄ bottom. Violet, like the TUI. */
const MARK_PX = WORDMARK.flatMap((line, row) =>
  [...line].flatMap((ch, x) => [
    ...(ch === '█' || ch === '▀' ? [[x, row * 2]] : []),
    ...(ch === '█' || ch === '▄' ? [[x, row * 2 + 1]] : []),
  ]),
)
const MARK_W = Math.max(...WORDMARK.map((l) => l.trimEnd().length))
export function Wordmark({ height = 14, className = '' }: { height?: number; className?: string }) {
  const rows = WORDMARK.length * 2
  return (
    <svg role="img" aria-label="Pawl" height={height} width={(height / rows) * MARK_W} viewBox={`0 0 ${MARK_W} ${rows}`} shapeRendering="crispEdges" className={`text-violet-2 ${className}`}>
      {MARK_PX.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
      ))}
    </svg>
  )
}

/* The small shared parts of the Pawl site. Radii: chip 4, control 6, panel 8, frame 12. */

/* Pawl's mark: the catch of a ratchet. Three teeth rising to the right, and the pawl that holds them. */
export function Logo({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden className={className}>
      <path d="M2 17 7 11v6ZM8 17l5-7v7ZM14 17l4-8v8Z" fill="currentColor" />
      <path d="M4.5 3.5h7.5l-3 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden className={`size-3 transition-transform duration-200 group-hover:translate-x-0.5 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  )
}

/* Linear's buttons, measured: 40px pills at 15/510. Primary #e5e5e6 with a five-layer stack shadow; secondary is
   white at 5% with an inset ring and a lit top edge. */
const BTN = 'group inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[3px] font-medium transition-[background-color,opacity] duration-150'
const SIZE = { md: 'h-8 px-3.5 text-[13px]', lg: 'h-10 px-4 text-[15px]' }
export const PRIMARY = 'bg-btn text-btn-fg shadow-[0_8px_2px_0_transparent,0_5px_2px_0_rgb(0_0_0/.01),0_3px_2px_0_rgb(0_0_0/.04),0_1px_1px_0_rgb(0_0_0/.07),0_0_1px_0_rgb(0_0_0/.08)] hover:bg-white'
export const SECONDARY = 'bg-fg/[0.05] text-fg shadow-[inset_0_0_0_1px_rgb(255_255_255/.03),inset_0_1px_0_rgb(255_255_255/.04),0_0_0_1px_rgb(0_0_0/.6),0_4px_4px_rgb(0_0_0/.1)] hover:bg-fg/[0.08]'
export function ButtonLink({ href, children, kind = 'primary', size = 'lg', arrow = false }: { href: string; children: ReactNode; kind?: 'primary' | 'secondary'; size?: 'md' | 'lg'; arrow?: boolean }) {
  return (
    <a href={href} className={`${BTN} ${SIZE[size]} ${kind === 'primary' ? PRIMARY : SECONDARY}`}>
      {children}
      {arrow && <Arrow />}
    </a>
  )
}

/* Linear's section heading, measured: 32/40 at 590, −0.005em. The first line in primary, the second in tertiary. */
export function Head({ claim, rest, center = false, as: Tag = 'h2' }: { claim: string; rest?: string; center?: boolean; as?: 'h2' | 'h3' }) {
  return (
    <Tag className={`text-[26px] font-medium leading-[1.22] tracking-[-0.02em] text-fg md:text-[34px] ${center ? 'mx-auto max-w-[720px] text-center' : 'max-w-[720px]'}`}>
      {claim}
      {rest && (
        <>
          <br />
          <span className="text-mut">{rest}</span>
        </>
      )}
    </Tag>
  )
}

/* Linear's section: 128px above and below, content 1344 wide, the heading then the work. */
export function Section({ id, label, claim, rest, children }: { id?: string; label?: string; claim: string; rest?: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={label ?? claim} className="scroll-mt-16 mx-auto max-w-[1344px] px-5 py-24 md:px-12 md:py-32">
      <div data-rise className="md:px-8">
        <Head claim={claim} rest={rest} />
      </div>
      <div data-rise className="mt-12 md:mt-16">
        {children}
      </div>
    </section>
  )
}

/* Linear's joined grid: the cells sit 1px apart on an 8% line, inside an 8% border, radius 8. */
export function Joined({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`grid gap-px overflow-hidden rounded-[8px] bg-fg/[0.08] shadow-[0_0_0_1px_rgb(255_255_255/.08)] ${className}`}>{children}</div>
}

/* One card of a joined grid: the picture fills it, the caption sits at the foot on clean black. The caption's lead is
   in secondary at 510, the rest in tertiary; a 40px round arrow on the right. */
export function Card({ lead, rest, href, badge, h = 440, className = '', children }: { lead: string; rest: string; href?: string; badge?: string; h?: number; className?: string; children: ReactNode }) {
  return (
    <a href={href ?? '#waitlist'} className={`group relative block min-w-0 overflow-hidden bg-page ${className}`} style={{ height: h }}>
      <div aria-hidden className="absolute inset-0">{children}</div>
      {badge && <span className="absolute left-7 top-7 rounded-[4px] bg-white/[0.06] px-2 py-1 text-[10px] font-medium leading-none text-fg-2 shadow-[inset_0_0_0_1px_rgb(255_255_255/.06)]">{badge}</span>}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-7 md:p-8">
        <p className="max-w-[440px] text-[16px] leading-[1.45] text-mut md:text-[18px]">
          <span className="font-medium text-fg-2">{lead}</span> {rest}
        </p>
        <span className="grid size-10 shrink-0 place-items-center rounded-full text-mut shadow-[inset_0_0_0_1px_rgb(255_255_255/.08)] transition-colors duration-200 group-hover:bg-fg/[0.05] group-hover:text-fg">
          <svg viewBox="0 0 16 16" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 8h9M9 4.5 12.5 8 9 11.5" />
          </svg>
        </span>
      </div>
    </a>
  )
}

/* Linear's picture, measured: a real screen shown at true size, larger than its card, set in from the top left and
   running off the bottom and right. Both of those edges fade into the page (bottom: solid to 22%, clear by 53%;
   right: solid to 4%, clear by 36%). Inside, the context is dimmed and one thing floats on top, lit. */
export function Picture({ children, focus, x = 40, y = 72, w = 860, h = 620 }: { children: ReactNode; focus?: ReactNode; x?: number; y?: number; w?: number; h?: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute origin-top-left max-md:scale-[0.6]" style={{ left: x, top: y, width: w, height: h }}>
        <div className="absolute inset-0 overflow-hidden rounded-[12px] bg-paper opacity-[0.42] shadow-[inset_0_1px_0_rgb(255_255_255/.05),0_0_0_1px_rgb(255_255_255/.08)]">{children}</div>
        {focus}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,#0a0a0b_22%,rgb(10_10_11/0)_53%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_left,#0a0a0b_4%,rgb(10_10_11/0)_36%)]" />
    </div>
  )
}

/* the one lit thing in a picture: a raised panel with a lit top edge and a deep, soft shadow */
export const LIT = 'rounded-[10px] bg-[#17171a] shadow-[inset_0_1px_0_rgb(255_255_255/.08),0_0_0_1px_rgb(255_255_255/.1),0_24px_48px_-12px_rgb(0_0_0/.8),0_8px_16px_-8px_rgb(0_0_0/.6)]'

/* a product panel inside a picture */
export const CARD = 'rounded-[12px] bg-raise shadow-window'


/* The page's width. */
export function Frame({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-[1280px]">{children}</div>
}

/* a numbered source mark after a sentence */
export function Cite({ n, on = false }: { n: number; on?: boolean }) {
  return (
    <span
      aria-label={`source ${n}`}
      className={`ml-1 inline-grid h-4 min-w-4 -translate-y-px place-items-center rounded-[4px] px-1 align-middle font-mono text-[10px] leading-none transition-colors duration-200 ${on ? 'bg-fg text-page' : 'bg-white/[0.08] text-fg-2'}`}
    >
      {n}
    </span>
  )
}

/* The demo's people (all made up) and their portraits. A name without one gets its initials. */
const PHOTOS: Record<string, string> = {
  'Maya Chen': 'maya',
  'Ana Duarte': 'sofia',
  'Ana D.': 'sofia',
  'Sam Ortiz': 'tom',
  'Priya Raman': 'priya',
  'Jonas Weber': 'jonas',
  jbm: 'ben',
  'Lena Fischer': 'nina',
  mo_k: 'omar',
  'ops@kitehq.com': 'leo',
}

export function Face({ name, tone = 'plain', size = 24 }: { name: string; tone?: 'plain' | 'pawl'; size?: number }) {
  const box = { width: size, height: size }
  if (tone === 'pawl')
    return (
      <span aria-hidden style={box} className="grid shrink-0 place-items-center rounded-full bg-fg text-page shadow-[0_0_0_1px_var(--pw-hair)]">
        <Logo size={Math.round(size / 2)} />
      </span>
    )
  const photo = PHOTOS[name]
  if (photo)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={`/people/${photo}.jpg`} alt="" width={size} height={size} style={box} className="shrink-0 rounded-full object-cover shadow-[0_0_0_1px_var(--pw-hair)]" />
  const ini = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return (
    <span aria-hidden style={box} className="grid shrink-0 place-items-center rounded-full bg-raise-3 text-[10px] font-medium text-fg-2">
      {ini}
    </span>
  )
}

/* A brand's mark in its own colour on a white tile, the way a launcher shows an app. Slack has no free mark, so it
   gets a hash on its aubergine. */
export function Brand({ name, size = 28, bare = false }: { name: keyof typeof BRANDS | 'Slack' | 'Website' | 'Email'; size?: number; bare?: boolean }) {
  const tile = { width: size, height: size, borderRadius: Math.round(size * 0.27) }
  const icon = bare ? size : Math.round(size * 0.56)
  if (name === 'Slack' && bare)
    return (
      <svg aria-hidden width={icon} height={icon} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="shrink-0">
        <path d="M6 2.5 5 13.5M11 2.5l-1 11M2.5 5.5h11M2 10.5h11" />
      </svg>
    )
  if (name === 'Slack')
    return (
      <span aria-hidden style={{ ...tile, background: '#4A154B' }} className="grid shrink-0 place-items-center text-white">
        <svg width={icon} height={icon} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M6 2.5 5 13.5M11 2.5l-1 11M2.5 5.5h11M2 10.5h11" />
        </svg>
      </span>
    )
  if (name === 'Website' || name === 'Email')
    return (
      <span aria-hidden style={tile} className="grid shrink-0 place-items-center bg-raise-3 text-fg-2 shadow-[inset_0_1px_0_rgb(255_255_255/.06),0_0_0_1px_var(--pw-hair)]">
        <svg width={icon} height={icon} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <path d={name === 'Website' ? 'M2 3.5h12v9H2zM2 6h12M4 4.75h.01M5.5 4.75h.01' : 'M2 4h12v8H2zM2.5 4.5 8 9l5.5-4.5'} />
        </svg>
      </span>
    )
  const [d, brandHex] = BRANDS[name]
  // marks drawn in near-black take the text colour instead, so they show on dark surfaces too
  const n = parseInt(brandHex.slice(1), 16)
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  const hex = lum < 0.3 ? 'currentColor' : brandHex
  if (bare)
    return (
      <svg aria-hidden width={icon} height={icon} viewBox="0 0 24 24" fill={hex} className="shrink-0">
        <path d={d} />
      </svg>
    )
  return (
    <span aria-hidden style={tile} className="grid shrink-0 place-items-center bg-raise-3 text-fg shadow-[inset_0_1px_0_rgb(255_255_255/.06),0_0_0_1px_var(--pw-hair)]">
      <svg width={icon} height={icon} viewBox="0 0 24 24" fill={hex}>
        <path d={d} />
      </svg>
    </span>
  )
}

export function Glyph({ d, className = 'size-4' }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  )
}

export const G = {
  search: 'M7 12.5a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11ZM11 11l3.5 3.5',
  doc: 'M4 1.5h5.5L12 4v10.5H4zM9.5 1.5V4H12',
  check: 'M3.5 8.5 6.5 11.5 12.5 4.5',
  person: 'M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2.5 14.5c.6-2.6 2.8-4 5.5-4s4.9 1.4 5.5 4',
  term: 'M3 4.5 6 8l-3 3.5M8 12h5',
  edit: 'M10.5 2.5l3 3L6 13H3v-3z',
  spark: 'M8 2v3M8 11v3M2 8h3M11 8h3',
  stop: 'M5 1.5h6L14.5 5v6L11 14.5H5L1.5 11V5ZM5.5 8h5',
  copy: 'M5 5h8.5v8.5H5zM10.5 3V2.5A1 1 0 0 0 9.5 1.5h-7a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1H3',
}

/* a sentence ending on its source marks: the last word and the marks never split across lines */
export function Cited({ text, cites = [], on }: { text: string; cites?: number[]; on?: number }) {
  if (!cites.length) return <>{text}</>
  const i = text.trimEnd().lastIndexOf(' ')
  return (
    <>
      {text.slice(0, i + 1)}
      <span className="whitespace-nowrap">
        {text.slice(i + 1).trimEnd()}
        {cites.map((n) => (
          <Cite key={n} n={n} on={on === n} />
        ))}
      </span>
    </>
  )
}
