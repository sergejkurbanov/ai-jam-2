import type { CSSProperties } from 'react'
import { motion } from 'motion/react'
import { EASE } from '../components/ui'

// Opening and closing slide from the React Girls Canva template, redrawn 1:1 on the 1920×1080 stage.
const C = { cyan: '#05cddd', coral: '#fe7160', lilac: '#b8b4fa', yellow: '#ffda3c', ink: '#2d3134' }

type Round = 'all' | 'top' | 'bottom' | 'left' | 'right' | 'none'
/** x, y, width, height, colour ('atom' = React Girls symbol), rounded side */
type Shape = [x: number, y: number, w: number, h: number, fill: keyof typeof C | 'atom', round?: Round]

const radius = (w: number, h: number, round: Round = 'none') => {
  const r = Math.min(w, h) / 2
  const side = { top: w / 2, bottom: w / 2, left: h / 2, right: h / 2 }
  switch (round) {
    case 'all': return r
    case 'top': return `${side.top}px ${side.top}px 0 0`
    case 'bottom': return `0 0 ${side.bottom}px ${side.bottom}px`
    case 'left': return `${side.left}px 0 0 ${side.left}px`
    case 'right': return `0 ${side.right}px ${side.right}px 0`
    default: return 0
  }
}

function Shapes({ shapes }: { shapes: Shape[] }) {
  return shapes.map(([x, y, w, h, fill, round], i) => {
    const look: CSSProperties =
      fill === 'atom'
        ? { background: 'url(./brand/reactgirls-teal.png) left top / auto 100% no-repeat' }
        : { background: C[fill], borderRadius: radius(w, h, round) }
    return (
      <motion.div
        key={i}
        style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...look }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.04 }}
      />
    )
  })
}

const at = (left: number, top: number, width?: number): CSSProperties => ({ position: 'absolute', left, top, width })
const text = (size: number, weight: 400 | 700, color: string): CSSProperties => ({
  font: `${weight} ${size}px/1.4 Poppins, sans-serif`, color, whiteSpace: 'nowrap', margin: 0,
})

/* ------------------------------------------------------------------ */
const OPENING: Shape[] = [
  [1323, 108, 152, 152, 'cyan', 'all'], [1492, 111, 152, 150, 'lilac', 'bottom'], [1660, 108, 152, 152, 'coral', 'all'],
  [1323, 287, 149, 152, 'coral', 'right'], [1492, 287, 152, 330, 'yellow', 'all'], [1660, 287, 152, 152, 'atom'],
  [1323, 468, 149, 149, 'lilac'], [1660, 468, 152, 149, 'lilac', 'top'],
  [1318, 646, 152, 152, 'atom'], [1494, 646, 149, 149, 'coral'], [1659, 643, 152, 152, 'cyan', 'all'],
  [1313, 827, 330, 152, 'lilac', 'all'], [1659, 822, 149, 152, 'yellow', 'right'],
]

export function OpeningSlide() {
  return (
    <div className="slide">
      <img src="./brand/reactgirls-dark.png" alt="React Girls" style={at(108, 111, 287)} />
      <h1 style={{ ...at(108, 442), ...text(143, 700, C.ink) }}>AI Jam #2</h1>
      <p style={{ ...at(108, 871), ...text(45.5, 400, C.cyan) }}>3.12.2026</p>
      <p style={{ ...at(556, 871), ...text(45.5, 400, C.ink) }}>Partner akce:</p>
      <img src="./brand/sky.png" alt="Sky" style={at(887, 858, 146)} />
      <Shapes shapes={OPENING} />
    </div>
  )
}

/* ------------------------------------------------------------------ */
const CLOSING: Shape[] = [
  [255, 136, 247, 247, 'coral', 'all'], [545, 136, 247, 247, 'atom'], [837, 137, 242, 246, 'lilac', 'left'],
  [1122, 136, 247, 247, 'cyan', 'all'], [1412, 142, 246, 242, 'yellow', 'top'],
  [260, 409, 242, 246, 'yellow', 'right'], [545, 408, 535, 246, 'cyan', 'all'], [1127, 409, 242, 242, 'coral'],
  [1419, 409, 246, 535, 'lilac', 'all'],
  [255, 682, 247, 247, 'cyan', 'all'], [545, 686, 246, 242, 'coral', 'top'], [837, 686, 242, 242, 'lilac'],
  [1127, 689, 247, 247, 'atom'],
]

export function ClosingSlide() {
  return (
    <div className="slide">
      <Shapes shapes={CLOSING} />
      <motion.img
        src="./brand/reactgirls-white.png"
        alt="React Girls"
        style={at(622, 491, 380)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      />
    </div>
  )
}
