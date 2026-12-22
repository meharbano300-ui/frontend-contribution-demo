import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useTransform } from 'framer-motion'
import { Bit, Bowl, NaanPhoto, PizzaSlice, Spice, Steam, rng } from '../art.jsx'
import photos from '../photos.js'
import { Floaties, Topping } from '../decor.jsx'
import { Fly, Reveal, Scene } from '../ui.jsx'

function Title({ p, at, className, children }) {
  const opacity = useTransform(p, at, [0, 1])
  const y = useTransform(p, at, [50, 0])
  return <motion.div className={'cap ' + (className || '')} style={{ opacity, y }}>{children}</motion.div>
}

/* 1. thali hawa mein khulti hai */
const KAT = [['karahi', -21, -5, -34, -27], ['paneer', -10, -9, -14, -34], ['haleem', 3, -9, 9, -35], ['thali', 16, -8, 30, -27], ['biryani', 22, 2, 40, -8]]
export function Thali() {
  return (
    <Scene className="cream" height={250}>{p => <>
      <Fly p={p} at={[0, 0.45]} to={{ y: -14, s: 0.8 }} fade={[1, 0]} className="thali-title"><h2>The Great<br /><em>Desi Table</em></h2><p>Scroll, and watch a full thali come apart.</p></Fly>
      <div className="stage thali-stage">
        <>
          <Fly p={p} to={{ y: 8, s: 1.05 }} className="tray"><div /></Fly>
          <Fly p={p} from={{ x: 0, y: 3 }} to={{ y: 5, s: 1.15 }} style={{ width: '30vmin' }}><Bowl kind="biryani" plate="#c99a4a" /></Fly>
          {KAT.map(([c, x, y, tx, ty], i) => <Fly key={i} p={p} from={{ x, y }} to={{ x: tx, y: ty, r: (i - 2) * 16, s: 1.15 }} style={{ width: '13vmin' }}><Bowl kind={c} plate="#fbf7ee" /></Fly>)}
          <Fly p={p} from={{ x: 18, y: 10, r: 8 }} to={{ x: 46, y: 10, r: 40, s: 1.3 }} style={{ width: '20vmin' }}><NaanPhoto /></Fly>
          <Fly p={p} from={{ x: -18, y: 10, r: -20 }} to={{ x: -46, y: 12, r: -60, s: 1.2 }} style={{ width: '18vmin' }}><NaanPhoto /></Fly>
          {['mint', 'chili', 'mint', 'pea', 'chili', 'mint', 'onion', 'pea'].map((k, i) => <Fly key={'b' + i} p={p} at={[0.08, 0.7]} from={{ x: 0, y: 0, s: 0.2 }} to={{ x: Math.cos(i * 0.82) * 52, y: Math.sin(i * 0.82) * 30 - 8, r: i * 90, s: 1.2 }} fade={[0, 1]}><Bit k={k} /></Fly>)}
          {[['chili', 8, 40], ['mint', 88, 34], ['lemon', 14, 74], ['anise', 82, 72], ['onion', 5, 56], ['cardamom', 93, 56]].map(([k, l, top], i) => <div key={k} className="bob" style={{ left: l + '%', top: top + '%', animationDelay: -i + 's' }}><Bit k={k} size={52} /></div>)}
        </>
      </div>
      <Title p={p} at={[0.5, 0.7]} className="bottom"><h3>Seven things, one tray.</h3><p>Biryani, daal, karahi, paneer, saag, raita and naan straight off the tandoor wall.</p></Title>
    </>}</Scene>
  )
}

/* 2. pizza khulta hai */
const SNAPS = [['pizza1', 'Cheesy!', -58, -4, -10], ['pizza2', 'Ek aur?', 58, -2, 9], ['pizza3', 'Garma garam', 52, 28, -6]]
// mobile par photos ooper/neeche rehti hain taake screen se bahar na jayein
const SNAPS_SMALL = [[-24, 36], [24, -18], [22, 40]]
const TOSS = [['basil', -46, -22, 11], ['tomato', 40, -24, 10], ['olive', -30, 26, 7], ['mushroom', 28, 28, 10], ['pepperoni', -62, 20, 10], ['chilli', 66, 12, 9], ['basil', 14, -30, 8], ['olive', -16, -28, 5], ['tomato', -48, 32, 8], ['pepperoni', 4, 34, 7], ['basil', 70, -24, 9], ['mushroom', -70, -20, 8]]

function Snap({ k, label }) {
  const [bad, setBad] = useState(false)
  if (bad || !photos[k]) return null
  return <figure className="snap"><img src={photos[k]} alt="pizza slice" onError={() => setBad(true)} /><figcaption>{label}</figcaption></figure>
}

export function SamosaBurst() {
  const small = typeof window !== 'undefined' && window.innerWidth < 860
  return (
    <Scene className="pizza-scene" height={260}>{p => <>
      <Title p={p} at={[0, 0.12]} className="top"><h3 className="pizza-title">Break it open.</h3><p>Hot from the oven: tomato, melting mozzarella and fresh basil, pulled apart slice by slice.</p></Title>
      <div className="stage low">
        <Fly p={p} at={[0.1, 0.7]} from={{ s: 0.85 }} to={{ r: 120, s: 1.1 }} className="board"><div /></Fly>
        {TOSS.map(([k, x, y, w], i) => <Fly key={i} p={p} at={[0.08, 0.75]} from={{ x: x * 0.25, y: y * 0.25, s: 0.5 }} to={{ x, y, r: (i % 2 ? 1 : -1) * (90 + i * 25), s: 1 }} style={{ width: w + 'vmin' }}><div className="idle" style={{ animationDelay: -i * 0.7 + 's' }}><Topping k={k} /></div></Fly>)}
        <Fly p={p} at={[0.15, 0.8]} from={{ x: -30, y: 40, r: -200 }} to={{ x: -44, y: -12, r: -35 }} style={{ width: '18vmin' }}><div className="idle"><PizzaSlice /></div></Fly>
        <Fly p={p} at={[0.15, 0.8]} from={{ x: 30, y: 40, r: 200 }} to={{ x: 40, y: 14, r: 140 }} style={{ width: '15vmin' }}><div className="idle" style={{ animationDelay: '-2s' }}><PizzaSlice flip /></div></Fly>
        <Fly p={p} at={[0.1, 0.65]} from={{ x: -9, r: 12 }} to={{ x: -23, r: -20 }} style={{ width: '48vmin' }}><PizzaSlice /></Fly>
        <Fly p={p} at={[0.1, 0.65]} from={{ x: 9, r: -12 }} to={{ x: 23, r: 20 }} style={{ width: '48vmin' }}><PizzaSlice flip /></Fly>
        {SNAPS.map(([k, label, dx, dy, r], i) => { const [x, y] = small ? SNAPS_SMALL[i] : [dx, dy]; return <Fly key={k} p={p} at={[0.3 + i * 0.08, 0.6 + i * 0.08]} from={{ x: x * 1.8, y: y + 20, r: r * 5 }} to={{ x, y, r }} fade={[0, 1]} className={'snap-fly s' + i}><Snap k={k} label={label} /></Fly> })}
        <Steam />
      </div>
    </>}</Scene>
  )
}

/* 3. masalay dher se uth kar hawa mein */
const NAMES = [['Star anise', 'anise', -34, -18], ['Cinnamon', 'cinnamon', 8, -26], ['Green cardamom', 'cardamom', 34, -10], ['Clove', 'clove', -14, -4], ['Black pepper', 'pepper', 22, 6]]
export function Spices() {
  const parts = useMemo(() => {
    const r = rng(5)
    return Array.from({ length: 28 }, (_, i) => ({ k: ['anise', 'cinnamon', 'cardamom', 'clove', 'clove', 'cardamom'][i % 6], x: (r() - 0.5) * 70, tx: (r() - 0.5) * 120, ty: (r() - 0.55) * 74, rot: r() * 360, s: 24 + r() * 46 }))
  }, [])
  const dust = useMemo(() => {
    const r = rng(19)
    return Array.from({ length: 900 }, () => { const x = (r() + r() + r()) / 3; return { x: x * 1000, y: 300 - Math.pow(r(), 1.6) * 230 * Math.sin(x * 3.14) ** 2, r: 2 + r() * 5, c: x < 0.38 ? '#e0a21b' : x < 0.52 ? '#d4570f' : x < 0.66 ? '#a81e0e' : '#6b4a22' } })
  }, [])
  return (
    <Scene className="cream" height={250}>{p => <>
      <Title p={p} at={[0, 0.1]} className="top"><h3>Ground this morning.</h3><p>Fourteen whole spices, toasted in small batches so the oils are still awake.</p></Title>
      <div className="stage">
        {parts.map((s, i) => <Fly key={i} p={p} at={[0.05, 0.75]} from={{ x: s.x, y: 30, s: 0.6 }} to={{ x: s.tx, y: s.ty, r: s.rot, s: 1 }}><Spice k={s.k} size={s.s} /></Fly>)}
        {NAMES.map(([n, k, x, y]) => <Fly key={n} p={p} at={[0.3, 0.7]} from={{ y: 30 }} to={{ x, y }} fade={[0, 1]} className="tagged"><Spice k={k} size="17vmin" /><span>{n}</span></Fly>)}
      </div>
      <Fly p={p} at={[0.1, 0.8]} to={{ y: 16 }} className="heap"><svg viewBox="0 0 1000 310" preserveAspectRatio="none">{dust.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.c} />)}</svg></Fly>
    </>}</Scene>
  )
}

/* 4. masala dabba: ghoomta hua, tap karo */
const DABBA = [['cinnamon', 'Dalchini', 'Cinnamon', 'Sweet, woody bark that goes into the pot first.'], ['clove', 'Laung', 'Clove', 'Tiny, fierce and warm. A few are plenty.'], ['cardamom', 'Elaichi', 'Green cardamom', 'The perfume in your biryani and your chai.'], ['anise', 'Badian', 'Star anise', 'Eight points of soft liquorice sweetness.'], ['pepper', 'Kali mirch', 'Black pepper', 'The heat behind a proper karahi.'], ['masala', 'Garam masala', 'The whole blend', 'Toasted together, ground fresh, never from a packet.']]
export function Pour() {
  const [on, setOn] = useState(0)
  const [hold, setHold] = useState(false)
  useEffect(() => { if (hold) return; const t = setTimeout(() => setOn((on + 1) % DABBA.length), 2800); return () => clearTimeout(t) }, [on, hold])
  const [k, urdu, en, text] = DABBA[on]
  return (
    <section id="masala" className="dabba-sec pad" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <Floaties items={[['chili', 6, 10, 54], ['anise', 90, 12, 56], ['cinnamon', 4, 88, 74], ['cardamom', 93, 86, 46], ['clove', 50, 94, 36]]} />
      <h2 className="chewy">Ammi ka masala dabba</h2>
      <p className="funny">Tap a spice. Sniff with your eyes.</p>
      <div className="dabba-grid">
        <motion.div className="dabba" initial={{ rotate: -180, scale: 0.6 }} whileInView={{ rotate: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, type: 'spring' }}>
          {DABBA.map(([id, name], i) => {
            const a = (i / DABBA.length) * Math.PI * 2 - Math.PI / 2
            return <motion.button key={id} aria-label={name} className={'well' + (i === on ? ' on' : '')} style={{ left: 50 + Math.cos(a) * 32 + '%', top: 50 + Math.sin(a) * 32 + '%' }} animate={{ scale: i === on ? 1.18 : 1 }} whileHover={{ rotate: [0, -8, 8, 0] }} onClick={() => { setOn(i); setHold(true) }}><Spice k={id} size="100%" /></motion.button>
          })}
          <div className="lid-knob">Z</div>
        </motion.div>
        <AnimatePresence mode="wait">
          <motion.div key={k} className="spice-card" initial={{ x: 80, rotate: 6, opacity: 0 }} animate={{ x: 0, rotate: -2, opacity: 1 }} exit={{ x: -60, rotate: -8, opacity: 0 }} transition={{ duration: 0.35 }}>
            <Spice k={k} size="min(100%, 300px)" />
            <h3>{urdu}</h3><b className="funny">{en}</b><p>{text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

/* 5. dastarkhwan khud sajta hai */
const SET = [['karahi', -30, -6, 24], ['biryani', 0, 2, 36], ['paneer', 31, -5, 24], ['haleem', -16, 22, 19], ['saada', 18, 22, 19], ['karahi', -44, 17, 15], ['paneer', 45, 16, 15]]
export function Table() {
  return (
    <Scene className="table-scene" height={260}>{p => <>
      <Title p={p} at={[0, 0.12]} className="top"><h2><em>The table is the<br />last ingredient.</em></h2></Title>
      <div className="stage low">
        {photos.table ? <img className="scene-photo" src={photos.table} alt="table" /> : <>
          <Fly p={p} at={[0, 0.35]} from={{ y: 50, r: -6 }} to={{ y: 8 }} className="wood"><div><span /></div></Fly>
          {SET.map(([k, x, y, w], i) => <Fly key={i} p={p} at={[0.15 + i * 0.07, 0.4 + i * 0.07]} from={{ x: x * 1.6, y: -90, r: 140, s: 1.5 }} to={{ x, y: y + 8 }} fade={[0, 1]} style={{ width: w + 'vmin' }}><Bowl kind={k} plate="#e9e2d3" /></Fly>)}
          {['mint', 'chili', 'petal', 'lemon', 'mint', 'petal', 'cardamom', 'anise', 'petal', 'chili', 'mint', 'petal'].map((k, i) => <Fly key={'g' + i} p={p} at={[0.55, 0.95]} from={{ x: (i - 6) * 9, y: -80 }} to={{ x: (i - 5.5) * 9, y: 8 + ((i % 3) - 1) * 19, r: i * 70 }} fade={[0, 1]}><Bit k={k} size={38} /></Fly>)}
        </>}
      </div>
    </>}</Scene>
  )
}
