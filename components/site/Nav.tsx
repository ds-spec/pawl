'use client'

import { useEffect, useState } from 'react'
import { GITHUB, NAV, PRODUCT, REPO_LIVE, WAITLIST_ID } from './content'
import { PRIMARY, Wordmark } from './ui'

/* The bar, inside the page's side rules: the mark, four links, GitHub and one ink button. It sits on a 20px blur. On a phone the links fold into a sheet. `home` prefixes the section links on other pages. */
export function Nav({ home = '' }: { home?: string }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-hair bg-page/70 backdrop-blur-[20px]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-[8px] focus:bg-btn focus:px-4 focus:py-2 focus:text-btn-fg">
        Skip to content
      </a>
      <nav aria-label="Main" className="relative mx-auto flex h-16 max-w-[1344px] items-center gap-8 px-5 text-[13px] md:px-12">
        <a href={home || '#top'} aria-label={PRODUCT} className="flex items-center">
          <Wordmark height={16} />
        </a>
        <ul className="ml-auto hidden items-center gap-7 md:flex">
          {NAV.links.map(([label, href]) => (
            <li key={href}>
              <a href={`${home}${href}`} className="text-mut transition-colors hover:text-fg">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-3 md:ml-4 md:border-l md:border-hair md:pl-6">
          {REPO_LIVE && (
            <a href={GITHUB} className="hidden h-8 items-center px-1 text-mut transition-colors hover:text-fg sm:flex">
              {NAV.github}
            </a>
          )}
          <a href={`${home}#${WAITLIST_ID}`} className={`flex h-8 items-center rounded-[3px] px-3.5 text-[13px] font-medium ${PRIMARY}`}>
            {NAV.cta}
          </a>
          <button type="button" aria-expanded={open} aria-controls="phone-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)} className="grid size-8 place-items-center rounded-[8px] text-fg md:hidden">
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden>
              {open ? <path d="M4 4l8 8M12 4l-8 8" /> : <path d="M2.5 5.5h11M2.5 10.5h11" />}
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <ul id="phone-menu" className="border-t border-hair px-6 pb-6 pt-2 md:hidden">
          {[...NAV.links, ...(REPO_LIVE ? [[NAV.github, GITHUB] as [string, string]] : [])].map(([label, href]) => (
            <li key={href}>
              <a href={href.startsWith('#') ? `${home}${href}` : href} onClick={() => setOpen(false)} className="flex h-12 items-center border-b border-hair text-[16px] text-fg">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
