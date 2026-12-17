'use client'

import { useEffect, useState } from 'react'

/* How many have applied, from /api/waitlist: the real count, never a made-up one. One request per page load,
   shared by every part that shows it; `bump` updates them all after someone applies. */
let cache: Promise<number> | null = null
const subs = new Set<(n: number) => void>()

export function useTaken() {
  const [n, setN] = useState<number | null>(null)
  useEffect(() => {
    cache ??= fetch('/api/waitlist')
      .then((r) => r.json())
      .then((d: { taken: number }) => d.taken)
      .catch(() => 0)
    cache.then(setN)
    subs.add(setN)
    return () => {
      subs.delete(setN)
    }
  }, [])
  return n
}

export function bump(n: number) {
  cache = Promise.resolve(n)
  subs.forEach((s) => s(n))
}

/* The hero's email field hands its address to the waitlist form further down */
export const PREFILL = 'pawl:prefill'
export function prefill(email: string) {
  window.dispatchEvent(new CustomEvent(PREFILL, { detail: email }))
}
