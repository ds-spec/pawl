import type { ReactNode } from 'react'
import { Px } from './icons'
import type { IconKey } from './icons'

/* Pawl's buttons, kept calm: a label and one small glyph, nothing else. The main action is solid white with dark
   text; everything else is a dark button with a hairline edge. On hover the chevron slides 2px. Violet stays out of
   buttons so it can mean "cited" and "focus". `tone="violet"` is the main action (the name is kept for callers). */

type Props = {
  children: ReactNode
  icon?: IconKey | 'arrow' | 'none'
  tone?: 'violet' | 'dark'
  size?: 'md' | 'sm'
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  className?: string
}

function Chevron() {
  return (
    <svg aria-hidden viewBox="0 0 8 12" className="h-[10px] w-[7px] shrink-0 transition-transform duration-200 ease-out group-hover/btn:translate-x-[2px] motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1.5 1.5 6 6l-4.5 4.5" />
    </svg>
  )
}

export function BlockButton({ children, icon = 'arrow', tone = 'violet', size = 'md', href, onClick, type = 'button', className = '' }: Props) {
  const md = size === 'md'
  const main = tone === 'violet'
  const look = `group/btn inline-flex shrink-0 items-center justify-center rounded-[6px] font-medium tracking-[-0.011em] transition-[background-color,box-shadow,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-2 ${
    md ? 'h-10 gap-2 px-4 text-[14px]' : 'h-8 gap-1.5 px-3 text-[13px]'
  } ${
    main
      ? 'bg-[#ededef] text-[#0b0b0c] shadow-[inset_0_1px_0_rgb(255_255_255/.6),0_1px_2px_rgb(0_0_0/.4)] hover:bg-white'
      : 'bg-white/[0.03] text-fg shadow-[inset_0_0_0_1px_var(--pw-hair-2)] hover:bg-white/[0.07]'
  } ${className}`
  const glyph =
    icon === 'none' ? null : icon === 'arrow' ? (
      <Chevron />
    ) : (
      <Px k={icon} className={`${md ? 'size-3' : 'size-2.5'} ${main ? '' : 'text-mut'}`} />
    )
  const inner = (
    <>
      {children}
      {glyph}
    </>
  )
  if (href)
    return (
      <a href={href} className={look}>
        {inner}
      </a>
    )
  return (
    <button type={type} onClick={onClick} className={look}>
      {inner}
    </button>
  )
}
