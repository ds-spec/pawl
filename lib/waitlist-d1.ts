import { env } from 'cloudflare:workers'
import type { Application, WaitlistStore } from './waitlist'

/* The waitlist on Cloudflare D1 (binding WAITLIST, table in migrations/). The database numbers each application,
   and the unique email means applying twice returns the place you already have. */
type Row = Omit<Application, 'places'> & { places: string }
const db = () => (env as { WAITLIST: D1Database }).WAITLIST
const parse = (r: Row): Application => ({ ...r, places: JSON.parse(r.places) as string[] })

export const d1Store: WaitlistStore = {
  async count() {
    const r = await db().prepare('SELECT COUNT(*) AS n FROM applications').first<{ n: number }>()
    return r?.n ?? 0
  },
  async find(email) {
    const r = await db().prepare('SELECT * FROM applications WHERE email = ?').bind(email).first<Row>()
    return r ? parse(r) : undefined
  },
  async add(a) {
    await db()
      .prepare('INSERT INTO applications (email, name, role, docs, volume, company, use, places, kind, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(email) DO NOTHING')
      .bind(a.email, a.name, a.role, a.docs, a.volume, a.company, a.use, JSON.stringify(a.places), a.kind, new Date().toISOString())
      .run()
    return (await this.find(a.email))!
  },
}
