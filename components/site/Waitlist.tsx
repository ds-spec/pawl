'use client'

import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { FOUNDING, GITHUB, REPO_LIVE, SPOTS, WAITLIST, WAITLIST_ID } from './content'
import { bump, PREFILL, useTaken } from './taken'
import { Big, MONO, TAG } from './blueprint'
import { BlockButton } from './BlockButton'

const fill = (s: string, n: number) => s.replace('{n}', String(n)).replace('{total}', String(SPOTS))
type Kind = (typeof WAITLIST.fields.kinds)[number]
type Volume = (typeof WAITLIST.fields.volumes)[number]

/* The spots as a 10 × 10 board: taken squares are white, yours lights violet once you apply, the rest are empty. */
function Spots({ taken, mine }: { taken: number | null; mine?: number }) {
  const n = taken ?? 0
  return (
    <div>
      <div aria-hidden className="grid w-full max-w-[360px] grid-cols-10 gap-[5px]">
        {Array.from({ length: SPOTS }, (_, i) => {
          const me = mine === i + 1
          return (
            <span
              key={i}
              className={`aspect-square rounded-[2px] transition-colors duration-500 ${me ? 'bg-violet-2 shadow-[0_0_0_3px_rgb(169_157_255/.25)]' : i < n ? 'bg-fg/80' : 'bg-white/[0.05] shadow-[inset_0_0_0_1px_rgb(255_255_255/.04)]'}`}
              style={{ transitionDelay: `${Math.min(i, 60) * 8}ms` }}
            />
          )
        })}
      </div>
      <p className="mt-4 flex gap-5 font-mono text-[11.5px] text-mut-2">
        <span>
          <span className="text-fg tabular-nums">{taken === null ? '–' : Math.min(n, SPOTS)}</span> taken
        </span>
        <span>
          <span className="text-fg-2 tabular-nums">{taken === null ? '–' : Math.max(0, SPOTS - n)}</span> open
        </span>
        <span>{n >= SPOTS ? 'first round full' : `closes at ${SPOTS}`}</span>
      </p>
    </div>
  )
}

function Label({ htmlFor, children, hint }: { htmlFor?: string; children: ReactNode; hint?: string }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-4">
      <label htmlFor={htmlFor} className="text-[13px] font-medium text-fg">
        {children}
      </label>
      {hint && <span className="hidden truncate text-[12px] text-mut-2 sm:block">{hint}</span>}
    </div>
  )
}

const input = 'h-11 w-full rounded-[3px] bg-page px-3.5 text-[14.5px] text-fg shadow-[inset_0_0_0_1px_var(--pw-hair-2)] outline-none transition-shadow placeholder:text-mut-2 hover:shadow-[inset_0_0_0_1px_var(--pw-mut-2)] focus-visible:shadow-[inset_0_0_0_1px_var(--pw-accent),0_0_0_3px_color-mix(in_srgb,var(--pw-accent)_18%,transparent)] focus-visible:outline-none'

/* Apply to join, the way a good questionnaire asks: a centered card on the warm board, the spots on top, the email
   and company, then where customers ask today as chips you tap, the product in one line, and one ink button.
   It turns into your place in line once it lands. The hero's email field fills the email here. */
export function Waitlist() {
  const taken = useTaken()
  const [places, setPlaces] = useState<string[]>([])
  const [kind, setKind] = useState<Kind>(WAITLIST.fields.kinds[0])
  const [volume, setVolume] = useState<Volume | ''>('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState<number | null>(null)
  const email = useRef<HTMLInputElement>(null)
  const company = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const on = (e: Event) => {
      const v = (e as CustomEvent<string>).detail
      if (email.current && v) email.current.value = v
      window.setTimeout(() => (v ? company.current : email.current)?.focus({ preventScroll: true }), 500)
    }
    window.addEventListener(PREFILL, on)
    return () => window.removeEventListener(PREFILL, on)
  }, [])

  const toggle = (p: string) => setPlaces((ps) => (ps.includes(p) ? ps.filter((x) => x !== p) : [...ps, p]))

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sending) return
    const f = new FormData(e.currentTarget)
    setSending(true)
    setError('')
    try {
      const r = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name: f.get('name'), email: f.get('email'), role: f.get('role'), docs: f.get('docs'), volume, company: f.get('company'), use: f.get('use'), places, kind: kind === WAITLIST.fields.kinds[0] ? 'company' : 'personal' }),
      })
      const d = await r.json()
      if (!r.ok) throw new Error(d.error ?? 'Something went wrong. Try again.')
      setDone(d.position)
      bump(d.taken)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Try again.')
    } finally {
      setSending(false)
    }
  }

  const over = done !== null && done > SPOTS
  const result = done !== null ? (over ? WAITLIST.over : WAITLIST.done) : null

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="flex flex-col px-5 py-16 md:px-10 md:py-20 lg:border-r lg:border-hair">
        <Big
          dim={`${WAITLIST.claim}.`}
          bright={
            <>
              {WAITLIST.sub} <s className="text-mut-2 decoration-[2px]">$79</s> ${FOUNDING}.
            </>
          }
        />
        <div className="mt-12">
          <Spots taken={taken} mine={done !== null && !over ? done : undefined} />
        </div>
      </div>

      <div className="border-t border-hair bg-[#0c0c0d] px-5 py-12 md:px-10 md:py-16 lg:border-t-0">
          {result && done !== null ? (
            <div role="status" className="py-6">
              <p className={TAG}>[ You’re in line ]</p>
              <p className="mt-6 text-[34px] font-light leading-[1.1] tracking-[-0.035em] text-fg tabular-nums">{fill(result.title, done)}</p>
              <p className="mt-3 max-w-[440px] text-[15px] leading-[1.6] text-mut">{result.line}</p>
              <div className="mt-7">
                {REPO_LIVE && (
                  <BlockButton href={GITHUB} tone="dark" icon="fork">
                    Star Pawl on GitHub
                  </BlockButton>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <Label htmlFor="wl-name">{WAITLIST.fields.name}</Label>
                  <input id="wl-name" name="name" required minLength={2} maxLength={120} autoComplete="name" placeholder="Maya Chen" className={input} />
                </div>
                <div className="min-w-0">
                  <Label htmlFor="wl-email">{WAITLIST.fields.email}</Label>
                  <input ref={email} id="wl-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={input} />
                </div>
                <div className="min-w-0">
                  <Label htmlFor="wl-company">{WAITLIST.fields.company}</Label>
                  <input ref={company} id="wl-company" name="company" autoComplete="organization" placeholder={WAITLIST.fields.companyHint} className={input} />
                </div>
                <div className="min-w-0">
                  <Label htmlFor="wl-role">{WAITLIST.fields.role}</Label>
                  <input id="wl-role" name="role" maxLength={80} autoComplete="organization-title" placeholder={WAITLIST.fields.roleHint} className={input} />
                </div>
              </div>

              <div>
                <Label htmlFor="wl-docs" hint={WAITLIST.fields.docsHint}>
                  {WAITLIST.fields.docs}
                </Label>
                <input id="wl-docs" name="docs" type="text" inputMode="url" maxLength={300} placeholder="docs.yourproduct.com" className={input} />
              </div>

              <fieldset>
                <legend className="mb-2 text-[13px] font-medium text-fg">{WAITLIST.fields.places}</legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {WAITLIST.places.map((p) => {
                    const on = places.includes(p)
                    return (
                      <button
                        key={p}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(p)}
                        className={`flex h-11 items-center justify-center gap-2 rounded-[3px] px-3 text-[13.5px] transition-[background-color,box-shadow,color] duration-150 ${on ? 'bg-white/[0.08] text-fg shadow-[inset_0_0_0_1px_rgb(169_157_255/.55)]' : 'bg-fg/[0.02] text-fg-2 shadow-[inset_0_0_0_1px_var(--pw-hair)] hover:bg-fg/[0.05]'}`}
                      >
                        {on && (
                          <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                            <path d="M2.5 6.2 5 8.5l4.5-5" />
                          </svg>
                        )}
                        {p}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <div>
                <Label htmlFor="wl-use" hint={WAITLIST.fields.useHint}>
                  {WAITLIST.fields.use}
                </Label>
                <input id="wl-use" name="use" required minLength={10} maxLength={300} placeholder="An email API. People ask about DNS, limits and webhooks." className={input} />
              </div>

              <fieldset className="flex flex-wrap items-center justify-between gap-3">
                <legend className="sr-only">{WAITLIST.fields.volume}</legend>
                <span aria-hidden className="text-[13px] font-medium text-fg">
                  {WAITLIST.fields.volume}
                </span>
                <div role="radiogroup" className="flex rounded-[4px] bg-fg/[0.03] p-1 shadow-[inset_0_0_0_1px_var(--pw-hair)]">
                  {WAITLIST.fields.volumes.map((v) => (
                    <button key={v} type="button" role="radio" aria-checked={v === volume} onClick={() => setVolume(v)} className={`h-8 rounded-[3px] px-3 text-[13px] tabular-nums transition-colors ${v === volume ? 'bg-fg/[0.08] text-fg' : 'text-mut hover:text-fg'}`}>
                      {v}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="flex flex-wrap items-center justify-between gap-3">
                <legend className="sr-only">{WAITLIST.fields.kind}</legend>
                <span aria-hidden className="text-[13px] font-medium text-fg">
                  {WAITLIST.fields.kind}
                </span>
                <div role="radiogroup" className="flex rounded-[4px] bg-fg/[0.03] p-1 shadow-[inset_0_0_0_1px_var(--pw-hair)]">
                  {WAITLIST.fields.kinds.map((k) => (
                    <button key={k} type="button" role="radio" aria-checked={k === kind} onClick={() => setKind(k)} className={`h-8 rounded-[3px] px-3.5 text-[13px] transition-colors ${k === kind ? 'bg-fg/[0.08] text-fg' : 'text-mut hover:text-fg'}`}>
                      {k}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div>
                <BlockButton type="submit" className="w-full !max-w-none">
                  {sending ? WAITLIST.sending : WAITLIST.submit}
                </BlockButton>
                <p className={`mt-3 text-center text-[12.5px] ${error ? 'text-stop' : 'text-mut-2'}`} aria-live="polite">
                  {error || WAITLIST.promise[0]}
                </p>
              </div>
            </form>
          )}
      </div>
    </div>
  )
}
