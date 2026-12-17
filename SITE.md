# Pawl

The waitlist site for Pawl, the open-source, agent-first support agent (a Chatbase alternative). Pawl's own warm dark identity, with depth learned from linear.app; the rules are in [DESIGN.md](DESIGN.md) and the research in [research/LINEAR.md](research/LINEAR.md).

```bash
npm install
npm run dev
```

## Where things are

| Path | What it is |
| --- | --- |
| `DESIGN.md`, `research/LINEAR.md` | The design brief and the linear.app study behind it. |
| `components/site/Story.tsx` | The hero line and the one dark screen that changes state as the four steps scroll. |
| `components/site/blueprint.tsx` | The page's blueprint column, section rows with nodes, `//` labels, the violet button. |
| `components/site/Works.tsx` | How Pawl works: five numbered rows and one window. |
| `components/site/Sections.tsx` | At a glance, the problem, the solution diagram, features. |
| `components/site/Dither.tsx` | The artwork, dithered in code on a canvas. |
| `components/site/Setup.tsx` | Set up by your coding agent. |
| `components/site/Terminal.tsx` | The hero: cells, the TUI, and the same answer on the website and in Slack. |
| `components/site/Audit.tsx` | The problem: a live audit of one bot answer. |
| `components/site/Playground.tsx` | Try it: ask Relay's docs. |
| `components/site/Api.tsx` | The API, in four tabs. |
| `components/site/Widget.tsx` | Pawl's chat widget, as a customer sees it. |
| `components/site/Waitlist.tsx` | The apply form and the 100-spot meter. The count is real (`taken.ts`). |
| `components/site/content.ts` | Most words on the site. `SPOTS` and `GITHUB` are at the top. The waitlist closes at `SPOTS` teams. |
| `components/site/brands.ts` | Brand marks from simple-icons (CC0). |
| `app/globals.css` | Pawl's tokens: warm black, warm greys, one ember accent. |
| `README.md`, `.github/assets/` | The GitHub README (what the repo page shows). Its pictures are SVGs drawn by `scripts/readme-art.py` (run it after changing copy or colours). |
| `app/api/waitlist/route.ts`, `lib/waitlist.ts` | The waitlist API and where applications are stored (`.data/waitlist.json`, gitignored). |

## Before launch

- [ ] Set `GITHUB`, `META.url` and `META.twitter` in `content.ts`.
- [ ] On launch day, set `REPO_LIVE = true` in `content.ts`: the GitHub links and `npx pawl init` come back.
- [ ] Swap `lib/waitlist.ts` for a database or a form service if you host on serverless (Vercel, Workers). The disk there doesn't last between requests.
- [ ] Have a lawyer replace the privacy policy and terms in `LEGAL`.
- [ ] `mcp.trypawl.com` (in the installer) doesn't exist yet.
- [ ] The dashboard, the 4.2 sec figure and the 92% eval are the made-up Relay demo and say so; swap them for real ones once Pawl has users.
- [ ] Portraits in `public/people` come from Detent's media set.
