import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Logo } from '../art.jsx'

const LINKS = [['menu', 'Menu'], ['build', 'Build a bowl'], ['coolers', 'Coolers'], ['bar', 'Night bar'], ['book', 'Book a table']]

export default function Nav({ order, clear, remove }) {
  const [active, setActive] = useState('')
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => {
      setSolid(window.scrollY > 40)
      let cur = ''
      LINKS.forEach(([id]) => { const el = document.getElementById(id); const r = el?.getBoundingClientRect(); if (r && r.top < window.innerHeight * 0.45 && r.bottom > window.innerHeight * 0.45) cur = id })
      setActive(cur)
    }
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const total = order.reduce((s, i) => s + i.price, 0)
  return (
    <header className={'nav' + (solid ? ' solid' : '')}>
      <a href="#coolers" aria-label="ZAIQA home"><Logo /></a>
      <nav>
        {LINKS.map(([id, label], i) => (
          <motion.a key={id} href={'#' + id} className={active === id ? 'on' : ''} initial={{ y: -80 }} animate={{ y: active === id ? 8 : 0 }} whileHover={{ y: 8, rotate: [0, -3, 2, -1, 0] }} transition={{ delay: active || solid ? 0 : 1.5 + i * 0.08 }}>{label}</motion.a>
        ))}
      </nav>
      <motion.button className="pick" onClick={() => setOpen(!open)} key={order.length} animate={{ scale: order.length ? [1, 1.2, 1] : 1 }}>Pickup <b>{order.length}</b></motion.button>
      <AnimatePresence>
        {open && (
          <motion.div className="cart" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            <div className="bag-head"><span>Your pickup bag</span><button onClick={() => setOpen(false)} aria-label="Close">×</button></div>
            {order.length === 0 ? (
              <div className="bag-empty"><i>🛍️</i><p>Bag is empty, tummy too.</p><a href="#menu" onClick={() => setOpen(false)}>See the menu</a></div>
            ) : <>
              <ul>{order.map((o, i) => <li key={i}><span>{o.name}</span><b>Rs {o.price.toLocaleString('en-PK')}</b><button onClick={() => remove(i)} aria-label={'Remove ' + o.name}>×</button></li>)}</ul>
              <div className="tot"><span>Total</span><span>Rs {total.toLocaleString('en-PK')}</span></div>
              <button className="bag-clear" onClick={clear}>Clear bag</button>
            </>}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
