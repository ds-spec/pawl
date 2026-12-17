# linear.app, studied for Pawl

Dec 10, 2026. The homepage was walked top to bottom at 1440×900, and the values below were read from the live page (computed styles, the images' real sizes, and the SVG masks over them). It builds on the Dec 5 study of the whole site in `detent/research_notes/linear-study.md`.

## The one finding

Linear looks expensive because of **what it leaves out and how it lights what's left**. The type is small, the sections all follow one pattern, and every product picture is a real screen, shown big, cropped, faded at two edges, with the context dimmed and **one thing lit on top**. Nothing is tilted or decorated on the homepage.

## What's on the page, in order

1. A thin announcement bar, then the nav (73px, `blur(20px)`, bottom hairline `rgb(255 255 255 / .08)`).
2. Hero: a 44px headline in two lines, two 40px pill buttons, a "New · Workbench →" chip on the far right. Under it, the **real app in HTML**, 1320px wide, in a frame.
3. A row of customer logos ("Powering more than 50,000 companies").
4. Five sections, each the same: a two-tone heading, then a **joined grid** of two or three cards.
5. Two big quote cards in colour (white, pale blue, lime) between sections: the only colour on the page.
6. "A platform you can build on": three text columns split by hairlines.
7. A centred close at 72px, two buttons, then the footer in five columns.

## The system (measured)

| Thing | Value |
|---|---|
| Page | `#08090a`, Inter Variable |
| H1 | 44 / 44, weight 590, −0.44px |
| H2 (every section) | 32 / 40, weight 590, −0.16px. Line one `#f7f8f8`, line two `#8a8f98`. |
| Close | 72px, centred |
| Section | 128px above and below; content 1344 wide (46px side padding); heading at x 78 |
| Buttons | 40px pills, 15px / 510. Primary `#e5e5e6` on `#08090a` with the five-layer stack shadow. Secondary white at 5% with an inset 3% ring and a 4% top edge. |
| Joined grid | Gaps are 1px of `rgb(255 255 255 / .08)` showing through; outer border 1px same; **radius 8**; cells `#08090a`. |
| Card caption | Padding 32. 18px: lead in `#d0d6e0` at 510 ("Workbench."), the rest `#8a8f98` at 400. A 40px round arrow on the right. |
| Badge | "Beta": 10px / 510, text `#828fff` on indigo at 20%, radius 4, padding 0 8. |
| Hero frame | `#090a0b`, radius 20, padding 8, around the live app (radius 20). The sidebar sits at 80% opacity with a radial light in its top-left corner and darkens towards the bottom. |

## How the pictures work (the part we were missing)

- **They're real screens, rendered flat at 3×** (a 2688×1920 PNG shown at 894×640). The hero is live HTML; the cards are images. Nothing on the homepage is tilted.
- **Shown big and cropped.** The screen fills the card edge to edge and runs off its bottom and right side. You see a third of a window, at true size, so it reads as a real product, not a thumbnail.
- **Faded on two edges with SVG gradients in the page colour.** Bottom: solid for 22%, clear by 53%. Right: solid for 4%, clear by 36%. The caption then sits on clean black.
- **Context dimmed, one thing lit.** In "Workbench" the sidebar and editor sit at about 40%, and the model menu floats over them at full brightness with a shadow. In the hero, the composer floats over the dimmed app. One focus per picture, always.
- **Depth from layers, not effects:** a near-black frame, a lit top edge, a darker layer above a lighter one, a soft shadow under the one thing that floats. No glow.

## Pawl now, against this

| | Pawl today | Linear |
|---|---|---|
| Headline type | 72px serif hero, 42–56 serif sections | 44 / 32, sans 590, two-tone |
| Section pattern | four different patterns (film, document, tilted grid, sand cards) | one pattern, repeated |
| Pictures | small HTML pieces, tilted in 3D, evenly lit | one big real screen per card, flat, cropped, faded on two edges, one thing lit |
| Grid | radius 16, cells with 40% fades | radius 8, 1px joined gaps, captions on clean black |
| Space | sections 100–190px | 128 everywhere |
| Colour | orange accent in many places | colour only in the quote cards and status dots |

What already works, by your word: the hero, where the dark product sits big on the light page.

## Plan (for your yes)

1. **One section pattern for the whole page:** a two-tone heading (line one ink, line two grey), then a joined grid of cards. 128px between sections.
2. **Rebuild every picture the Linear way:** a real Pawl screen, large, flat, cropped off the bottom and right, faded on those edges, the context dimmed to about 40%, and one element lit on top (the answer with its sources, Maya's handoff, the gap draft, the MCP call). No tilt.
3. **Smaller, calmer type:** hero about 56, sections 32–36 with the second line grey. Keep the serif for the hero and the close only, or drop it for Geist 590: your call.
4. **Keep the hero film** (the one screen that changes as you scroll), with Linear's frame: `#090a0b`, radius 20, padding 8, the list at 80% with the corner light.
5. **Keep the footnotes idea,** set in the same quieter type.
6. **Colour only where it means something:** status dots and the source numbers.

The open choice: **keep the page light** (Fuse's off-white, the product dark, as in the hero you liked) **or go dark end to end** like Linear. I'd keep it light. It's ours, and the dark product reads strongest on it.
