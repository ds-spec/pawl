// Prints every waitlist application as CSV, newest first, so you can research each one and write back by hand.
// Usage: npm run waitlist > waitlist.csv
import { readFile } from 'node:fs/promises'

const rows = JSON.parse(await readFile(new URL('../.data/waitlist.json', import.meta.url), 'utf8').catch(() => '[]'))
const cols = ['position', 'at', 'name', 'email', 'company', 'role', 'kind', 'volume', 'docs', 'places', 'use']
const cell = (v) => `"${String(Array.isArray(v) ? v.join('; ') : v ?? '').replaceAll('"', '""')}"`
console.log(cols.join(','))
for (const r of rows.reverse()) console.log(cols.map((c) => cell(r[c])).join(','))
