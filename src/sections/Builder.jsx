import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bit, Bowl } from '../art.jsx'
import { Floaties } from '../decor.jsx'
import { Count, Reveal, Words } from '../ui.jsx'

const BASE = [['Biryani rice', 'biryani', 590], ['Karahi masala', 'karahi', 650], ['Plain basmati', 'saada', 420]]
const HEAT = ['Mild', 'Desi', 'Fire']
const TOPS = [['Chicken tikka', 'chicken', 220], ['Boiled egg', 'egg', 90], ['Paneer', 'paneer', 180], ['Mint', 'mint', 40], ['Green chili', 'chili', 30], ['Fried onion', 'onion', 60], ['Lemon', 'lemon', 30], ['Raita', 'raita', 110]]
const SPOTS = [[36, 34], [62, 36], [50, 64], [30, 57], [70, 58], [50, 24], [42, 48], [61, 50]]

export default function Builder({ add }) {
  const [base, setBase] = useState(0)
  const [heat, setHeat] = useState(1)
  const [tops, setTops] = useState(['chicken'])
  const [rice, setRice] = useState(1)
  const price = BASE[base][2] + TOPS.filter(t => tops.includes(t[1])).reduce((s, t) => s + t[2], 0) + (rice - 1) * 150 + (tops.length ? 0 : 0)
  const flip = k => setTops(a => a.includes(k) ? a.filter(x => x !== k) : [...a, k])
  return (
    <section id="build" className="cream pad">
      <Floaties items={[['mint', 3, 8, 50], ['chili', 95, 6, 54], ['lemon', 2, 90, 46], ['egg', 96, 92, 40]]} />
      <div className="build-grid">
        <Reveal className="builder-bowl">
          <motion.div key={base} initial={{ rotate: -120, scale: 0.8 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring', bounce: 0.35, duration: 1 }}>
            <Bowl kind={BASE[base][1] === 'saada' ? 'saada' : BASE[base][1]} plate="#fbf7ee" />
          </motion.div>
          {/* built-in toppings ke ooper chuni hui cheezein */}
          <AnimatePresence>
            {TOPS.map(([, k], i) => tops.includes(k) && [0, 1, 2].map(n => (
              <motion.div key={k + n} className="drop-in" style={{ left: SPOTS[(i + n * 3) % 8][0] + (n - 1) * 5 + '%', top: SPOTS[(i + n * 3) % 8][1] + (i % 3 - 1) * 5 + '%' }} initial={{ y: -260, opacity: 0, rotate: -180, scale: 1.8 }} animate={{ y: 0, opacity: 1, rotate: i * 47 + n * 100, scale: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ type: 'spring', bounce: 0.4, delay: n * 0.1 }}>
                <Bit k={k} size={54} />
              </motion.div>
            )))}
          </AnimatePresence>
          <div className="total"><span>your bowl</span><b><Count value={price} /></b></div>
        </Reveal>
        <div>
          <h2><Words text="Your bowl," /><br /><Words className="red lobster" text="your rules." /></h2>
          <label>Base</label>
          <div className="seg">{BASE.map(([n], i) => <button key={n} className={base === i ? 'on' : ''} onClick={() => setBase(i)}>{n}</button>)}</div>
          <label>Heat</label>
          <div className="seg">{HEAT.map((n, i) => <button key={n} className={heat === i ? 'on' : ''} onClick={() => setHeat(i)}>{n}</button>)}</div>
          <label>Toppings</label>
          <div className="tops">{TOPS.map(([n, k, p]) => <motion.button whileTap={{ scale: 0.9 }} key={k} className={tops.includes(k) ? 'on' : ''} onClick={() => flip(k)}><Bit k={k} size={28} /><span>{n}<small>+ Rs {p}</small></span></motion.button>)}</div>
          <label>Portion: {['Regular', 'Large', 'Hungry', 'Share'][rice - 1]}</label>
          <input type="range" min="1" max="4" value={rice} onChange={e => setRice(+e.target.value)} />
          <motion.button className="btn red-btn wide" whileTap={{ scale: 0.97 }} onClick={() => add(`${BASE[base][0]} bowl (${HEAT[heat]})`, price)}>Add bowl to pickup · <Count value={price} /></motion.button>
        </div>
      </div>
    </section>
  )
}
