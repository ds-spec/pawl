# Pawl site: design brief

Newest word wins. Dec 10: Pawl's own identity. Learned from linear.app (depth) and Prism (dashboard room). Copied from neither.

## The idea: every answer comes with a receipt

Pawl's one promise is that every answer carries its source. The site's mark is the **thread**: a thin white line from a sentence to the line it came from, with a light travelling along it. A dashed amber thread that turns away to a person is a handoff.

## Direction (Dec 10, approved): after Autumn (useautumn.com)

The owner called Autumn's old site "A level". Take its moves, never its city or copy:

- **Artwork dithered in code** (`Dither.tsx`, Bayer 8×8, violet → magenta → pink ramp, crisp pixels). The city is made of your docs: lit windows are lines Pawl read, the rare orange window is a cited one. Also `fade` (rising from the bottom of a cell) and `glow` scenes. No image files, no AI art.
- **Spec-sheet frame:** one 1280 column between rails, a hairline and nodes between sections, a mono label band on each (`// THE PROBLEM`), hatched bands between some.
- **No callout lines** (removed, owner, Dec 10). Orange `#ff9f43` marks citations only: `[1]` footnotes and source paths.
- **The dither only on hover,** rising in an empty band at the bottom of a cell, never behind text.
- **Light two-tone headings:** first line grey at 300, second white ("AI support / makes things up.").
- **Square controls:** buttons radius 3, chips 2, the arrow sits in its own square.
- **Hero (Dec 10, owner chose):** centred, after Firecrawl in black. Ground (owner, Dec 10: the 160px hairline grid and then an animated pixel field were both rejected): clean black at the top, and Pawl's dithered glow (`Dither scene="glow"`) rising behind the showcase. Then faint 5×5 pixel glyphs, two violet sparkles, bracket tags in the corners, character dust round the terminal. Under the line, tabs `Terminal · Website · Slack` that loop: Pawl's own TUI (block-letter PAWL wordmark, boxes with the label cut into the border, braille spinner, ▰▱ bar, `[1]` footnotes, status line, block cursor), then the same answer in the widget on relay.dev, then in a Slack thread with a handoff. The terminal is where a founder tests Pawl; the tabs show customers get the same sourced answer everywhere (Terminal.tsx). Other windows keep the frosted bezel.
- **A different idea in every section:** stats as four numbers, each with its proof under it (footnotes, a read/write/cite bar, sure→answered / unsure→@maya, `docker compose up`); the problem as a pile of real support mess; the solution as three columns: your docs in (with page counts), Pawl's five steps lighting in turn, every channel out (with today's answers); features as six cells, each with a small working piece (a footnote, a rule, the gaps bars, model chips, `docker compose up`, the MCP address), then three short ones; a quiet dither under the footer. No city in the header (owner, Dec 10): learn how Autumn designs, never let it read as a copy.

## From Firecrawl (Dec 10)

- **Numbered section labels:** `[ 02 / 11 ] · THE PROBLEM`, the number violet. `SECTIONS` in blueprint.tsx holds the total.
- **Try it** (Playground.tsx): a question box with channel tabs; three written-out answers stream in with footnotes and sources. Any other question gets Pawl's honest answer: it won't guess, hands off, and it goes to the Gaps report.
- **API tabs** (Api.tsx): Node / Python / cURL / MCP on the left, the same JSON on the right, sources orange.
- **Bracket tags** in the hero panel's corners: `[ 214 pages read ]`, `[ 0 guessed ]`.

## Tokens

- **Type:** Geist 300/400/500, hero 60 / −0.035em; Geist Mono for labels and code.
- **Colour:** page `#0a0a0b`, hairlines `#1c1c1f` / `#27272a`, text `#ffffff` / `#d4d4d8` / `#9f9fa6` / `#6b6b72`. Violet `#6e5bff` / `#a99dff`, magenta `#ec6fd0`, pink `#fde8f7`, orange `#ff9f43` (citations only).

## The page

1. Hero (centred line, Apply, `npx pawl init`, the Terminal / Website / Slack showcase); channels strip.
2. At a glance, the problem (live audit), the solution, Try it, features (Sections.tsx, Audit.tsx, Playground.tsx).
3. How it works (Works.tsx), setup (Setup.tsx), the API (Api.tsx).
4. Pricing over the city, waitlist, questions, the close, the footer with the city under it.

Honesty: no customers yet, so no quotes or logos of customers. Relay is a made-up demo and says so.

## Section designs (Dec 10, second pass)

- **Visuals over text (owner, Dec 10):** sections open with the two-tone heading alone, no paragraph beside it. Feature cells are a working piece and a title, no description. Extra points become mono chips. Let the screens, boards and traces carry the meaning.
- **Icons:** 7×7 pixel glyphs (`icons.tsx`: `Px`, and `Tile`, which turns violet on hover), drawn like the dither. Use them on cards, steps, chips and verdicts.
- **At a glance:** each number has a small diagram: sentences wired to the page lines, a read/write/cite timeline with a playhead, the sure/unsure fork ending at Maya, your server + your key.
- **The solution:** packets run along short wires from docs into Pawl and from Pawl out to channels; Pawl's steps carry icons.
- **In the box (owner, Dec 11, after Polar's feature grid; replaces the Dec 10 pixel icons):** twelve line diagrams (`IconGrid.tsx`), one per feature, drawn on a 64 grid and shown at 84px with 1px strokes: solid lines for the thing, dotted lines for guides, one small filled square as the only accent. Hover or tap a cell and the strokes draw themselves in once; the accent turns violet (orange on Sources, where it marks a citation). Nothing plays by itself.
- **Shared:** every section opens with `Intro` (the two-tone heading). Windows sit on a faint 16px dot grid (`DOTS`). The dither only rises on hover, in an empty band at the bottom of a cell (`HoverGlow`). Orange stays citations only.
- **The problem (drawn, not written):** the customer's question as one bubble, then two answers as lines of a message, a typical bot and Pawl, checked together. Pawl's lines are wired to the lit line of the docs page or to Maya; the bot's made-up lines end in a dashed ? and the old one goes to an archived v1 page. Score is four verdict blocks and one number. Sentences only on hover.
- **How it works:** a trace of five steps across the top with start times (+0.0s, +0.4s…) and a progress line; below, the step in words with a big faint number and three facts, and the real screen on the right.
- **Try it:** kept as the centred input with the streamed answer and sources under it (owner preferred it to the two-pane version, Dec 10).
- **Setup:** the agent session plays line by line when it scrolls into view, with a TUI status line; three commands to copy on the left.
- **API:** one window with the request and the 200 response side by side and a status line (POST /v1/ask · 3.4s · 2 sources); Streams, Handoffs, Typed underneath.
- **Pricing:** three cells; answers a month as a row of 24 blocks; the main plan has a violet top edge.
- **Waitlist:** the 100 spots as a 10×10 board beside the form, what you get underneath.
- **Questions:** numbered disclosures, the open one raised.
- **Close and footer:** one line with a violet block cursor, Apply, GitHub and the copyable command; the footer has a TUI status line and the PAWL block wordmark in faint squares.

- **Setup (Dec 10 rework):** left, six steps (skill, CLI, sign in, docs, widget, test) that check off as the agent reaches them, then the three by-hand commands. Right, the session as Claude Code shows it: the prompt, each tool call (`Bash(...)`, `Update(...)`) with its result folded under `⎿`, a two-line green diff, a sign-off line and a status bar. The window keeps its full height from the start.
- **Footer (Dec 10, playful):** the PAWL block wordmark is made of tiles you can play with: tiles under the pointer light violet to pink and fade behind it like a trail, and a click sends a pink ripple out. The tagline carries an orange footnote `[1]` that resolves under the wordmark: "This footer. We checked." The status line adds "0 guesses today".
- **Gradient, used sparingly (owner, Dec 10):** the dithered gradient appears in three places only: the hero's glow behind the showcase, the closing band (brightens on hover), and on hover of the main pricing plan. No other cell gets a hover glow, and the footer has no band under it. Hover fades are snappy: 150ms in, 300ms out.
- **Copy leads with the outcome (owner, Dec 10):** every headline says what changes for the founder or their customer before it says how. Hero: "Answer every customer in seconds. Never with a guess." Sections: "Fast for your customers. Safe for you." · "One made-up answer costs you a customer." · "Your docs already have the answers. Pawl gives them out." · "Every answer shows its work." · "Live in one prompt." · "Put answers anywhere." · waitlist "Be one of the first 100" · close "Stop answering the same question. Let Pawl take it." No numbers or promises beyond what the page already shows.
- **The solution (Dec 10, made technical):** a schematic in the site's own language. A TUI status bar on top; sources on the left as mono rows with ▰ sync bars and page counts; Pawl as a chip in the middle (notch, in0–in3 and out0–out3 pins, read → cite → route lighting in turn); straight traces with orange pixel packets flowing in and violet packets flowing out on live channels only; channels on the right as OUT/01–04 rows, widget and mcp live, slack and email dashed and soon. A three-line log of answers going out runs underneath. On phones the traces hide and the chip stacks between the two lists.
- **Arrows are pixels (owner, Dec 10):** every arrow is drawn on a 5×5 pixel grid (`PxArrow`: right, up, out) to match the icon set. Arrow boxes on buttons and the waitlist pill use `SlideArrow`: on hover of the link (`group/arrow`) the arrow slides out right and a second slides in. Text arrows inside content ("Settings → Domains") and terminal ✓ marks stay as text.
- **Channels at launch (owner, Dec 10):** the website widget and MCP (plus the CLI and API) are live. Slack and email, and Discord, Intercom and Zendesk in the channel strip, carry a small "soon" tag everywhere they appear: In the box, the channel strip, the hero tab, Try it, the solution cards, pricing and the FAQ.
- **The problem (Dec 10, made readable):** one customer, Jonas, asks one question. A typical bot and Pawl each answer in three short, real lines; each line gets its verdict in turn (made up, out of date, sourced with its page, handed off to Maya), wrong lines get struck through, and a score counts up in each header. Under each answer, "What happens next" fills four steps: the bot's customer edits the wrong record, stays in spam, waits for a refund and cancels; Pawl's adds DMARC, reaches the inbox, Maya sorts the refund, stays. The earlier abstract bars-and-wires version was dropped because it didn't say what went wrong.
- **Setup (Dec 10, decluttered):** heading full width on top; left is two numbered blocks (01 the prompt to paste with Copy, 02 the one diff to review) and the three by-hand commands as one code block with one Copy; right is the agent session. The six-step checklist was dropped because the session already shows the steps.
- **Buttons (owner, Dec 11, calmer; replaces the block-and-tile button):** BlockButton.tsx: a label and one small glyph, nothing else. The main action is solid white (#ededef, hover white) with dark text; everything else is dark with a hairline edge. 40px (md) or 32px (sm), radius 6, a chevron that slides 2px on hover. Violet stays out of buttons so it can mean cited and focus. Pricing links use the same two looks (`VIOLET_BTN` is now the white main look).
- **Waitlist form (Dec 11, Nevo's application fields):** name, work email, company, role, link to docs (optional), where customers ask, the product in one line, support questions a month (under 100 / 100–1k / 1k–10k / 10k+, our stand-in for Nevo's budget field), and company vs personal project. Submit is the main (white) BlockButton. `npm run waitlist > waitlist.csv` exports every application newest first, for researching each one and writing back by hand.
- **Pre-launch honesty (Dec 11):** `REPO_LIVE = false` in content.ts until the open-source repo is public. While false: no GitHub links (nav, footer, closing, waitlist success, pricing, FAQ), no `npx pawl init` button, and the copy says "open source at launch" (hero chip, closing, waitlist promise, FAQ, footer status "pre-launch"). The Setup commands carry an "at launch" tag. Flip it to true on launch day and every link comes back.
