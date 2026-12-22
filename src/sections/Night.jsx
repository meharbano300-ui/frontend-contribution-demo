import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { Bit, Cup, Logo, Steam } from '../art.jsx'
import photos from '../photos.js'
import { Floaties } from '../decor.jsx'
import { Reveal, Words, ease } from '../ui.jsx'

const DRINKS = [
  { k: 'pinkchai', n: 'Kashmiri Pink Chai', d: 'Slow-whisked, pista on top', p: 340, l: '#f2a0b5', deep: '#c25a7c', tag: 'Garam garam!', chips: ['Pista', 'Elaichi', 'Malai'], bits: ['pista', 'cardamom', 'petal'], hot: true },
  { k: 'kalakhatta', n: 'Jamun Kala Khatta', d: 'Black plum, chaat masala, crushed ice', p: 420, l: '#7b3a8c', deep: '#2d0f40', tag: 'Chatpata!', chips: ['Jamun', 'Kala namak', 'Barf'], bits: ['ice', 'lemon', 'ice'] },
  { k: 'margarita', n: 'Mint Margarita', d: 'Zero alcohol, a lot of mint', p: 390, l: '#a6d65c', deep: '#3f7a1c', tag: 'Full thanda!', chips: ['Podina', 'Lemon', 'Soda'], bits: ['mint', 'lemon', 'mint'] },
]

function DrinkCard({ x, i, add }) {
  const [bad, setBad] = useState(false)
  const rx = useMotionValue(0), ry = useMotionValue(0)
  const sx = useSpring(rx, { stiffness: 150, damping: 18 }), sy = useSpring(ry, { stiffness: 150, damping: 18 })
  const tilt = e => { const r = e.currentTarget.getBoundingClientRect(); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 9); ry.set(((e.clientX - r.left) / r.width - 0.5) * 11) }
  const src = photos[x.k]
  return (
    <motion.article className="drink" style={{ rotateX: sx, rotateY: sy, '--c': x.l, '--d': x.deep }} onMouseMove={tilt} onMouseLeave={() => { rx.set(0); ry.set(0) }}>
      <span className="sticker">{x.tag}</span>
      <div className="drink-shot">
        {src && !bad ? <>
          {/* peeche dhundli copy, aage poori photo: kuch bhi kat-ta nahi */}
          <img className="shot-bg" src={src} alt="" aria-hidden="true" />
          <img className="shot" src={src} alt={x.n} onError={() => setBad(true)} />
        </> : <Cup liquid={x.l} deep={x.deep} uid={'bar' + i} />}
        {x.hot && <Steam />}
      </div>
      {x.bits.map((b, n) => <div key={n} className={'bob around a' + n} style={{ animationDelay: -(n + i) + 's' }}><Bit k={b} size={44 - n * 6} /></div>)}
      <h4>{x.n}</h4>
      <p>{x.d}</p>
      <ul className="chips">{x.chips.map(c => <li key={c}>{c}</li>)}</ul>
      <div className="drink-foot"><b>Rs {x.p}</b><motion.button whileTap={{ scale: 0.9 }} onClick={() => add(x.n, x.p)} aria-label={'Add ' + x.n}>Add +</motion.button></div>
    </motion.article>
  )
}

export function Bar({ add }) {
  return (
    <section id="bar" className="bar">
      {[8, 24, 70, 86].map((x, i) => <div key={x} className="lantern" style={{ left: x + '%', animationDelay: -i * 0.8 + 's', '--h': 60 + (i % 2) * 70 + 'px' }}><i /><b /></div>)}
      <Floaties items={[['mint', 4, 34, 46], ['anise', 93, 30, 52], ['cinnamon', 90, 90, 66], ['cardamom', 3, 88, 40], ['lemon', 57, 16, 40]]} />
      <div className="pad">
        <h2><Words text="The counter turns" /><br /><Words className="red script" text="into a chai bar." /></h2>
        <Reveal><p className="lead">After 10 PM the lamps go low, the kettles stay on and the tall glasses come out.</p></Reveal>
        <div className="drinks">
          {DRINKS.map((x, i) => <Reveal key={x.n} delay={i * 0.15} y={90}><DrinkCard x={x} i={i} add={add} /></Reveal>)}
        </div>
      </div>
    </section>
  )
}

const TIMES = ['7:00 PM', '8:00 PM', '9:30 PM', '11:00 PM', '12:30 AM']
export function Booking() {
  const days = useMemo(() => Array.from({ length: 5 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d }), [])
  const [day, setDay] = useState(0)
  const [time, setTime] = useState(2)
  const [n, setN] = useState(2)
  const [seat, setSeat] = useState('Counter')
  const [done, setDone] = useState(false)
  const label = days[day].toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
  return (
    <section id="book" className="red-sec pad">
      <Floaties items={[['chili', 47, 8, 52], ['mint', 95, 12, 44], ['lemon', 3, 92, 44], ['anise', 50, 90, 44]]} />
      <div className="book-grid">
        <div>
          <p className="eyebrow">Book a seat</p>
          <h2><Words text="12 seats at the" /><br /><Words className="ink chewy" text="counter. Grab one." /></h2>
          <Reveal><p className="lead">Watch the pot get opened in front of you. We hold your table for fifteen minutes.</p>
            <table><tbody><tr><td>Mon – Thu</td><td>5 PM – 1 AM</td></tr><tr><td>Fri – Sat</td><td>5 PM – 2 AM</td></tr><tr><td>Sunday</td><td>1 PM – 12 AM</td></tr></tbody></table></Reveal>
        </div>
        <Reveal className="ticket-wrap">
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div key="f" className="ticket" exit={{ rotateY: 90 }} initial={{ rotateY: -90 }} animate={{ rotateY: 0 }} transition={{ duration: 0.4 }}>
                <div className="guests"><label>Guests</label><button onClick={() => setN(Math.max(1, n - 1))}>−</button><b>{n}</b><button onClick={() => setN(Math.min(8, n + 1))}>+</button></div>
                <div className="seg">{days.map((d, i) => <button key={i} className={day === i ? 'on' : ''} onClick={() => setDay(i)}>{d.toLocaleDateString('en-GB', { weekday: 'short' })}<b>{d.getDate()}</b></button>)}</div>
                <div className="seg wrap">{TIMES.map((t, i) => <button key={t} className={time === i ? 'on' : ''} onClick={() => setTime(i)}>{t}</button>)}</div>
                <div className="seg">{['Counter', 'Booth', 'Rooftop'].map(s => <button key={s} className={seat === s ? 'on' : ''} onClick={() => setSeat(s)}>{s}</button>)}</div>
                <button className="btn ink-btn wide" onClick={() => setDone(true)}>Hold my table · {TIMES[time]}</button>
              </motion.div>
            ) : (
              <motion.div key="d" className="ticket done" initial={{ rotateY: -90 }} animate={{ rotateY: 0 }} exit={{ rotateY: 90 }}>
                <motion.div initial={{ scale: 4, opacity: 0, rotate: -60 }} animate={{ scale: 1, opacity: 1, rotate: -8 }} transition={{ delay: 0.35, duration: 0.45, ease }}><Logo /></motion.div>
                <h3>You're in.</h3>
                <p>{label} · {TIMES[time]} · {n} guests · {seat}</p>
                <small>Preview only: connect this form to your booking system to save it.</small>
                <button className="btn line" onClick={() => setDone(false)}>Change details</button>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <Floaties items={[['chili', 6, 12, 52], ['mint', 92, 16, 46], ['anise', 12, 58, 40], ['lemon', 86, 60, 40]]} />
      <div className="giant">{'ZAIQA'.split('').map((c, i) => <motion.span key={i} initial={{ y: '100%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.8, ease }}>{c}</motion.span>)}</div>
      <div className="foot">
        <Logo small />
        <p className="script foot-line">Slow food for late people.</p>
        <p><a href="#menu">Menu</a> · <a href="#build">Build a bowl</a> · <a href="#book">Reservations</a></p>
        <p>© 2026 ZAIQA</p>
      </div>
    </footer>
  )
}
