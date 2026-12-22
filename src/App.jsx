import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Logo } from './art.jsx'
import Nav from './sections/Nav.jsx'
import Hero from './sections/Hero.jsx'
import { Thali, SamosaBurst, Spices, Pour, Table } from './sections/Scenes.jsx'
import Menu from './sections/Menu.jsx'
import Builder from './sections/Builder.jsx'
import Flavours from './sections/Flavours.jsx'
import { Bar, Booking, Footer } from './sections/Night.jsx'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [order, setOrder] = useState([])
  const [toast, setToast] = useState('')
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => { const t = setTimeout(() => setLoading(false), 1500); return () => clearTimeout(t) }, [])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2400); return () => clearTimeout(t) }, [toast])
  const add = (name, price) => { setOrder(o => [...o, { name, price }]); setToast(`Added: ${name} · Rs ${price.toLocaleString('en-PK')}`) }

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div className="loader" exit={{ y: '-100%' }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
            <motion.div initial={{ scale: 0.5, rotate: -20, opacity: 0 }} animate={{ scale: 1.6, rotate: 0, opacity: 1 }} transition={{ type: 'spring', bounce: 0.5 }}><Logo /></motion.div>
            <div className="load-line"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.3 }} /></div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div className="progress" style={{ scaleX: bar }} />
      <Nav order={order} clear={() => setOrder([])} remove={i => setOrder(o => o.filter((_, n) => n !== i))} />
      <main>
        <Flavours add={add} />
        <Thali />
        <SamosaBurst />
        <Spices />
        <Menu add={add} />
        <Pour />
        <Builder add={add} />
        <Hero />
        <Table />
        <Bar add={add} />
        <Booking />
      </main>
      <Footer />
      <AnimatePresence>
        {toast && <motion.div className="toast" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }}>{toast}</motion.div>}
      </AnimatePresence>
    </>
  )
}
