import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bit, Cup } from '../art.jsx'
import { Count, ease } from '../ui.jsx'

const F = [
  { w: 'MANGO', n: 'Mango Sunrise', s: 'Golden hour in a cup', bg: ['#ffe27a', '#f4b915'], ink: '#4a2a00', l: '#ffb319', d: '#e07b00', bit: 'mango', p: 480 },
  { w: 'GULAB', n: 'Rose Falooda', s: 'Old Anarkali, served cold', bg: ['#ffd9e2', '#f59cb5'], ink: '#6b0f2b', l: '#ef6f93', d: '#b21e4b', bit: 'petal', p: 520 },
  { w: 'PISTA', n: 'Pista Kulfi Shake', s: 'Thick, nutty, unhurried', bg: ['#a9d64b', '#3f6d12'], ink: '#f7ffe8', l: '#b5d96a', d: '#5d8a22', bit: 'pista', p: 590 },
  { w: 'CHAI', n: 'Karak Iced Chai', s: 'Your evening cup, chilled', bg: ['#8a4a24', '#2a130a'], ink: '#ffeeda', l: '#c58248', d: '#6b3513', bit: 'cinnamon', p: 390 },
  { w: 'BERRY', n: 'Strawberry Lassi', s: 'Fresh yoghurt, ripe fruit', bg: ['#e8485c', '#7c0f24'], ink: '#fff0ee', l: '#ff8a9a', d: '#c3213d', bit: 'strawberry', p: 450 },
  { w: 'NIGHT', n: 'Midnight Cold Coffee', s: 'For the 1 AM crowd', bg: ['#4536a8', '#100a33'], ink: '#efeaff', l: '#a9825f', d: '#3b2113', bit: 'bean', p: 540 },
]
const SPOTS = [[12, 18, 64], [30, 72, 46], [66, 14, 52], [78, 66, 70], [8, 62, 40], [58, 80, 38], [44, 8, 34]]
const SIZES = [['Regular', 0], ['Large', 120], ['Jumbo', 220]]
const EXTRA = [['Ice cream scoop', 130], ['Basil seeds', 60], ['Crushed nuts', 90]]

export default function Flavours({ add }) {
  const [[i, dir], set] = useState([0, 1])
  const [size, setSize] = useState(0)
  const [ex, setEx] = useState([])
  const [auto, setAuto] = useState(true)
  const go = (n, d) => set([(n + F.length) % F.length, d])
  useEffect(() => { if (!auto) return; const t = setTimeout(() => go(i + 1, 1), 3600); return () => clearTimeout(t) }, [i, auto])
  const f = F[i]
  const price = f.p + SIZES[size][1] + ex.reduce((s, n) => s + EXTRA[n][1], 0)
  return (
    <section id="coolers" className="flav" style={{ color: f.ink }} onPointerDown={() => setAuto(false)}>
      <AnimatePresence initial={false}>
        <motion.div key={i} className="flav-bg" style={{ background: `radial-gradient(circle at 50% 45%, ${f.bg[0]}, ${f.bg[1]})` }} initial={{ clipPath: 'circle(0% at 50% 55%)' }} animate={{ clipPath: 'circle(150% at 50% 55%)' }} exit={{ opacity: 0.99 }} transition={{ duration: 1, ease }} />
      </AnimatePresence>
      <AnimatePresence mode="popLayout" custom={dir} initial={false}>
        <motion.div key={f.w} className="bigword" custom={dir} initial={{ x: dir * 600, opacity: 0 }} animate={{ x: 0, opacity: 0.22 }} exit={{ x: dir * -600, opacity: 0 }} transition={{ duration: 0.8, ease }}>{f.w}</motion.div>
      </AnimatePresence>
      <div className="flav-info">
        <AnimatePresence mode="wait">
          <motion.div key={f.n} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }}>
            <h2><em>{f.n}</em></h2><p>{f.s}</p>
          </motion.div>
        </AnimatePresence>
        <div className="price"><Count value={price} /></div>
      </div>
      <motion.div className="cup-wrap" drag="x" dragSnapToOrigin onDragEnd={(_, o) => { if (Math.abs(o.offset.x) > 60) go(i + (o.offset.x < 0 ? 1 : -1), o.offset.x < 0 ? 1 : -1) }}>
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div key={i} custom={dir} variants={{ in: d => ({ x: d * 420, rotate: d * 35, opacity: 0, scale: 0.6 }), on: { x: 0, rotate: 0, opacity: 1, scale: 1 }, out: d => ({ x: d * -420, rotate: d * -35, opacity: 0, scale: 0.6 }) }} initial="in" animate="on" exit="out" transition={{ duration: 0.85, ease }}>
            <div className="bobbing"><Cup liquid={f.l} deep={f.d} uid={f.w} loaded /></div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {SPOTS.map(([x, y, s], n) => (
          <motion.div key={f.w + n} className="orbit" style={{ left: x + '%', top: y + '%', filter: n % 3 === 1 ? 'blur(2px)' : 'none' }} initial={{ x: (50 - x) * 6, y: (50 - y) * 5, scale: 0, rotate: 0 }} animate={{ x: 0, y: 0, scale: 1, rotate: n * 55 }} exit={{ scale: 0, opacity: 0 }} transition={{ duration: 0.9, ease, delay: n * 0.03 }}>
            <div className="bob" style={{ position: 'static', animationDelay: -n + 's' }}><Bit k={n === 5 ? 'ice' : f.bit} size={s} /></div>
          </motion.div>
        ))}
      </AnimatePresence>
      <div className="panel">
        <label>Make it yours</label>
        <div className="seg">{SIZES.map(([n], k) => <button key={n} className={size === k ? 'on' : ''} onClick={() => setSize(k)}>{n}</button>)}</div>
        {EXTRA.map(([n, p], k) => <button key={n} className={'extra' + (ex.includes(k) ? ' on' : '')} onClick={() => setEx(a => a.includes(k) ? a.filter(v => v !== k) : [...a, k])}><span>{n}</span><span>+ {p}</span></button>)}
        <button className="btn red-btn wide" onClick={() => add(`${f.n} (${SIZES[size][0]})`, price)}>Order this</button>
      </div>
      <div className="swatches">
        <button onClick={() => go(i - 1, -1)} aria-label="Previous">‹</button>
        {F.map((x, n) => <button key={x.w} aria-label={x.n} className={n === i ? 'on' : ''} style={{ background: x.l }} onClick={() => go(n, n > i ? 1 : -1)} />)}
        <button onClick={() => go(i + 1, 1)} aria-label="Next">›</button>
      </div>
    </section>
  )
}
