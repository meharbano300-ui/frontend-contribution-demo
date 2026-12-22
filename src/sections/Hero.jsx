import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { Bit, Bowl, Steam } from '../art.jsx'
import { Words, ease } from '../ui.jsx'

const FLOAT = [['mint', 6, 12, 62, 1], ['chili', 84, 8, 54, 2], ['anise', 92, 62, 60, 1.4], ['onion', 3, 70, 66, 2.4], ['cardamom', 48, 2, 44, 1.8], ['clove', 58, 92, 40, 1.2]]
const TICK = ['Sealed-pot dum biryani', 'Charcoal over gas, always', 'Kitchen open till 2 AM', 'Spices ground every morning', 'Hand-stretched naan', '12 seats at the counter']

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [-60, 60])
  const up = useTransform(scrollYProgress, [0, 1], [50, -50])
  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60 }), sy = useSpring(my, { stiffness: 60 })
  const move = e => { mx.set((e.clientX / innerWidth - 0.5) * 34); my.set((e.clientY / innerHeight - 0.5) * 34) }
  return (
    <section ref={ref} id="kitchen" className="hero" onMouseMove={move}>
      <div className="hero-grid">
        <div>
          <p className="eyebrow">Dum kitchen &amp; night bar</p>
          <h1><Words text="Dum for" delay={0} /><br /><Words text="six hours." delay={0.15} /><br /><Words className="red" text="Served till 2." delay={0.3} /></h1>
          <p className="lead">Long-grain basmati, bone-in chicken and saffron milk, layered by hand and sealed under dough. We lift the lid only when the rice says so.</p>
          <div className="btns"><a className="btn red-btn" href="#menu">See the menu</a><a className="btn line" href="#book">Book a table</a></div>
          <div className="stats"><div><b>6 h</b><span>slow dum</span></div><div><b>14</b><span>whole spices</span></div><div><b>2 AM</b><span>last order</span></div></div>
        </div>
        <motion.div className="hero-art" style={{ x: sx, y: sy }}>
          <div className="glow" />
          <motion.div style={{ y: up }}>
            <motion.div initial={{ scale: 0.3, rotate: -200, opacity: 0 }} whileInView={{ scale: 1, rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 1.4, ease }}>
              <motion.div style={{ rotate }}><Bowl kind="biryani" /></motion.div>
            </motion.div>
          </motion.div>
          <Steam />
          {FLOAT.map(([k, l, t, s, d], i) => <div key={i} className="bob" style={{ left: l + '%', top: t + '%', animationDelay: -d + 's', animationDuration: 3 + d + 's' }}><Bit k={k} size={s} /></div>)}
        </motion.div>
      </div>
      <div className="marquee"><div>{[...TICK, ...TICK].map((t, i) => <span key={i}>{t}<em>✦</em></span>)}</div></div>
    </section>
  )
}
