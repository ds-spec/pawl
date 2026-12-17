import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

/* Where applications are kept. The default is a JSON file in .data/, which is enough to run the page locally and
   on one long-lived server. On serverless hosting the disk doesn't last: swap this adapter for a database (Turso,
   Postgres) or a form service, keeping the same three functions. */
export type Application = {
  name: string
  email: string
  role: string
  docs: string
  volume: string
  company: string
  use: string
  places: string[]
  kind: 'company' | 'personal'
  at: string
  position: number
}

export interface WaitlistStore {
  count(): Promise<number>
  find(email: string): Promise<Application | undefined>
  add(a: Omit<Application, 'position' | 'at'>): Promise<Application>
}

const FILE = path.join(process.cwd(), '.data', 'waitlist.json')

async function readAll(): Promise<Application[]> {
  try {
    return JSON.parse(await readFile(FILE, 'utf8')) as Application[]
  } catch {
    return []
  }
}

// one write at a time, so two applications at once never get the same place in line
let queue: Promise<unknown> = Promise.resolve()

export const fileStore: WaitlistStore = {
  async count() {
    return (await readAll()).length
  },
  async find(email) {
    return (await readAll()).find((a) => a.email === email)
  },
  add(input) {
    const run = queue.then(async () => {
      const all = await readAll()
      const existing = all.find((a) => a.email === input.email)
      if (existing) return existing
      const app: Application = { ...input, at: new Date().toISOString(), position: all.length + 1 }
      await mkdir(path.dirname(FILE), { recursive: true })
      await writeFile(FILE, JSON.stringify([...all, app], null, 2))
      return app
    })
    queue = run.catch(() => {})
    return run
  },
}


