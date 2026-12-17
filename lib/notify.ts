import type { Application } from './waitlist'

/* Pings the owner on Telegram when someone new applies. Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID
   (wrangler secrets in production, .env.local locally); without them this does nothing. A failed ping
   never fails the application. */
export async function notifyApplied(a: Application, taken: number) {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chat = process.env.TELEGRAM_CHAT_ID
  if (!token || !chat) return
  const api = process.env.TELEGRAM_API ?? 'https://api.telegram.org'

  const text = [
    `New Pawl application #${a.position} (${taken} total)`,
    '',
    `${a.name}${a.role ? `, ${a.role}` : ''}${a.company ? ` at ${a.company}` : ''}`,
    a.email,
    a.docs ? `Docs: ${a.docs}` : null,
    a.volume ? `Volume: ${a.volume}` : null,
    `For: ${a.kind === 'personal' ? 'myself' : 'a company'}`,
    a.places.length ? `Asked in: ${a.places.join(', ')}` : null,
    '',
    a.use,
  ]
    .filter((l) => l !== null)
    .join('\n')

  try {
    await fetch(`${api}/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text: text.slice(0, 4000), disable_web_page_preview: true }),
      signal: AbortSignal.timeout(4000),
    })
  } catch {
    // the application is saved either way
  }
}
