// ─── The twelve bars ──────────────────────────────────────────────────────────
// The YBA mark is twelve bars: one thickness, three lengths, all at 45°, each with
// two opposite corners rounded. Every figure below re-arranges those same twelve
// bars on a 1200 × 1200 stage. `mark` is measured from public/yba-mark.svg.
// Server-importable: no React, no DOM.

export type Bar = { x: number; y: number; len: number; th: number; rot: number }
export const STAGE = 1200

const b = (x: number, y: number, len: number, th: number, rot = 0): Bar => ({ x, y, len, th, rot })

const mark: Bar[] = [
  b(229, 690, 370, 98, 45), b(275, 551, 238, 98, 45), b(331, 422, 134, 98, 45),
  b(494, 220, 370, 98, -45), b(633, 265, 238, 98, -45), b(762, 321, 134, 98, -45),
  b(971, 510, 370, 98, 45), b(925, 649, 238, 98, 45), b(869, 778, 134, 98, 45),
  b(693, 972, 370, 98, -45), b(554, 927, 238, 98, -45), b(425, 871, 134, 98, -45),
]

/** The mark with each bar slid outward along its own axis, before it locks. */
const loose: Bar[] = mark.map((bar, i) => {
  const away = [150, -120, 210][i % 3]
  const a = (bar.rot * Math.PI) / 180
  return { ...bar, x: bar.x + Math.cos(a) * away, y: bar.y + Math.sin(a) * away }
})

/** One square block made of four bars laid pinwheel-fashion. */
const block = (cx: number, cy: number, size: number, th: number): Bar[] => {
  const d = (size - th) / 2
  const len = size - th - 12
  const o = th / 2
  return [b(cx - o, cy - d, len, th), b(cx + d, cy - o, len, th, 90), b(cx + o, cy + d, len, th), b(cx - d, cy + o, len, th, 90)]
}

/** Three linked blocks. */
const chain = [...block(212, 212, 384, 84), ...block(600, 600, 384, 84), ...block(988, 988, 384, 84)]

/** The same chain after someone tampers with the middle block. */
const broken: Bar[] = chain.map((bar, i) => {
  if (i < 4) return { ...bar, x: bar.x - 20, y: bar.y - 20 }
  if (i > 7) return { ...bar, x: bar.x + 20, y: bar.y + 20, rot: bar.rot + [6, -9, 4, -5][i - 8] }
  const [dx, dy, dr] = [[90, -120, 24], [120, 60, -32], [-70, 130, 17], [-130, -40, 41]][i - 4]
  return { ...bar, x: bar.x + dx, y: bar.y + dy, rot: bar.rot + dr }
})

/** Blockchain in use: a chart for finance, an ID for identity, a truck for supply chains. */
const uses: Bar[] = [
  ...[290, 190, 430].map((len, i) => b(120 + i * 142, 490 - len / 2, len, 120, 90)),
  b(700, 155, 190, 190), b(700, 381, 280, 218), b(1005, 310, 270, 76), b(960, 414, 180, 76),
  b(380, 780, 640, 380), b(822, 830, 200, 280), b(1041, 890, 198, 160), b(250, 1084, 196, 196), b(960, 1084, 196, 196),
]

/** A wall going up, with the last brick on its way down. */
const wall: Bar[] = [
  b(200, 1040, 340, 150), b(560, 1040, 340, 150), b(920, 1040, 340, 150),
  b(290, 872, 340, 150), b(650, 872, 340, 150), b(1010, 872, 340, 150),
  b(200, 704, 340, 150), b(560, 704, 340, 150), b(920, 704, 340, 150),
  b(290, 536, 340, 150), b(650, 536, 340, 150), b(905, 240, 340, 150, -21),
]

/** A play button drawn in lines. */
const play: Bar[] = Array.from({ length: 12 }, (_, i) => {
  const len = 170 + (5.5 - Math.abs(i - 5.5)) * 156
  return b(150 + len / 2, 116 + i * 88, len, 62)
})

/** Four people, three bars each: head, shoulders, body. */
const people: Bar[] = [[165, 420], [455, 270], [745, 345], [1035, 480]].flatMap(([x, y]) => [
  b(x, y - 40, 132, 132), b(x, y + 122, 256, 144), b(x, (y + 214 + 1140) / 2, 1140 - (y + 214), 190, 90),
])

/** </> */
const code: Bar[] = (() => {
  const chevron = [b(118, 542, 120, 92, -45), b(255, 405, 226, 92, -45), b(118, 698, 120, 92, 45), b(255, 835, 226, 92, 45)]
  const slash = [[-278, 230], [-76, 130], [76, 130], [278, 230]].map(([at, len]) => b(600 - at * 0.342, 620 + at * 0.94, len, 92, -70))
  return [...chevron, ...slash, ...chevron.map(bar => ({ ...bar, x: 1200 - bar.x, rot: -bar.rot }))]
})()

/** An institution: roof, lintel, columns, steps. */
const temple: Bar[] = [
  b(338, 262, 610, 96, -24), b(862, 262, 610, 96, 24), b(600, 330, 150, 96),
  b(600, 446, 1010, 82),
  b(190, 706, 390, 96, 90), b(354, 706, 390, 96, 90), b(518, 706, 390, 96, 90), b(682, 706, 390, 96, 90), b(846, 706, 390, 96, 90), b(1010, 706, 390, 96, 90),
  b(600, 960, 1010, 82), b(600, 1062, 1150, 82),
]

/** A page of writing: a two-line headline, then text. */
const lines: Bar[] = [
  b(530, 170, 960, 128), b(370, 322, 640, 128),
  ...[520, 636, 752, 868, 984].map((y, i) => { const l = [500, 460, 500, 420, 280][i]; return b(50 + l / 2, y, l, 58) }),
  ...[520, 636, 752, 868, 984].map((y, i) => { const l = [500, 500, 440, 500, 500][i]; return b(650 + l / 2, y, l, 58) }),
]

/** A front page: masthead, picture, columns. */
const paper: Bar[] = [
  b(600, 170, 1100, 150),
  b(310, 540, 520, 480),
  ...[330, 435, 540, 645, 750].map((y, i) => { const l = [520, 520, 440, 520, 380][i]; return b(630 + l / 2, y, l, 58) }),
  ...[870, 960].flatMap(y => [b(310, y, 520, 48), b(y === 870 ? 890 : 850, y, y === 870 ? 520 : 440, 48)]),
  b(230, 1050, 360, 48),
]

/** A letter in motion. */
const envelope: Bar[] = [
  b(700, 300, 860, 84), b(1088, 621, 534, 84, 90), b(700, 942, 860, 84), b(312, 621, 534, 84, 90),
  b(530, 480, 440, 84, 41), b(870, 480, 440, 84, -41),
  b(462, 800, 220, 70, -41), b(938, 800, 220, 70, 41),
  b(120, 420, 190, 58), b(70, 560, 110, 58), b(120, 700, 190, 58), b(80, 840, 130, 58),
]

export const FIGURES = { mark, loose, chain, broken, uses, wall, play, people, code, temple, lines, paper, envelope } satisfies Record<string, Bar[]>
export type FigureName = keyof typeof FIGURES

const n = (v: number) => Math.round(v * 100) / 100

/** Top-right and bottom-left corners rounded, exactly like the bars in the mark. */
export function barPath(len: number, th: number): string {
  const l = len / 2, t = th / 2
  const r = Math.min(33, th * 0.34, len * 0.34)
  return `M${n(-l)} ${n(-t)}H${n(l - r)}A${n(r)} ${n(r)} 0 0 1 ${n(l)} ${n(-t + r)}V${n(t)}H${n(-l + r)}A${n(r)} ${n(r)} 0 0 1 ${n(-l)} ${n(t - r)}Z`
}
export const barTransform = (x: number, y: number, rot: number) => `translate(${n(x)} ${n(y)}) rotate(${n(rot)})`
