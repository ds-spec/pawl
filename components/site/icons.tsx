/* Pawl's icons: 7 × 7 pixel glyphs, drawn like the dithered artwork. `Px` draws one in the current colour; `Tile`
   puts it on a small square that turns violet when its `group` cell is hovered. */

const ART = {
  doc: ['#####..', '#...##.', '#....##', '#.###.#', '#.....#', '#.###.#', '#######'],
  clock: ['..###..', '.#...#.', '#..#..#', '#..##.#', '#.....#', '.#...#.', '..###..'],
  fork: ['#.....#', '.#...#.', '..#.#..', '...#...', '...#...', '...#...', '...#...'],
  lock: ['..###..', '.#...#.', '.#.....', '#######', '###.###', '###.###', '#######'],
  server: ['#######', '#.#...#', '#######', '.......', '#######', '#.#...#', '#######'],
  branch: ['#......', '#......', '#####..', '#...#..', '#...###', '#......', '#......'],
  bars: ['.......', '######.', '.......', '####...', '.......', '##.....', '.......'],
  chip: ['.#.#.#.', '#######', '#.....#', '#.###.#', '#.....#', '#######', '.#.#.#.'],
  plug: ['.#...#.', '.#...#.', '#######', '#######', '.#####.', '...#...', '...#...'],
  bot: ['...#...', '.#####.', '#.....#', '#.#.#.#', '#.....#', '.#####.', '.#...#.'],
  check: ['.......', '......#', '.....#.', '#...#..', '.#.#...', '..#....', '.......'],
  person: ['..###..', '..###..', '..###..', '.......', '.#####.', '#######', '#######'],
  bolt: ['....##.', '...##..', '..##...', '.#####.', '...##..', '..##...', '.##....'],
  globe: ['.#####.', '#.#.#.#', '#######', '#.#.#.#', '#######', '#.#.#.#', '.#####.'],
  sync: ['..####.', '.#....#', '#....##', '#......', '#.....#', '.#...#.', '..###..'],
  export: ['...#...', '..###..', '.#.#.#.', '...#...', '#.....#', '#.....#', '#######'],
  eye: ['.......', '..###..', '.#...#.', '#..#..#', '.#...#.', '..###..', '.......'],
  cross: ['.......', '.#...#.', '..#.#..', '...#...', '..#.#..', '.#...#.', '.......'],
  warn: ['...#...', '..#.#..', '..#.#..', '.#.#.#.', '.#...#.', '#..#..#', '#######'],
  arrow: ['.......', '...#...', '....#..', '#######', '....#..', '...#...', '.......'],
  hash: ['.#...#.', '#######', '.#...#.', '.#...#.', '#######', '.#...#.', '.......'],
  mail: ['.......', '#######', '##...##', '#.#.#.#', '#..#..#', '#######', '.......'],
  prompt: ['.......', '#......', '.#.....', '..#....', '.#.....', '#..###.', '.......'],
  flask: ['..###..', '...#...', '...#...', '..#.#..', '.#...#.', '#.###.#', '#######'],
} as const
export type IconKey = keyof typeof ART

/* the path of an icon in a 7 × 7 box, for drawing inside another SVG */
export const pxd = (k: IconKey) => ART[k].flatMap((row, y) => [...row].map((c, x) => (c === '#' ? `M${x} ${y}h1v1h-1z` : ''))).join('')

export function Px({ k, className = 'size-3.5' }: { k: IconKey; className?: string }) {
  const d = ART[k].flatMap((row, y) => [...row].map((c, x) => (c === '#' ? `M${x} ${y}h1v1h-1z` : ''))).join('')
  return (
    <svg aria-hidden viewBox="0 0 7 7" className={`shrink-0 ${className}`}>
      <path d={d} fill="currentColor" />
    </svg>
  )
}

export function Tile({ k, size = 'md', tone = 'violet' }: { k: IconKey; size?: 'sm' | 'md' | 'lg'; tone?: 'violet' | 'grey' | 'orange' }) {
  const box = size === 'lg' ? 'size-11 rounded-[8px]' : size === 'sm' ? 'size-6 rounded-[4px]' : 'size-8 rounded-[6px]'
  const icon = size === 'lg' ? 'size-5' : size === 'sm' ? 'size-3' : 'size-3.5'
  const ink = tone === 'grey' ? 'text-mut' : tone === 'orange' ? 'text-[#ff9f43]' : 'text-violet-2'
  return (
    <span className={`grid shrink-0 place-items-center bg-white/[0.04] shadow-[inset_0_0_0_1px_rgb(255_255_255/.08)] transition-colors duration-300 group-hover:bg-accent group-hover:text-white ${box} ${ink}`}>
      <Px k={k} className={icon} />
    </span>
  )
}

/* arrows drawn as pixels on a 5 × 5 grid, so they match the rest of the icon set: right, up, and out (north-east) */
const ARROWS = {
  r: ['..#..', '...#.', '#####', '...#.', '..#..'],
  up: ['..#..', '.###.', '#.#.#', '..#..', '..#..'],
  ne: ['.####', '...##', '..#.#', '.#..#', '#....'],
}
export function PxArrow({ dir = 'r', size = 10, className = '' }: { dir?: keyof typeof ARROWS; size?: number; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 5 5" width={size} height={size} shapeRendering="crispEdges" className={`shrink-0 ${className}`}>
      {ARROWS[dir].flatMap((row, y) => [...row].map((c, x) => (c === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" /> : null)))}
    </svg>
  )
}

/* a pixel arrow that slides out to the right when anything around it is hovered, while a second one slides in */
export function SlideArrow({ size = 10 }: { size?: number }) {
  const t = 'absolute transition-transform duration-200 ease-out motion-reduce:transition-none'
  return (
    <>
      <PxArrow size={size} className={`${t} group-hover/arrow:translate-x-[18px]`} />
      <PxArrow size={size} className={`${t} -translate-x-[18px] group-hover/arrow:translate-x-0`} />
    </>
  )
}
