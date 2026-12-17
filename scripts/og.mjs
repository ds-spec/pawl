/* Draws the share card (app/opengraph-image.png). The logo is the image: PAWL in the CLI's block letters, huge and
   built from Pawl's dither, lit from below so each letter runs violet at the top to hot pink-white at the foot.
   A soft violet haze behind gives it depth, and an orange block after the L is the
   cursor and the citation mark at once. One line under it says what Pawl is.
   Run `npm run og` after changing it. The Worker can't run next/og, so the card ships as a static file. */
import { writeFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'
import { createElement as h } from 'react'
import { ImageResponse } from 'next/og.js'

const W = 1200
const H = 630
const WORDMARK = ['█▀█ ▄▀█ █ █ █ █  ', '█▀▀ █▀█ ▀▄▀▄▀ █▄▄']
const TAGLINE = 'The support agent that shows its sources.'

const BAYER = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21]
const RAMP = [[10, 10, 11], [24, 18, 58], [52, 38, 160], [110, 91, 255], [182, 76, 226], [244, 114, 208], [255, 214, 244]]
const ORANGE = [255, 159, 67]
const PAGE = [10, 10, 11]

// the dither's grain, and the size of one wordmark block in grains
const P = 5
const CELL = 10

// the wordmark as blocks: each character is two blocks, top and bottom
const blocks = new Set()
WORDMARK.forEach((line, row) =>
  [...line].forEach((ch, x) => {
    if (ch === '█' || ch === '▀') blocks.add(`${x},${row * 2}`)
    if (ch === '█' || ch === '▄') blocks.add(`${x},${row * 2 + 1}`)
  }),
)
const COLS = Math.max(...WORDMARK.map((l) => l.trimEnd().length))
const MARK_W = (COLS + 2) * CELL * P // the letters, a gap, and the orange block
const MARK_H = 4 * CELL * P
const MX = Math.round((W - MARK_W) / 2 / P) * P
const MY = 172 // the mark and the line under it, centred

const step = (t, gx, gy) => {
  const n = RAMP.length - 1
  const vv = Math.max(0, Math.min(1, t)) * n
  const b = Math.floor(vv)
  return Math.min(n, vv - b > (BAYER[(gy % 8) * 8 + (gx % 8)] + 0.5) / 64 ? b + 1 : b)
}

function pixel(x, y) {
  const gx = Math.floor(x / P)
  const gy = Math.floor(y / P)
  const cx = (gx * P - MX) / (CELL * P)
  const cy = (gy * P - MY) / (CELL * P)
  const bx = Math.floor(cx)
  const by = Math.floor(cy)

  // the orange block, sitting on the baseline one gap after the L
  if (bx === COLS + 1 && by === 3) return ORANGE

  // the letters, lit from below
  if (cx >= 0 && cy >= 0 && blocks.has(`${bx},${by}`)) return RAMP[Math.max(3, step(0.5 + 0.5 * (cy / 4), gx, gy))]

  // the haze behind the mark: smooth, no grain, so the crisp pixels read in front of it
  const hz = Math.max(0, 1 - Math.hypot((x - W / 2) / 560, (y - (MY + MARK_H * 0.7)) / 230))
  const a = 0.26 * hz * hz
  return PAGE.map((c, i) => Math.round(c + ([110, 91, 255][i] - c) * a))
}

function png(w, hgt, px) {
  const rows = []
  for (let y = 0; y < hgt; y++) {
    const row = Buffer.alloc(1 + w * 3)
    for (let x = 0; x < w; x++) row.set(px(x, y), 1 + x * 3)
    rows.push(row)
  }
  const crcT = new Int32Array(256).map((_, i) => {
    let c = i
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    return c
  })
  const crc = (buf) => {
    let c = -1
    for (const b of buf) c = crcT[(c ^ b) & 255] ^ (c >>> 8)
    return (c ^ -1) >>> 0
  }
  const chunk = (type, data) => {
    const len = Buffer.alloc(4)
    len.writeUInt32BE(data.length)
    const td = Buffer.concat([Buffer.from(type), data])
    const sum = Buffer.alloc(4)
    sum.writeUInt32BE(crc(td))
    return Buffer.concat([len, td, sum])
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(w, 0)
  ihdr.writeUInt32BE(hgt, 4)
  ihdr.set([8, 2, 0, 0, 0], 8)
  const out = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(Buffer.concat(rows))), chunk('IEND', Buffer.alloc(0))])
  return `data:image/png;base64,${out.toString('base64')}`
}

async function font(family, weight) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family.replace(' ', '+')}:wght@${weight}`)).text()
  const url = /url\((https:[^)]+\.ttf)\)/.exec(css)?.[1]
  if (!url) throw new Error(`No TTF for ${family} ${weight}`)
  return { name: family, weight, style: 'normal', data: await (await fetch(url)).arrayBuffer() }
}

const fonts = await Promise.all([font('Geist', 500)])
const tree = h(
  'div',
  { style: { width: W, height: H, display: 'flex', position: 'relative', fontFamily: 'Geist' } },
  h('img', { src: png(W, H, pixel), width: W, height: H, style: { position: 'absolute', left: 0, top: 0 } }),
  h(
    'div',
    { style: { position: 'absolute', left: 0, right: 0, top: MY + MARK_H + 38, display: 'flex', justifyContent: 'center', fontSize: 30, letterSpacing: -0.8, color: '#d4d4d8' } },
    TAGLINE,
  ),
)

const res = new ImageResponse(tree, { width: W, height: H, fonts })
const out = process.argv[2] ?? 'app/opengraph-image.png'
writeFileSync(out, Buffer.from(await res.arrayBuffer()))
console.log(`Share card: ${out}`)
