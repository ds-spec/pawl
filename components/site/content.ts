/* Every word on the Pawl site. Pawl is open source and in its waitlist, so the page shows it at work for a made-up
   company, Relay (an email API), instead of customer logos or quotes. Relay, its people and its numbers are
   placeholders; the product claims are what Pawl is being built to do. */

export const PRODUCT = 'Pawl'
export const VERSION = 'v0.1'
export const LICENSE = 'MIT'
/* the PAWL block wordmark, used by the TUI and the footer */
export const WORDMARK = ['█▀█ ▄▀█ █ █ █ █  ', '█▀▀ █▀█ ▀▄▀▄▀ █▄▄']
export const SPOTS = 100
export const FOUNDING = '49' // Cloud price, per month, locked for the first SPOTS teams for as long as they stay
export const GITHUB = 'https://github.com/pawl-ai/pawl'
/* false until the open-source repo is public. While false, every GitHub link is hidden and the copy says the code ships at launch. Flip to true on launch day. */
export const REPO_LIVE = false
export const WAITLIST_ID = 'waitlist'

export const NAV = {
  links: [
    ['Product', '#product'],
    ['Agents', '#agents'],
    ['Pricing', '#pricing'],
    ['Questions', '#faq'],
  ] as [string, string][],
  github: 'GitHub',
  cta: 'Apply to join',
}

export const HERO = {
  pill: 'Waitlist open',
  title: ['The support agent', 'that shows its sources.'],
  sub: 'Pawl answers your customers from your docs, links every sentence to the page it came from, and hands the rest to your team. Open source, and set up by your own coding agent.',
  placeholder: 'What’s your work email?',
  cta: 'Apply to join',
  note: 'Free to self-host at launch. MIT licensed.',
}

/* The hero's thread, played once as it comes into view. Every item has its place from the start, so nothing
   moves while it plays. `at` is when it appears, in ms. */
export type ThreadItem =
  | { kind: 'customer'; at: number; name: string; text: string; time: string }
  | { kind: 'tool'; at: number; name: string; text: string }
  | { kind: 'answer'; at: number; parts: [string, number?][]; time: string }
  | { kind: 'sources'; at: number; pages: [string, string][] }
  | { kind: 'handoff'; at: number; rule: string; to: string; note: string }
  | { kind: 'reaction'; at: number; text: string }

export const THREAD: { place: string; items: ThreadItem[] } = {
  place: 'relay.dev · Help',
  items: [
    { kind: 'customer', at: 200, name: 'Ana Duarte', time: '2:41 PM', text: 'Since we moved to kitehq.com our emails land in spam. What did we miss?' },
    { kind: 'tool', at: 900, name: 'search_docs', text: '“spam after domain switch” · 3 pages match' },
    { kind: 'tool', at: 1400, name: 'read_page', text: 'domains/dmarc, help/warm-up' },
    {
      kind: 'answer',
      at: 2100,
      time: '2:41 PM',
      parts: [
        ['The new domain has no DMARC record yet. Add one at your registrar.', 1],
        [' Then send at about a fifth of your usual volume for seven days while it warms up.', 2],
      ],
    },
    { kind: 'sources', at: 2600, pages: [['Set up DMARC', 'docs.relay.dev/domains/dmarc'], ['Warming up a new domain', 'help.relay.dev/a/warm-up']] },
    { kind: 'reaction', at: 3300, text: 'That fixed it, thanks' },
    { kind: 'customer', at: 4300, name: 'Sam Ortiz', time: '2:44 PM', text: 'We were charged twice this month. Can you refund one?' },
    { kind: 'handoff', at: 5200, rule: 'Refunds go to a person', to: 'Maya Chen', note: 'Reply drafted · thread attached' },
  ],
}

/* The source map: one answer, each sentence tied to the lines it came from */
export const TRACE = {
  claim: 'Every sentence, traced to its page',
  sub: 'Pawl writes an answer only from what it read, then checks each sentence against its source. Hover a sentence to see where it came from.',
  question: 'Since we moved to kitehq.com our emails land in spam. What did we miss?',
  sentences: [
    { text: 'The new domain has no DMARC record yet.', src: 0 },
    { text: 'Add a TXT record at _dmarc.kitehq.com with p=none to start.', src: 0 },
    { text: 'Then send at about a fifth of your usual volume for seven days.', src: 1 },
    { text: 'Mailbox providers trust a new domain as its volume grows slowly.', src: 1 },
  ],
  pages: [
    {
      title: 'Set up DMARC',
      url: 'docs.relay.dev/domains/dmarc',
      lines: [
        [12, 'Every sending domain needs its own DMARC record.', [0]],
        [13, 'Without one, Gmail and Outlook treat mail as unverified.', []],
        [14, 'Add a TXT record at _dmarc.yourdomain.com:', [1]],
        [15, 'v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com', [1]],
      ] as [number, string, number[]][],
    },
    {
      title: 'Warming up a new domain',
      url: 'help.relay.dev/a/warm-up',
      lines: [
        [3, 'Start at about 20% of your usual daily volume.', [2]],
        [4, 'Increase it a little each day for the first week.', [2]],
        [5, 'Providers build trust in a domain from steady volume.', [3]],
      ] as [number, string, number[]][],
    },
  ],
  checks: [
    ['Sure', '0.93'],
    ['Pages read', '2 of 498'],
    ['Sentences with a source', '4 of 4'],
    ['Took', '4.2 sec'],
  ] as [string, string][],
}

/* Handing off */
export const HANDOFF = {
  claim: 'It never guesses. It hands off.',
  sub: 'You decide what always goes to a person. Pawl brings the whole thread and a reply that’s ready to send.',
  rules: [
    ['Refunds and billing disputes', 'Always a person', true],
    ['Legal, contracts and DPAs', 'Always a person', true],
    ['Customer sounds upset', 'Always a person', true],
    ['Pawl is less than 0.6 sure', 'Always a person', true],
    ['Plan questions', 'Pawl answers', false],
  ] as [string, string, boolean][],
  card: {
    from: 'Sam Ortiz',
    email: 'sam@lumen.so',
    subject: 'Charged twice this month',
    rule: 'Refunds go to a person',
    to: 'Maya Chen',
    summary: 'Two charges of $29 on Dec 1, same card. Asking to refund one.',
    draft: 'Hi Sam, you’re right: you were charged twice on December 1. I’ve refunded the second $29 charge, and it will be back on your card in 5 to 10 days.',
  },
}

/* Setup: the agent does it */
export const SETUP = {
  claim: 'Your agent sets it up',
  sub: 'Claude Code and Cursor read the Pawl skill, run the CLI and wire the widget into your app. You sign in once, in your browser, so no key ever lands in the chat.',
  session: [
    { k: 'you', text: 'Set up Pawl on our docs and add the widget to the app.' },
    { k: 'tool', text: 'Read skill pawl' },
    { k: 'cmd', text: 'npx pawl@latest init' },
    { k: 'cmd', text: 'pawl login' },
    { k: 'out', text: 'Opened your browser. Signed in as maya@relay.dev' },
    { k: 'cmd', text: 'pawl sources add https://docs.relay.dev' },
    { k: 'out', text: 'Read 412 pages · 3 min' },
    { k: 'edit', text: 'app/layout.tsx  +2' },
    { k: 'cmd', text: 'pawl ask "how do I verify a domain?"' },
    { k: 'out', text: 'Answered with 2 sources in 3.1 sec' },
    { k: 'agent', text: 'Pawl is live on docs.relay.dev and in the app. One diff to review.' },
  ] as { k: 'you' | 'tool' | 'cmd' | 'out' | 'edit' | 'agent'; text: string }[],
  mcp: { title: 'For your customers’ agents', sub: 'One address puts your docs inside their Claude, ChatGPT or Cursor.', name: 'Relay docs', slug: 'relay-docs', url: 'https://mcp.trypawl.com/relay', description: 'Relay’s docs, answered by Pawl', tools: 3 },
}

export const PRICING = {
  claim: 'Free to run yourself',
  sub: 'Pay when you’d rather we ran it.',
  more: ['More than 10,000 answers a month?', 'Volume pricing, SSO and a DPA, set together.', 'Talk to us'] as [string, string, string],
}
export const PLANS = [
  { name: 'Open source', line: 'On your own server, with your own model key.', amt: '0', per: 'forever', rule: 'Unlimited answers', feats: ['Every feature, MIT licensed', 'Docker in one command', 'Widget, MCP and the CLI · Slack soon', 'Your data never leaves you'], cta: REPO_LIVE ? 'Star on GitHub' : 'Get it at launch', href: REPO_LIVE ? GITHUB : `#${WAITLIST_ID}`, main: false },
  { name: 'Cloud', line: 'Hosted by us, nothing to run.', amt: '79', per: 'per month', note: `$${FOUNDING} a month, locked, for the first ${SPOTS} teams`, rule: '2,000 answers a month', feats: ['Everything in open source', 'Hosted and kept up by us', 'Model costs included', 'Then $20 per 1,000 more answers', 'Hand off to your help desk'], cta: 'Apply to join', href: `#${WAITLIST_ID}`, main: true },
  { name: 'Team', line: 'For a support team sharing one inbox.', amt: '249', per: 'per month', rule: '10,000 answers a month', feats: ['Everything in Cloud', 'Then $15 per 1,000 more answers', 'Five seats and roles', 'Embed Pawl in your own product', 'Priority support'], cta: 'Apply to join', href: `#${WAITLIST_ID}`, main: false },
] as { name: string; line: string; amt: string; per: string; note?: string; rule: string; feats: string[]; cta: string; href: string; main: boolean }[]

export const WAITLIST = {
  claim: `Be one of the first ${SPOTS}`,
  sub: 'Pawl Cloud at', // followed by the struck-through $79 and the founding price
  places: ['Website widget', 'In the app', 'Slack', 'Discord', 'Email', 'Help desk'],
  fields: {
    places: 'Where do customers ask today?',
    name: 'Your name',
    email: 'Work email',
    role: 'Your role',
    roleHint: 'Founder, engineer, head of support…',
    docs: 'Link to your docs',
    docsHint: 'Optional. We set Pawl up on it with you.',
    volume: 'Support questions a month',
    volumes: ['Under 100', '100–1k', '1k–10k', '10k+'] as const,
    company: 'Company',
    companyHint: 'Optional for a personal project',
    use: 'Your product, in one line',
    useHint: 'What should Pawl answer questions about?',
    kind: 'This is for',
    kinds: ['A company', 'A personal project'] as const,
  },
  submit: 'Apply to join',
  sending: 'Sending',
  done: { title: 'You’re number {n} of {total}.', line: 'We read every application and write back by hand within two days.' },
  over: { title: 'You’re number {n}.', line: `The first ${SPOTS} are in. You’re first in line for the next round, and the open-source code is yours at launch.` },
  promise: ['No newsletter. One email when your spot opens.', 'Open source either way: the code ships at launch, MIT.'],
}

export const FAQ_HEAD = { claim: 'Questions', sub: 'What founders ask before they let an agent talk to their customers.', link: 'Ask us anything' }
export const FAQS: { q: string; a: string }[] = [
  { q: 'Does Pawl ever make things up?', a: 'Pawl answers only from the sources you connect, and every sentence it sends has to point at one. When nothing answers the question, it says so and hands off instead of guessing.' },
  { q: 'Is it really open source?', a: 'Yes, under MIT, from launch day. The whole product is in the repo: the agent, the widget, the MCP server and the CLI. Slack and email come next. Pawl Cloud runs the same code, hosted for you.' },
  { q: 'What can it read?', a: 'Your docs site, a help center, Notion, Markdown in a GitHub repo, PDFs and past tickets. It reads them again on a schedule, so answers change when your docs do.' },
  { q: 'How does my agent set it up?', a: 'At launch, you’ll install the skill in Claude Code or Cursor, or run npx pawl init. Your agent adds your sources and the widget, and you sign in once with pawl login in your browser.' },
  { q: 'When does it hand off to a person?', a: 'When it isn’t sure, when the customer asks for one, and whenever a rule you set matches: refunds, legal, a plan change. The person gets the thread and a drafted reply.' },
  { q: 'Which models does it use?', a: 'On your own server, the model you choose: Claude, GPT or an open model. On Pawl Cloud the model cost is in the price.' },
  { q: 'Why a waitlist?', a: `We’re letting ${SPOTS} teams onto Pawl Cloud first, so we can set each one up with them and fix what we find. They pay $${FOUNDING} a month instead of $79, locked for as long as they stay. The open-source repo ships at launch too, and it isn’t gated: anyone can self-host it. The waitlist closes once ${SPOTS} teams are in.` },
]

export const CLOSING = { title: 'Let Pawl take the first question.', primary: 'Apply to join', secondary: 'Star on GitHub', sub: REPO_LIVE ? 'The code is yours today.' : 'Open source at launch, MIT.' }

export const FOOTER = {
  line: 'The open-source support agent.',
  cols: [
    ['Product', [['How it works', '/#product'], ['For agents', '/#agents'], ['Pricing', '/#pricing'], ['Waitlist', `/#${WAITLIST_ID}`]]],
    ['Open source', REPO_LIVE ? [['GitHub', GITHUB], ['License', GITHUB], ['Self-host', '/#pricing']] : [['Self-host', '/#pricing'], ['Get it at launch', `/#${WAITLIST_ID}`]]],
    ['Legal', [['Privacy', '/privacy'], ['Terms', '/terms']]],
  ] as [string, [string, string][]][],
  copyright: `© ${new Date().getFullYear()} ${PRODUCT}`,
}

export const META = {
  title: `${PRODUCT}, the open-source support agent that shows its sources`,
  description: 'Pawl answers your customers from your docs, links every sentence to the page it came from, and hands the rest to your team. Open source and agent-first, an alternative to Chatbase.',
  siteName: PRODUCT,
  url: 'https://trypawl.com',
  keywords: ['open source chatbase alternative', 'AI support agent', 'customer support chatbot', 'docs chatbot', 'MCP server', 'Claude Code skill', 'self-hosted support bot', 'agent-first'],
  twitter: '@pawl',
}

export type LegalDoc = { title: string; sub: string; updated: string; sections: { heading: string; body: string[] }[]; contact: [string, string] }
export const LEGAL: { privacy: LegalDoc; terms: LegalDoc } = {
  privacy: {
    title: 'Privacy Policy',
    sub: 'What Pawl collects, why, and what you can ask us to do with it.',
    updated: 'Updated December 16, 2026',
    contact: ['Questions about your data?', 'hello@detentui.com'],
    sections: [
      { heading: 'Who we are', body: ['Pawl is made by Deep, the maker of Detent (detentui.com). Pawl is in early access: today this site is a waitlist, and Pawl Cloud is not open yet.'] },
      { heading: 'The waitlist', body: ['When you apply, we keep what you type into the form: your name, email, company, role, the link to your docs, where your customers ask, how many questions you get, what your product does and whether Pawl is for a company or a personal project.', 'We use it to read your application, decide who gets in first and write to you about your spot. We don’t sell it, and we don’t add you to anyone else’s list.'] },
      { heading: 'Where it is kept', body: ['Applications are stored in a Cloudflare D1 database, and the site runs on Cloudflare. When you apply, a short notice with your application is sent to the maker through Telegram so it gets read quickly. Emails about your spot come from hello@detentui.com.'] },
      { heading: 'Cookies and tracking', body: ['This site sets no cookies and runs no tracking or advertising scripts.'] },
      { heading: 'Self-hosted Pawl', body: ['When you run the open-source code on your own server, your docs, conversations and customer data stay with you and never reach us.'] },
      { heading: 'Pawl Cloud', body: ['Before Pawl Cloud opens, this policy will be updated to cover what the hosted service stores (your account, the sources you connect and your customers’ conversations) and every provider that processes it. You will be told before anything changes.'] },
      { heading: 'Your rights', body: ['You can ask to see, correct, export or delete your application at any time, or leave the waitlist. Write to hello@detentui.com and we will do it within 30 days, usually much sooner.'] },
    ],
  },
  terms: {
    title: 'Terms of Service',
    sub: 'The terms for using this site and joining the Pawl waitlist.',
    updated: 'Updated December 16, 2026',
    contact: ['Questions about these terms?', 'hello@detentui.com'],
    sections: [
      { heading: 'Early access', body: ['Pawl is in early access. Today these terms cover this site and the waitlist. Pawl Cloud, the hosted service, will come with its own terms before it opens, and you will see them before you sign up.'] },
      { heading: 'The waitlist', body: ['Joining is free and doesn’t commit you to anything. A spot on the list is not a promise of access, a price or a date. We may change the waitlist, the order or the plans as Pawl takes shape.'] },
      { heading: 'The open-source code', body: ['The Pawl code will be licensed under MIT. Your use of the code is covered by that licence, not by these terms.'] },
      { heading: 'This site', body: ['The demos and examples on this site show what Pawl is being built to do. They are illustrations, not a live service, and the companies in them are made up.'] },
      { heading: 'Changes', body: ['We may update these terms as Pawl grows. The date at the top shows the latest version.'] },
    ],
  },
}

export const NOT_FOUND = { code: '404', title: 'No page answers that.', sub: 'The link may be old, or the page has moved.', cta: 'Back to the start' }

