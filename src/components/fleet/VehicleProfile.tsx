import type { VehicleCategory } from '@/types'
import { cn } from '@/lib/utils'

/**
 * Side profiles of the six fleet categories, all drawn at one scale
 * (1 unit = 20 mm) so they can stand next to each other as a true line-up.
 */

interface Shape {
  width: number
  height: number
  body: string
  glass: string[]
  /** Door shuts, belt lines, luggage bays */
  lines: string
  wheels: { x: number; r: number }[]
  headlight: string
  taillight: string
  handles: [number, number][]
}

const SHAPES: Record<VehicleCategory, Shape> = {
  Sedan: {
    width: 202,
    height: 77,
    body: 'M5 61 L4 45 Q5 37 13 35 L40 31 Q54 16 68 10 Q90 4 112 6 Q127 9 147 29 Q177 32 191 40 Q199 45 200 56 L199 63 Q198 67 192 67 L179 67 A18.5 18.5 0 0 0 142 67 L57 67 A18.5 18.5 0 0 0 20 67 L11 67 Q5 66 5 61 Z',
    glass: [
      'M50 31 Q61 18 71 14 Q81 10.500 93 10 L93 30 Z',
      'M97 10 Q111 9.500 118 13 Q127 18 138 29 L97 30 Z',
    ],
    lines: 'M95 9 L95 62 M58 34 Q56 48 62 58 M142 32 L139 55 M12 44 Q80 37 190 45 M62 62 L138 62',
    wheels: [{ x: 38.5, r: 15 }, { x: 160.5, r: 15 }],
    headlight: 'M184 41 Q194 42 197 49 L184 47 Z',
    taillight: 'M4 43 L14 41 L13 48 L4 50 Z',
    handles: [[82, 38], [126, 38]],
  },
  SUV: {
    width: 238,
    height: 91,
    body: 'M5 70 L4 45 Q6 25 16 14 Q22 7 40 6 L112 5 Q136 6 150 14 L177 33 Q208 36 223 44 Q234 50 235 62 L234 72 Q233 77 226 77 L204 77 A20.500 20.500 0 0 0 163 77 L67 77 A20.500 20.500 0 0 0 26 77 L12 77 Q5 77 5 70 Z',
    glass: [
      'M15 34 Q18 20 27 14 L52 13 L52 35 L15 36 Z',
      'M57 13 L103 12 L103 35 L57 35 Z',
      'M108 12 L118 12 Q136 13 146 20 L164 33 L108 35 Z',
    ],
    lines: 'M54.500 12 L54.500 56 M105.500 11 L105.500 71 M168 36 L164 58 M8 45 Q100 39 222 50 M70 71 L160 71 M40 6 L36 3 L118 2 L124 5',
    wheels: [{ x: 46.5, r: 17 }, { x: 183.5, r: 17 }],
    headlight: 'M210 44 Q226 46 231 55 L212 52 Z',
    taillight: 'M5 40 L15 37 L14 53 L5 55 Z',
    handles: [[88, 43], [148, 43]],
  },
  'Luxury SUV': {
    width: 242,
    height: 95,
    body: 'M6 68 L5 42 Q6 34 11 30 L24 13 Q28 8 40 7 L120 6 Q133 7 143 14 L166 33 Q206 34 224 40 Q236 45 238 58 L237 71 Q236 76 230 76 L210 76 A23 23 0 0 0 164 76 L69 76 A23 23 0 0 0 23 76 L13 76 Q6 75 6 68 Z',
    glass: [
      'M19 32 L30 16 Q33 14 40 14 L58 13 L54 34 L19 35 Z',
      'M63 13 L106 12 L106 34 L59 34 Z',
      'M111 12 L119 12 Q131 13 139 20 L154 32 L111 34 Z',
    ],
    lines: 'M59 34 L58 54 M108.500 11 L108.500 70 M160 35 L158 54 M8 45 Q100 40 228 47 M72 70 L162 70 M36 7 L34 3.500 L120 2.500 L128 6',
    wheels: [{ x: 46, r: 19 }, { x: 187, r: 19 }],
    headlight: 'M208 40 L228 43 L234 50 L210 47 Z',
    taillight: 'M6 40 L22 38 L20 46 L6 48 Z',
    handles: [[92, 42], [144, 42]],
  },
  'Tempo Traveller': {
    width: 302,
    height: 131,
    body: 'M5 110 L5 24 Q6 8 20 6 L212 5 Q232 6 243 18 L268 60 Q288 63 295 75 L298 104 Q298 116 288 116 L251 116 A21 21 0 0 0 209 116 L84 116 A21 21 0 0 0 42 116 L12 116 Q5 116 5 110 Z',
    glass: [
      'M14 28 L58 28 L58 62 L14 62 Z',
      'M63 28 L107 28 L107 62 L63 62 Z',
      'M112 28 L152 28 L152 62 L112 62 Z',
      'M160 28 L196 28 L196 62 L160 62 Z',
      'M204 28 L236 28 L254 62 L204 62 Z',
    ],
    lines: 'M156 18 L156 108 M200 18 L200 108 M8 72 L262 72 M8 20 L240 20 M90 108 L206 108 M258 64 L254 98',
    wheels: [{ x: 63, r: 17 }, { x: 230, r: 17 }],
    headlight: 'M280 74 L294 78 L296 90 L282 86 Z',
    taillight: 'M5 76 L11 76 L11 96 L5 96 Z',
    handles: [[164, 78], [208, 78]],
  },
  Minibus: {
    width: 362,
    height: 142,
    body: 'M5 118 L5 22 Q6 8 20 6 L318 6 Q338 7 344 22 L356 78 L357 116 Q356 125 346 125 L306 125 A24 24 0 0 0 258 125 L112 125 A24 24 0 0 0 64 125 L12 125 Q5 125 5 118 Z',
    glass: [
      'M14 28 L66 28 L66 68 L14 68 Z',
      'M71 28 L123 28 L123 68 L71 68 Z',
      'M128 28 L180 28 L180 68 L128 68 Z',
      'M185 28 L237 28 L237 68 L185 68 Z',
      'M248 28 L286 28 L286 106 L248 106 Z',
      'M297 28 L334 28 L343 72 L297 72 Z',
    ],
    lines: 'M267 26 L267 108 M242 20 L242 116 M291 20 L291 100 M8 80 L242 80 M8 19 L336 19 M118 116 L242 116 M297 80 L352 80',
    wheels: [{ x: 88, r: 20 }, { x: 282, r: 20 }],
    headlight: 'M344 88 L355 90 L355 104 L346 102 Z',
    taillight: 'M5 84 L11 84 L11 106 L5 106 Z',
    handles: [],
  },
  Bus: {
    width: 602,
    height: 173,
    body: 'M5 144 L5 22 Q6 8 20 6 L564 6 Q584 7 590 26 L597 96 L597 144 Q596 154 586 154 L502 154 A29 29 0 0 0 444 154 L186 154 A29 29 0 0 0 128 154 L14 154 Q5 154 5 144 Z',
    glass: [
      'M14 30 L88 30 L88 80 L14 80 Z',
      'M93 30 L167 30 L167 80 L93 80 Z',
      'M172 30 L246 30 L246 80 L172 80 Z',
      'M251 30 L325 30 L325 80 L251 80 Z',
      'M330 30 L404 30 L404 80 L330 80 Z',
      'M409 30 L496 30 L496 80 L409 80 Z',
      'M512 30 L550 30 L550 140 L512 140 Z',
      'M560 30 L581 30 L588 92 L560 92 Z',
    ],
    lines: 'M8 20 L578 20 M8 92 L504 92 M504 20 L504 120 M531 28 L531 142 M555 20 L555 150 M196 104 L434 104 L434 142 L196 142 Z M275 104 L275 142 M354 104 L354 142 M20 104 L112 104 L112 142 L20 142 Z',
    wheels: [{ x: 157, r: 25 }, { x: 473, r: 25 }],
    headlight: 'M580 116 L596 118 L596 134 L582 132 Z',
    taillight: 'M5 98 L12 98 L12 128 L5 128 Z',
    handles: [],
  },
}

export const VEHICLE_SCALE = Object.fromEntries(
  Object.entries(SHAPES).map(([k, v]) => [k, { width: v.width, height: v.height }]),
) as Record<VehicleCategory, { width: number; height: number }>

type Variant = 'lit' | 'parked' | 'paper'

const PAINT: Record<Variant, Record<'body' | 'glass' | 'lines' | 'trim' | 'head' | 'tail' | 'tyre' | 'rim', string>> = {
  /** Selected or showcase vehicle at night: white paint, lamps on */
  lit: {
    body: 'fill-paper stroke-paper',
    glass: 'fill-[#1d3b75]',
    lines: 'stroke-[#c3cad8]',
    trim: 'fill-signal',
    head: 'fill-[#ffe07a]',
    tail: 'fill-[#e23a4e]',
    tyre: 'fill-[#0a0f1c] stroke-[#3b4664]',
    rim: 'fill-[#aab3c6]',
  },
  /** Resting state on night surfaces */
  parked: {
    body: 'fill-panel-2 stroke-[#4a6199]',
    glass: 'fill-night-2',
    lines: 'stroke-[#3b5088]',
    trim: 'fill-[#4a6199]',
    head: 'fill-[#5d74ab]',
    tail: 'fill-[#5d74ab]',
    tyre: 'fill-night-deep stroke-[#4a6199]',
    rim: 'fill-[#4a6199]',
  },
  /** Line drawing on the request slip */
  paper: {
    body: 'fill-white stroke-ink-muted',
    glass: 'fill-rule',
    lines: 'stroke-rule',
    trim: 'fill-ink-muted',
    head: 'fill-plate',
    tail: 'fill-stamp',
    tyre: 'fill-ink stroke-ink',
    rim: 'fill-rule',
  },
}

interface VehicleProfileProps {
  category: VehicleCategory
  variant?: Variant
  className?: string
}

export function VehicleProfile({ category, variant = 'lit', className }: VehicleProfileProps) {
  const s = SHAPES[category]
  const paint = PAINT[variant]
  const ground = s.height - 1

  return (
    <svg
      viewBox={`0 0 ${s.width} ${s.height}`}
      className={className}
      role="img"
      aria-label={`${category} side profile`}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={s.body} className={cn('transition-colors duration-300', paint.body)} strokeWidth={2} />
      {s.glass.map((d) => (
        <path key={d} d={d} className={cn('transition-colors duration-300', paint.glass)} />
      ))}
      <path d={s.lines} fill="none" className={cn('transition-colors duration-300', paint.lines)} strokeWidth={1.2} />
      {s.handles.map(([x, y]) => (
        <rect key={x} x={x} y={y} width={9} height={2.4} rx={1.2} className={paint.trim} />
      ))}
      <path d={s.headlight} className={cn('transition-colors duration-300', paint.head)} />
      <path d={s.taillight} className={cn('transition-colors duration-300', paint.tail)} />
      {s.wheels.map((w) => (
        <g key={w.x}>
          <circle cx={w.x} cy={ground - w.r} r={w.r - 1} className={paint.tyre} strokeWidth={2} />
          <circle cx={w.x} cy={ground - w.r} r={w.r * 0.5} className={paint.rim} />
        </g>
      ))}
    </svg>
  )
}
