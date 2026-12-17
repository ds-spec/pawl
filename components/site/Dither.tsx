'use client'

import { useEffect, useRef } from 'react'

/* Pawl's artwork, drawn in code with ordered (Bayer 8×8) dithering, after Autumn's pixel art. A scene returns a
   value on the colour ramp for each pixel (0 black … 1 pink), or a special colour: 10 is orange, the colour of a
   cited page. The canvas is drawn small and scaled up with crisp pixels. */

const BAYER = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21]

const RAMP: [number, number, number][] = [
  [10, 10, 11],
  [24, 18, 58],
  [52, 38, 160],
  [110, 91, 255],
  [182, 76, 226],
  [244, 114, 208],
  [255, 214, 244],
]
const SPECIAL: Record<number, [number, number, number]> = {
  10: [255, 159, 67],
  11: [94, 234, 212],
}

export type Scene = 'city' | 'fade' | 'glow' | 'band' | 'ramp' | 'side'

function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Tower = { x0: number; x1: number; top: number; far: boolean; seed: number }

/* a skyline of towers: each tower is a stack of pages, its windows the lines on them. A few are orange: cited. */
function towers(w: number, h: number): Tower[] {
  const r = rng(7)
  const out: Tower[] = []
  for (const far of [true, false]) {
    let x = -Math.round(r() * 8)
    while (x < w) {
      const bw = Math.round((far ? 10 : 14) + r() * (far ? 18 : 26))
      const top = Math.round(h * (far ? 0.22 + r() * 0.3 : 0.42 + r() * 0.36))
      if (!far || r() > 0.15) out.push({ x0: x, x1: x + bw, top, far, seed: Math.floor(r() * 1e6) })
      x += bw + (far ? Math.round(r() * 3) : 2 + Math.round(r() * 8))
    }
  }
  return out
}

function draw(canvas: HTMLCanvasElement, scene: Scene, px: number, tick: number) {
  const box = canvas.getBoundingClientRect()
  const w = Math.max(1, Math.ceil(box.width / px))
  const h = Math.max(1, Math.ceil(box.height / px))
  if (canvas.width !== w) canvas.width = w
  if (canvas.height !== h) canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const img = ctx.createImageData(w, h)
  const d = img.data
  const n = RAMP.length - 1

  // the city's furniture, computed once per draw
  const T = scene === 'city' ? towers(w, h) : []
  const horizon = h * 0.7
  const sun = { x: w * 0.64, y: h * 0.46, r: h * 0.3 }

  const value = (x: number, y: number): number => {
    const u = x / w
    const v = y / h
    // rises softly from nothing at the top, with only a gentle swell across the width
    if (scene === 'fade') return Math.pow(v, 2.1) * (0.86 + 0.14 * Math.sin(u * 4 + 1))
    if (scene === 'glow') {
      const dd = Math.hypot((u - 0.5) * 1.4, v - 1.05)
      return Math.max(0, 0.95 - dd * 1.2)
    }
    // one band rising across a row: dark at the top, violet to pink toward the bottom right
    if (scene === 'ramp') return Math.max(0, Math.pow(Math.max(0, (v - 0.35) / 0.65), 1.3) * (0.62 + 0.38 * u) + 0.04 * Math.sin(u * 14 + v * 3))
    // rising from the right edge
    if (scene === 'side') return Math.pow(Math.max(0, (u - 0.3) / 0.7), 1.8) * (0.85 + 0.15 * Math.sin(v * 6))
    if (scene === 'band') return Math.max(0, 0.55 - Math.abs(v - 0.5) * 1.1) * (0.7 + 0.3 * Math.sin(u * 9))

    // city: towers in front, then the sun, then the sky
    let hit: Tower | null = null
    for (let i = T.length - 1; i >= 0; i--) {
      const t = T[i]
      if (x >= t.x0 && x < t.x1 && y >= t.top) {
        if (!hit || (!t.far && hit.far)) hit = t
        if (!t.far) break
      }
    }
    if (hit) {
      const lx = x - hit.x0
      const ly = y - hit.top
      const bw = hit.x1 - hit.x0
      // the lit edge on the sun side
      if (lx === bw - 1 && !hit.far) return 0.42
      // windows: two pixels wide, every four, rows every five
      if (lx > 1 && lx < bw - 2 && lx % 4 < 2 && ly > 2 && ly % 5 < 2) {
        const r = rng(hit.seed + Math.floor(lx / 4) * 131 + Math.floor(ly / 5) * 977)()
        const flick = rng(hit.seed + tick * 7919 + Math.floor(lx / 4) * 31 + Math.floor(ly / 5))()
        if (r > 0.985 && !hit.far) return 10
        if (r > (hit.far ? 0.78 : 0.7)) return flick > 0.12 ? (hit.far ? 0.5 : 0.62) : 0.2
      }
      return hit.far ? 0.17 + (1 - ly / (h - hit.top)) * 0.06 : 0.05
    }
    const sd = Math.hypot(x - sun.x, (y - sun.y) * 1.05)
    if (sd < sun.r && y < horizon) {
      const k = (y - (sun.y - sun.r)) / (2 * sun.r)
      // the sun's cut lines, wider toward the bottom
      const band = sun.r * 0.16
      const off = y - sun.y
      if (off > 0 && off % band < (off / sun.r) * band * 0.7) return 0.32
      return 0.97 - k * 0.3
    }
    const g = Math.pow(Math.min(1, y / horizon), 2.2)
    const halo = Math.max(0, 1 - sd / (sun.r * 2.4)) * 0.25
    return Math.min(0.75, 0.04 + g * 0.48 + halo)
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const t = value(x, y)
      let c: [number, number, number]
      if (t >= 10) c = SPECIAL[t] ?? SPECIAL[10]
      else {
        const vv = Math.max(0, Math.min(1, t)) * n
        const b = Math.floor(vv)
        const thr = (BAYER[(y % 8) * 8 + (x % 8)] + 0.5) / 64
        c = RAMP[Math.min(n, vv - b > thr ? b + 1 : b)]
      }
      const i = (y * w + x) * 4
      d[i] = c[0]
      d[i + 1] = c[1]
      d[i + 2] = c[2]
      d[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
}

export function Dither({ scene, px = 3, className = '', live = false }: { scene: Scene; px?: number; className?: string; live?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    let tick = 0
    const run = () => draw(c, scene, px, tick)
    run()
    const ro = new ResizeObserver(run)
    ro.observe(c)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = live && !reduce ? setInterval(() => {
      tick++
      run()
    }, 1400) : undefined
    return () => {
      ro.disconnect()
      if (t) clearInterval(t)
    }
  }, [scene, px, live])
  return <canvas ref={ref} aria-hidden className={`block h-full w-full [image-rendering:pixelated] ${className}`} />
}
