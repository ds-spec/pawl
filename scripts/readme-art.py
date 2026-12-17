"""Draws the pictures for Pawl's GitHub README as SVG files in .github/assets/.

The README can't load the site's fonts, CSS or scripts, so every picture here is a self-contained SVG: system fonts,
the site's colours, pixel glyphs drawn as rects, and CSS animation inside the SVG (GitHub plays it when the SVG is
shown through <img>). Run: python3 scripts/readme-art.py
"""
import math
import os

OUT = os.path.join(os.path.dirname(__file__), '..', '.github', 'assets')
os.makedirs(OUT, exist_ok=True)

PAGE = '#0a0a0b'
RAISE = '#111113'
HAIR = 'rgba(255,255,255,0.08)'
HAIR2 = 'rgba(255,255,255,0.12)'
FG = '#ffffff'
FG2 = '#d4d4d8'
MUT = '#9f9fa6'
MUT2 = '#6b6b72'
ACCENT = '#6e5bff'
VIOLET = '#a99dff'
ORANGE = '#ff9f43'
GREEN = '#8fe0b0'
RED = '#ff8a8a'
AMBER = '#f2c94c'
SANS = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif"
MONO = "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"

LETTERS = {
    'P': ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
    'A': ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
    'W': ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '##.##', '#...#'],
    'L': ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
}
ICONS = {
    'check': ['.......', '......#', '.....#.', '#...#..', '.#.#...', '..#....', '.......'],
    'cross': ['.......', '.#...#.', '..#.#..', '...#...', '..#.#..', '.#...#.', '.......'],
    'warn': ['...#...', '..#.#..', '..#.#..', '.#.#.#.', '.#...#.', '#..#..#', '#######'],
    'arrow': ['.......', '...#...', '....#..', '#######', '....#..', '...#...', '.......'],
    'doc': ['#####..', '#...##.', '#....##', '#.###.#', '#.....#', '#.###.#', '#######'],
    'fork': ['#.....#', '.#...#.', '..#.#..', '...#...', '...#...', '...#...', '...#...'],
    'eye': ['.......', '..###..', '.#...#.', '#..#..#', '.#...#.', '..###..', '.......'],
}


def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def glyph(rows, x, y, px, fill, gap=0):
    """a pixel glyph as one path"""
    d = []
    s = px - gap
    for j, row in enumerate(rows):
        for i, c in enumerate(row):
            if c == '#':
                d.append(f'M{x + i * px:g} {y + j * px:g}h{s:g}v{s:g}h-{s:g}z')
    return f'<path d="{"".join(d)}" fill="{fill}"/>'


def wordmark(cx, y, px, fill):
    w = (5 * 4 + 2 * 3) * px
    x = cx - w / 2
    out = []
    for k, ch in enumerate('PAWL'):
        out.append(glyph(LETTERS[ch], x + k * 7 * px, y, px, fill, gap=max(1, px * 0.18)))
    return ''.join(out)


BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]


def dither(w, h, cell, field, tones):
    """ordered (Bayer) dithering of a 0..1 field into a few violet tones, the site's artwork style"""
    paths = {t: [] for t, _ in tones}
    s = cell - 1
    for j in range(h // cell):
        for i in range(w // cell):
            v = field(i * cell + cell / 2, j * cell + cell / 2)
            if v <= 0:
                continue
            th = (BAYER[j % 4][i % 4] + 0.5) / 16
            for t, lo in tones:
                if v * lo > th:
                    paths[t].append(f'M{i * cell} {j * cell}h{s}v{s}h-{s}z')
                    break
    return ''.join(f'<path d="{"".join(d)}" fill="{t}"/>' for t, d in paths.items() if d)


def frame(w, h, body, defs='', style=''):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" fill="none">'
        f'<defs><clipPath id="r"><rect width="{w}" height="{h}" rx="14"/></clipPath>{defs}</defs>'
        f'<style>{style}</style>'
        f'<g clip-path="url(#r)"><rect width="{w}" height="{h}" fill="{PAGE}"/>{body}</g>'
        f'<rect x=".5" y=".5" width="{w - 1}" height="{h - 1}" rx="13.5" stroke="{HAIR2}"/>'
        '</svg>'
    )


def text(x, y, s, size=14, fill=FG, font=SANS, weight=400, anchor='start', ls=0, extra=''):
    return f'<text x="{x}" y="{y}" font-family="{font}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}" letter-spacing="{ls}" {extra}>{esc(s)}</text>'


def write(name, svg):
    with open(os.path.join(OUT, name), 'w') as f:
        f.write(svg)
    print(f'{name}: {len(svg) // 1024} KB')


# ---------------------------------------------------------------- banner
def banner():
    W, H = 1280, 560

    def glow(x, y):
        dx = (x - W / 2) / (W * 0.5)
        dy = (y - (H + 60)) / (H * 0.36)
        return max(0.0, 1 - math.sqrt(dx * dx + dy * dy)) ** 1.4 * 1.5

    art = dither(W, H, 8, glow, [('#c9c0ff', 0.55), (VIOLET, 0.8), (ACCENT, 1.0), ('#3a2f8c', 1.6)])
    body = [
        f'<g opacity=".7">{art}</g>',
        f'<rect width="{W}" height="{H}" fill="url(#fade)"/>',
        # hairline grid, like the site's blueprint rows
        f'<path d="M80 0V{H}M{W - 80} 0V{H}" stroke="{HAIR}"/>',
        f'<path d="M0 64H{W}" stroke="{HAIR}"/>',
        text(104, 39, '[ 00 / 01 ]', 12, MUT2, MONO, ls=1),
        text(W - 104, 39, 'OPEN SOURCE  ·  MIT  ·  WAITLIST OPEN', 12, MUT2, MONO, anchor='end', ls=1.2),
        wordmark(W / 2, 112, 9, VIOLET),
        text(W / 2, 266, 'Answer every customer in seconds.', 52, FG, weight=500, anchor='middle', ls=-1.8),
        f'<text x="{W / 2}" y="326" font-family="{SANS}" font-size="52" font-weight="500" fill="{VIOLET}" text-anchor="middle" letter-spacing="-1.8">Never with a guess.<tspan class="cur" dx="10">▌</tspan></text>',
        
        text(W / 2, 378, 'The open-source support agent that cites every sentence and hands the rest to your team.', 17, MUT, anchor='middle', ls=-0.2),
    ]
    defs = (
        '<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">'
        f'<stop offset="0" stop-color="{PAGE}"/><stop offset=".55" stop-color="{PAGE}" stop-opacity=".92"/>'
        f'<stop offset="1" stop-color="{PAGE}" stop-opacity="0"/></linearGradient>'
    )
    style = '.cur{animation:b 1.1s steps(1) infinite}@keyframes b{50%{opacity:0}}@media (prefers-reduced-motion:reduce){.cur{animation:none}}'
    write('banner.svg', frame(W, H, ''.join(body), defs, style))


# ---------------------------------------------------------------- the answer, in the terminal
def answer():
    W, H = 1280, 640
    T = 12  # loop seconds
    lines = []
    y0 = 92

    def at(t):  # an element that appears at t seconds and stays until the loop ends
        return f'style="animation-delay:{t}s"'

    body = [
        f'<rect width="{W}" height="48" fill="{RAISE}"/>',
        f'<path d="M0 48.5H{W}" stroke="{HAIR}"/>',
        ''.join(f'<rect x="{24 + i * 18}" y="19" width="10" height="10" rx="2" fill="rgba(255,255,255,.14)"/>' for i in range(3)),
        text(92, 29, '~/relay — pawl', 13, MUT, MONO),
        text(W - 24, 29, 'demo · Relay is a made-up company', 12, MUT2, MONO, anchor='end'),
    ]
    # the question
    body.append(f'<g class="in" {at(0.2)}>' + text(40, y0, '$', 16, VIOLET, MONO) + text(62, y0, 'pawl ask "Why do our emails land in spam?"', 16, FG, MONO) + '</g>')
    # reading
    rows = [
        ('domains/dmarc.md', '42 lines', 'used', ORANGE),
        ('domains/verify.md', '18 lines', 'used', ORANGE),
        ('sending/spf.md', '31 lines', 'skipped', MUT2),
        ('limits.md', '12 lines', 'skipped', MUT2),
    ]
    body.append(f'<g class="in" {at(1.0)}>' + text(40, y0 + 46, '✓', 14, GREEN, MONO) + text(62, y0 + 46, 'read your docs', 14, FG2, MONO) + '</g>')
    for k, (f, n, s, c) in enumerate(rows):
        y = y0 + 76 + k * 26
        body.append(
            f'<g class="in" {at(1.3 + k * 0.25)}>'
            + text(62, y, '├' if k < 3 else '└', 14, MUT2, MONO)
            + text(88, y, f, 14, FG2 if s == 'used' else MUT2, MONO)
            + text(400, y, n, 14, MUT2, MONO)
            + text(520, y, s, 14, c, MONO)
            + '</g>'
        )
    # the answer box, written sentence by sentence
    by = y0 + 200
    body.append(f'<g class="in" {at(2.8)}><rect x="40" y="{by}" width="{W - 80}" height="150" rx="8" fill="rgba(110,91,255,.06)" stroke="rgba(169,157,255,.45)"/>' + f'<rect x="60" y="{by - 8}" width="66" height="16" fill="{PAGE}"/>' + text(68, by + 4, 'answer', 12, VIOLET, MONO) + '</g>')
    sents = [
        ('Your domain has no DMARC record, so inboxes can’t tell the mail is really yours.', '[1]'),
        ('Add the TXT record from Settings → Domains, then press Verify.', '[2]'),
        ('Most domains pass within an hour.', '[2]'),
    ]
    for k, (s, c) in enumerate(sents):
        y = by + 44 + k * 34
        body.append(f'<g class="in" {at(3.3 + k * 0.7)}><text x="64" y="{y}" font-family="{SANS}" font-size="17" fill="{FG}" letter-spacing="-0.2">{esc(s)}<tspan dx="5" dy="-6" font-family="{MONO}" font-size="12" fill="{ORANGE}" letter-spacing="0">{c}</tspan></text></g>')
    # sources
    sy = by + 190
    body.append(f'<g class="in" {at(5.6)}>' + text(40, sy, 'SOURCES', 12, MUT2, MONO, ls=1.2) + '</g>')
    for k, (n, p) in enumerate([('[1]', 'docs.relay.dev/domains/dmarc#L12'), ('[2]', 'docs.relay.dev/domains/verify#L4')]):
        y = sy + 30 + k * 26
        body.append(f'<g class="in" {at(5.9 + k * 0.3)}>' + text(40, y, n, 14, ORANGE, MONO) + text(80, y, p, 14, FG2, MONO) + '</g>')
    # status bar
    body.append(f'<path d="M0 {H - 48.5}H{W}" stroke="{HAIR}"/>')
    body.append(f'<g class="in" {at(6.7)}>' + text(40, H - 19, '✓ answered', 13, GREEN, MONO) + text(160, H - 19, '│   2 sources   │   3.1 sec   │   0 guessed', 13, MUT2, MONO) + '</g>')
    body.append(text(W - 40, H - 19, 'v0.1 preview', 13, MUT2, MONO, anchor='end'))

    style = (
        f'.in{{opacity:0;animation:in {T}s linear infinite}}'
        f'@keyframes in{{0%{{opacity:0}}1.5%{{opacity:1}}92%{{opacity:1}}96%{{opacity:0}}100%{{opacity:0}}}}'
        '@media (prefers-reduced-motion:reduce){.in{animation:none;opacity:1}}'
    )
    # animation-delay shifts each item's whole loop, so items must start hidden and stay until near the end: use a
    # per-item keyframe offset instead, which keeps every item in step with the same 12 s loop
    out = []
    for part in body:
        out.append(part)
    svg = frame(W, H, ''.join(out), '', style)
    # rewrite each delayed group to its own keyframes so the whole scene loops together
    import re
    rules = []
    idx = [0]

    def sub(m):
        t = float(m.group(1))
        i = idx[0]
        idx[0] += 1
        p = t / T * 100
        rules.append(f'.a{i}{{opacity:0;animation:k{i} {T}s linear infinite}}@keyframes k{i}{{0%,{p:.2f}%{{opacity:0;transform:translateY(4px)}}{p + 2:.2f}%,92%{{opacity:1;transform:none}}96%,100%{{opacity:0}}}}')
        return f'class="a{i}"'

    svg = re.sub(r'class="in" style="animation-delay:([\d.]+)s"', sub, svg)
    svg = svg.replace(f'<style>{style}</style>', '<style>' + ''.join(rules) + '@media (prefers-reduced-motion:reduce){[class^=a]{animation:none!important;opacity:1!important}}</style>')
    write('answer.svg', svg)


# ---------------------------------------------------------------- a typical bot vs Pawl
def compare():
    W, H = 1280, 560
    mid = W / 2
    body = [f'<rect x="{mid}" y="0" width="{mid}" height="{H}" fill="{RAISE}"/>', f'<path d="M{mid} 0V{H}" stroke="{HAIR}"/>', f'<rect x="{mid}" y="0" width="{mid}" height="2" fill="{VIOLET}"/>']
    # the question across the top
    body.append(f'<path d="M0 72.5H{W}" stroke="{HAIR}"/>')
    q = 'Customer: “My emails go to spam and a webhook failed. Can I get a refund?”'
    body.append(text(40, 44, q, 17, FG, ls=-0.2))
    body.append(text(W - 40, 44, 'same question · same docs', 12, MUT2, MONO, anchor='end'))

    def col(x0, title, score, score_label, score_fill, items, next_line, next_fill):
        out = [text(x0 + 40, 118, title, 12, VIOLET if title == 'PAWL' else MUT, MONO, ls=1.4)]
        out.append(text(x0 + mid - 110, 122, score, 34, score_fill, weight=300, anchor='end', ls=-1))
        out.append(text(x0 + mid - 40, 122, score_label, 12, MUT2, MONO, anchor='end'))
        for k, (s, tag, why, fill, bg, icon, struck) in enumerate(items):
            y = 182 + k * 96
            out.append(f'<path d="M{x0 + 40} {y - 22}V{y + 42}" stroke="{HAIR2}"/>')
            out.append(text(x0 + 58, y, s, 16, FG2 if not struck else MUT, ls=-0.15, extra='text-decoration="line-through"' if struck else ''))
            tw = len(tag) * 7.4 + 34
            out.append(f'<rect x="{x0 + 58}" y="{y + 14}" width="{tw:.0f}" height="22" rx="3" fill="{bg}"/>')
            out.append(glyph(ICONS[icon], x0 + 66, y + 20, 1.43, fill))
            out.append(text(x0 + 82, y + 29, tag, 11, fill, MONO, ls=0.8))
            out.append(text(x0 + 58 + tw + 12, y + 29, why, 12, ORANGE if tag == 'SOURCED' else MUT2, MONO))
        out.append(f'<path d="M{x0} {H - 72.5}H{x0 + mid}" stroke="{HAIR}"/>')
        out.append(text(x0 + 40, H - 30, next_line, 15, next_fill, ls=-0.15))
        return ''.join(out)

    bot = [
        ('Add include:mail.relay.dev to your SPF record.', 'MADE UP', 'no page says this', RED, '#2a0f12', 'cross', True),
        ('Webhooks retry 10 times before they stop.', 'OUT OF DATE', 'v1 docs, removed in March', AMBER, '#2c2410', 'warn', True),
        ('Refunds are issued automatically within 5 days.', 'MADE UP', 'refunds need a person', RED, '#2a0f12', 'cross', True),
    ]
    pawl = [
        ('Your domain has no DMARC record, so inboxes can’t trust it.', 'SOURCED', 'domains/dmarc#L12', GREEN, '#0f2a1c', 'check', False),
        ('Webhooks retry 5 times over 24 hours, then stop.', 'SOURCED', 'webhooks#L8', GREEN, '#0f2a1c', 'check', False),
        ('Refunds need a person, so I’ve passed this to Maya.', 'HANDED OFF', 'rule: refunds → a person', VIOLET, '#1d1838', 'arrow', False),
    ]
    body.append(col(0, 'A TYPICAL SUPPORT BOT', '3', 'wrong', RED, bot, 'Then: edits the wrong record, stays in spam, waits, cancels.', '#ffb3b3'))
    body.append(col(mid, 'PAWL', '0', 'guessed', FG, pawl, 'Then: adds DMARC, reaches the inbox, Maya sorts the refund.', '#b6ecca'))
    write('compare.svg', frame(W, H, ''.join(body)))


# ---------------------------------------------------------------- docs in, answers out
def flow():
    W, H = 1280, 500
    row, head = 64, 56
    top = 120

    def card(x, y, w, title, rows):
        out = [f'<rect x="{x}" y="{y}" width="{w}" height="{head + row * len(rows)}" rx="8" fill="{PAGE}" stroke="{HAIR2}"/>']
        out.append(text(x + 20, y + 34, title, 12, MUT2, MONO, ls=1.4))
        out.append(f'<path d="M{x} {y + head + .5}H{x + w}" stroke="{HAIR}"/>')
        for k, r in enumerate(rows):
            yy = y + head + k * row
            if k:
                out.append(f'<path d="M{x} {yy + .5}H{x + w}" stroke="rgba(255,255,255,.05)"/>')
            out.append(r(x, yy))
        return ''.join(out)

    def src(name, url, n):
        def r(x, y):
            bars = round(n / 214 * 8) or 1
            return (
                text(x + 20, y + 28, name, 15, FG, MONO)
                + text(x + 20, y + 48, url, 12, MUT2, MONO)
                + ''.join(f'<rect x="{x + 232 + b * 11}" y="{y + 27}" width="8" height="12" rx="1" fill="{VIOLET if b < bars else "rgba(255,255,255,.1)"}"/>' for b in range(8))
                + text(x + 370, y + 38, str(n), 15, FG2, MONO, anchor='end')
            )
        return r

    def out_row(i, name, live, n):
        def r(x, y):
            o = text(x + 20, y + 38, f'OUT/0{i}', 12, 'rgba(255,255,255,.25)', MONO) + text(x + 96, y + 38, name, 15, FG if live else MUT2, MONO)
            if live:
                o += text(x + 290, y + 38, n, 14, FG2, MONO, anchor='end') + f'<circle cx="{x + 312}" cy="{y + 33}" r="3.5" fill="#4cb782"/>' + text(x + 322, y + 38, 'live', 14, GREEN, MONO)
            else:
                o += f'<circle cx="{x + 312}" cy="{y + 33}" r="3" stroke="rgba(255,255,255,.4)"/>' + text(x + 322, y + 38, 'soon', 14, MUT2, MONO)
            return o
        return r

    L = card(60, top, 390, '[ IN ] SOURCES', [src('docs', 'docs.relay.dev', 214), src('help', 'help.relay.dev', 38), src('runbooks', 'notion.so/relay', 12), src('sdk', 'github.com/relay/sdk', 6)])
    R = card(W - 450, top, 390, '[ OUT ] CHANNELS', [out_row(1, 'widget', True, '128/24h'), out_row(2, 'mcp', True, '12/24h'), out_row(3, 'slack', False, ''), out_row(4, 'email', False, '')])
    cx0, cx1 = 540, W - 540
    ys = [top + head + row * k + row / 2 for k in range(4)]
    chip = [f'<rect x="{cx0}" y="{top + head - 10}" width="{cx1 - cx0}" height="{row * 4 + 20}" rx="8" fill="#0d0d0f" stroke="rgba(255,255,255,.22)"/>']
    chip.append(f'<rect x="{W / 2 - 12}" y="{top + head - 10}" width="24" height="5" rx="2.5" fill="rgba(255,255,255,.12)"/>')
    for k, y in enumerate(ys):
        chip.append(f'<rect x="{cx0 - 5}" y="{y - 2.5}" width="6" height="5" fill="rgba(255,255,255,.4)"/>')
        chip.append(f'<rect x="{cx1 - 1}" y="{y - 2.5}" width="6" height="5" fill="{VIOLET if k < 2 else "rgba(255,255,255,.2)"}"/>')
        chip.append(text(cx0 + 10, y + 3, f'in{k}', 9, 'rgba(255,255,255,.25)', MONO))
        chip.append(text(cx1 - 10, y + 3, f'out{k}', 9, 'rgba(255,255,255,.25)', MONO, anchor='end'))
    mid_y = top + head + row * 2
    chip.append(f'<rect x="{W / 2 - 22}" y="{mid_y - 62}" width="44" height="44" rx="7" fill="{FG}"/>')
    chip.append(f'<g transform="translate({W / 2 - 13} {mid_y - 53}) scale(1.3)"><path d="M2 17 7 11v6ZM8 17l5-7v7ZM14 17l4-8v8Z" fill="{PAGE}"/><path d="M4.5 3.5h7.5l-3 5" stroke="{PAGE}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>')
    for k, s in enumerate(['read', 'cite', 'route']):
        x = W / 2 - 96 + k * 66
        chip.append(f'<rect class="s{k}" x="{x}" y="{mid_y + 2}" width="56" height="24" rx="4"/>')
        chip.append(text(x + 28, mid_y + 19, s, 12, FG2, MONO, anchor='middle'))
    chip.append(text(W / 2, mid_y + 56, '0 guessed · all cited', 11, MUT2, MONO, anchor='middle'))
    wires = []
    for k, y in enumerate(ys):
        wires.append(f'<path d="M450 {y}H{cx0 - 5}" stroke="rgba(255,255,255,.16)"/>')
        wires.append(f'<rect class="pi" style="animation-delay:{k * .35}s" x="450" y="{y - 2}" width="4" height="4" fill="{ORANGE}"/>')
        if k < 2:
            wires.append(f'<path d="M{cx1 + 5} {y}H{W - 450}" stroke="rgba(255,255,255,.16)"/>')
            wires.append(f'<rect class="po" style="animation-delay:{.9 + k * .5}s" x="{cx1 + 5}" y="{y - 2}" width="4" height="4" fill="{VIOLET}"/>')
        else:
            wires.append(f'<path d="M{cx1 + 5} {y}H{W - 450}" stroke="rgba(255,255,255,.12)" stroke-dasharray="3 4"/>')
    span_in = cx0 - 5 - 450 - 4
    span_out = W - 450 - cx1 - 5 - 4
    style = (
        f'.pi{{animation:pi 1.4s linear infinite}}@keyframes pi{{from{{transform:translateX(0);opacity:0}}12%{{opacity:1}}88%{{opacity:1}}to{{transform:translateX({span_in}px);opacity:0}}}}'
        f'.po{{opacity:0;animation:po 1.4s linear infinite}}@keyframes po{{from{{transform:translateX(0);opacity:0}}12%{{opacity:1}}88%{{opacity:1}}to{{transform:translateX({span_out}px);opacity:0}}}}'
        f'.s0,.s1,.s2{{fill:rgba(255,255,255,.05);animation:st 2.1s steps(1) infinite}}.s1{{animation-delay:.7s}}.s2{{animation-delay:1.4s}}'
        f'@keyframes st{{0%{{fill:{ACCENT}}}33.3%{{fill:rgba(255,255,255,.05)}}}}'
        '@media (prefers-reduced-motion:reduce){.pi,.po,.s0,.s1,.s2{animation:none}}'
    )
    head_txt = text(60, 66, 'Your docs in. Cited answers out.', 26, FG, weight=500, ls=-0.6) + text(W - 60, 66, 'widget and MCP at launch · Slack and email next', 12, MUT2, MONO, anchor='end')
    write('flow.svg', frame(W, H, head_txt + ''.join(wires) + L + R + ''.join(chip), '', style))


# ---------------------------------------------------------------- buttons, in the site's block style
def button(name, label, w, tone, icon):
    H = 56
    bg = ACCENT if tone == 'violet' else '#141416'
    ink = ACCENT if tone == 'violet' else PAGE
    tx = w - 12 - 32
    tile = [f'<rect x="{tx}" y="12" width="32" height="32" rx="2" fill="{FG}"/>']
    for dx, dy in [(4, 4), (26, 4), (4, 26), (26, 26)]:
        tile.append(f'<rect x="{tx + dx}" y="{12 + dy}" width="2" height="2" fill="{ink}"/>')
    tile.append(glyph(ICONS[icon], tx + 9.5, 21.5, 1.85, ink))
    stroke = '' if tone == 'violet' else f'<rect x=".5" y=".5" width="{w - 1}" height="{H - 1}" rx="4.5" stroke="rgba(255,255,255,.14)"/>'
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{H}" viewBox="0 0 {w} {H}" fill="none">'
        f'<rect width="{w}" height="{H}" rx="5" fill="{bg}"/>{stroke}'
        + text(22, 34, label, 17, FG, weight=500, ls=-0.2)
        + ''.join(tile)
        + '</svg>'
    )
    write(name, svg)


banner()
answer()
compare()
flow()
button('cta-waitlist.svg', 'Apply to join the waitlist', 300, 'violet', 'arrow')
button('cta-watch.svg', 'Watch for the launch', 256, 'dark', 'eye')
button('cta-site.svg', 'See it on trypawl.com', 270, 'dark', 'doc')
