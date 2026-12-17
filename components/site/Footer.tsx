import { FOOTER, GITHUB, LICENSE, REPO_LIVE, VERSION } from './content'
import { FooterMark } from './FooterMark'
import { PxArrow } from './icons'
import { MONO, TAG } from './blueprint'
import { Wordmark } from './ui'

/* The footer: the links as columns, a status line like the TUI's, and the PAWL block wordmark across the width,
   barely there, above the dithered fade. */
export function Footer() {
  return (
    <footer className="border-t border-hair">
      <div className="grid gap-12 px-5 pb-12 pt-14 md:grid-cols-[minmax(0,1fr)_auto] md:px-10">
        <div>
          <Wordmark height={16} />
          <p className="mt-3 max-w-[300px] text-[14px] leading-[1.55] text-mut">{FOOTER.line} Every answer shows where it came from.
            <a href="#fn-footer" className="ml-0.5 align-super font-mono text-[10px] text-[#ff9f43] hover:underline">[1]</a>
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 text-[14px] sm:grid-cols-3 sm:gap-16">
          {FOOTER.cols.map(([h, links]) => (
            <div key={h}>
              <p className={TAG}>[ {h} ]</p>
              <ul className="mt-4 space-y-3">
                {links.map(([l, href]) => (
                  <li key={l}>
                    <a href={href} className="text-mut transition-colors hover:text-fg">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-hair px-5 py-3 md:px-10 ${MONO} text-mut-2`}>
        <span className="rounded-[2px] bg-accent px-1.5 text-white">PAWL</span>
        <span>{REPO_LIVE ? VERSION : 'pre-launch'}</span>
        <span className="text-white/20">│</span>
        <span>{LICENSE}</span>
        <span className="text-white/20">│</span>
        {REPO_LIVE ? (
          <a href={GITHUB} className="hover:text-fg">
            github
          </a>
        ) : (
          <span>open source at launch</span>
        )}
        <span className="text-white/20 max-sm:hidden">│</span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 animate-pulse rounded-full bg-[#8fe0b0]" />0 guesses today
        </span>
        <span className="ml-auto">{FOOTER.copyright}</span>
      </div>
      <div className="border-t border-hair px-5 pt-10 md:px-10">
        <FooterMark />
      </div>
      <div className={`flex items-center justify-between gap-4 px-5 py-4 md:px-10 ${MONO} text-mut-2`}>
        <p id="fn-footer">
          <span className="text-[#ff9f43]">[1]</span> This footer. We checked.
        </p>
        <p className="hidden items-center gap-2 text-white/25 sm:flex">
          poke the pixels <PxArrow dir="up" size={9} />
        </p>
      </div>
    </footer>
  )
}
