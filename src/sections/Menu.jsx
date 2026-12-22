import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bowl, Steam } from '../art.jsx'
import { Floaties } from '../decor.jsx'
import { Reveal, Words, ease } from '../ui.jsx'

const MENU = {
  Bowls: [
    { n: 'Zaiqa Dum Biryani', d: 'Bone-in chicken, saffron basmati, fried onion, boiled egg', p: 890, k: 'biryani', t: ['popular'] },
    { n: 'Charcoal Karahi', d: 'Tomato, black pepper and ginger, finished in the iron wok', p: 1450, k: 'karahi', t: ['spicy'] },
    { n: 'Overnight Haleem', d: 'Wheat, lentils and beef, pounded till silk', p: 720, k: 'haleem', t: ['popular'] },
    { n: 'Paneer Makhani', d: 'Smoked tomato butter gravy with peas', p: 840, k: 'paneer', t: ['veg'] },
  ],
  'Small plates': [
    { n: 'Peas & Potato Samosa', d: 'Three pieces with tamarind and mint', p: 320, k: 'paneer', t: ['veg'] },
    { n: 'Seekh off the Coals', d: 'Beef seekh, green chili, onion rings', p: 690, k: 'karahi', t: ['spicy', 'popular'] },
    { n: 'Daal Fry, Ghee Tadka', d: 'Yellow lentils, garlic and whole red chili', p: 450, k: 'haleem', t: ['veg'] },
  ],
  'Night menu': [
    { n: '1 AM Chicken Pulao', d: 'Yakhni rice, gentle spice, raita on the side', p: 650, k: 'biryani', t: ['popular'] },
    { n: 'Midnight Half Karahi', d: 'Fiery tomato masala, extra green chili', p: 520, k: 'karahi', t: ['spicy'] },
  ],
}
const FILTERS = ['popular', 'spicy', 'veg']

export default function Menu({ add }) {
  const [tab, setTab] = useState('Bowls')
  const [f, setF] = useState('')
  const [i, setI] = useState(0)
  const list = MENU[tab].filter(x => !f || x.t.includes(f))
  const cur = list[Math.min(i, list.length - 1)]
  return (
    <section id="menu" className="dark pad">
      <Floaties items={[['chili', 58, 6, 56], ['mint', 90, 10, 48], ['anise', 3, 93, 48], ['lemon', 95, 88, 46]]} />
      <h2><Words text="Small menu." /><Words className="red script" text="Big flavour." /></h2>
      <div className="tabrow">
        <div className="pills">{Object.keys(MENU).map(t => <button key={t} onClick={() => { setTab(t); setI(0) }} className={tab === t ? 'on' : ''}>{tab === t && <motion.i layoutId="tab" />}<span>{t}</span></button>)}</div>
        <div className="pills small">{FILTERS.map(t => <button key={t} className={f === t ? 'sel' : ''} onClick={() => { setF(f === t ? '' : t); setI(0) }}>{t}</button>)}</div>
      </div>
      <div className="menu-grid">
        <motion.ul layout>
          <AnimatePresence mode="popLayout">
            {list.map((x, n) => (
              <motion.li layout key={x.n} className={cur === x ? 'on' : ''} onMouseEnter={() => setI(n)} onClick={() => setI(n)} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} transition={{ delay: n * 0.06 }}>
                <Bowl kind={x.k} className="thumb" />
                <div><h4>{x.n}</h4><p>{x.d}</p></div>
                <b>Rs {x.p.toLocaleString('en-PK')}</b>
                <button aria-label={'Add ' + x.n} onClick={e => { e.stopPropagation(); add(x.n, x.p) }}>+</button>
              </motion.li>
            ))}
          </AnimatePresence>
          {!cur && <li>Nothing here with that filter. Tap it again to see everything.</li>}
        </motion.ul>
        <Reveal className="preview">
          <AnimatePresence mode="popLayout">
            {cur && (
              <motion.div key={cur.n} initial={{ x: 220, rotate: 140, opacity: 0, scale: 0.6 }} animate={{ x: 0, rotate: 0, opacity: 1, scale: 1 }} exit={{ x: -220, rotate: -140, opacity: 0, scale: 0.6 }} transition={{ duration: 0.7, ease }}>
                <div className="spin"><Bowl kind={cur.k} /></div>
                <motion.span className="badge" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.35, type: 'spring' }}>Rs {cur.p.toLocaleString('en-PK')}</motion.span>
                <span className="tag">{cur.n}</span>
              </motion.div>
            )}
          </AnimatePresence>
          <Steam />
        </Reveal>
      </div>
    </section>
  )
}
