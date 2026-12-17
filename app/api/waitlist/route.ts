import { notifyApplied } from '@/lib/notify'
import { store } from '@/lib/store'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/* how many have applied: the number the spots meter shows */
export async function GET() {
  return Response.json({ taken: await store.count() })
}

/* apply: returns your place in line. Applying twice with the same email returns the place you already have. */
export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Send the form as JSON.' }, { status: 400 })
  }
  const email = String(body.email ?? '').trim().toLowerCase()
  const company = String(body.company ?? '').trim().slice(0, 120)
  const name = String(body.name ?? '').trim().slice(0, 120)
  const role = String(body.role ?? '').trim().slice(0, 80)
  const volume = String(body.volume ?? '').trim().slice(0, 20)
  let docs = String(body.docs ?? '').trim().slice(0, 300)
  if (docs && !/^https?:\/\//i.test(docs)) docs = `https://${docs}`
  const use = String(body.use ?? '').trim()
  const kind = body.kind === 'personal' ? 'personal' : 'company'
  const places = Array.isArray(body.places) ? body.places.filter((p): p is string => typeof p === 'string').map((p) => p.slice(0, 40)).slice(0, 10) : []

  if (name.length < 2) return Response.json({ error: 'Tell us your name.' }, { status: 400 })
  if (docs && !/^https?:\/\/[^\s/]+\.[^\s]+$/i.test(docs)) return Response.json({ error: 'That docs link doesn’t look right.' }, { status: 400 })
  if (!EMAIL.test(email) || email.length > 254) return Response.json({ error: 'That email doesn’t look right.' }, { status: 400 })
  if (use.length < 10) return Response.json({ error: 'Tell us a little more about your product.' }, { status: 400 })
  if (use.length > 1000) return Response.json({ error: 'Keep it under 1,000 characters.' }, { status: 400 })

  const known = await store.find(email)
  const app = await store.add({ name, email, role, docs, volume, company, use, places, kind })
  const taken = await store.count()
  if (!known) await notifyApplied(app, taken)
  return Response.json({ position: app.position, taken })
}
