'use client'

import { CLOSING, GITHUB, REPO_LIVE, SPOTS, WAITLIST_ID } from './content'
import { MONO } from './blueprint'
import { Dither } from './Dither'
import { InitCopy } from './Terminal'
import { BlockButton } from './BlockButton'

/* The close: one line with a block cursor, the two ways in, and the command. The dither rises from the bottom of
   the whole band on hover, the page's last bit of colour before the footer. */
export function Closing() {
  return (
    <section aria-label="Get started" className="group relative overflow-hidden px-5 pb-36 pt-24 text-center md:pb-44 md:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-36 opacity-30 transition-opacity duration-300 ease-out group-hover:opacity-100 group-hover:duration-150 md:h-44">
        <Dither scene="fade" px={4} className="blur-[1.5px]" />
      </div>
      <p className={`${MONO} text-mut-2`}>
        <span className="text-violet-2">❯</span> pawl ask “should we try it?”
      </p>
      <h2 className="mx-auto mt-6 max-w-[880px] text-[44px] font-light leading-[1.02] tracking-[-0.04em] text-fg [text-wrap:balance] md:text-[76px]">
        <span className="text-mut">Stop answering the same question.</span> Let Pawl take it.
        <span aria-hidden className="ml-2 inline-block h-[0.74em] w-[0.4em] translate-y-[0.04em] bg-violet-2 [animation:pw-blink_1.1s_steps(2,start)_infinite] motion-reduce:animate-none" />
      </h2>
      <p className="mt-5 text-[16px] text-mut-2">The first {SPOTS} teams get Cloud first. {CLOSING.sub}</p>
      <div className="relative mt-9 flex flex-wrap justify-center gap-2.5">
        <BlockButton href={`#${WAITLIST_ID}`}>{CLOSING.primary}</BlockButton>
        {REPO_LIVE && (
          <BlockButton href={GITHUB} tone="dark" icon="fork">
            {CLOSING.secondary}
          </BlockButton>
        )}
        {REPO_LIVE && <InitCopy />}
      </div>
      <style>{`@keyframes pw-blink { to { visibility: hidden } }`}</style>
    </section>
  )
}
