import { useEffect, useRef, useState } from 'react'
import { motion, animate, useScroll, useSpring, useTransform } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 46, className, style }) {
  return <motion.div className={className} style={style} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, delay, ease }}>{children}</motion.div>
}

// lafz neeche se mask ke andar se ooper aate hain
export function Words({ text, className, delay = 0 }) {
  return (
    <motion.span className={'words ' + (className || '')} initial="h" whileInView="s" viewport={{ once: true }} transition={{ staggerChildren: 0.08, delayChildren: delay }}>
      {text.split(' ').map((w, i) => <span className="mask" key={i}><motion.span variants={{ h: { y: '110%', rotate: 4, opacity: 0 }, s: { y: 0, rotate: 0, opacity: 1 } }} transition={{ duration: 0.8, ease }}>{w}&nbsp;</motion.span></span>)}
    </motion.span>
  )
}

export function Count({ value, prefix = 'Rs ' }) {
  const [v, set] = useState(value)
  const last = useRef(value)
  useEffect(() => {
    const c = animate(last.current, value, { duration: 0.55, onUpdate: n => { last.current = n; set(n) } })
    return () => c.stop()
  }, [value])
  return <>{prefix}{Math.round(v).toLocaleString('en-PK')}</>
}

// lambi section + sticky screen; p = 0..1 scroll progress
export function Scene({ height = 260, className, children }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 })
  return <section ref={ref} className={'scene ' + (className || '')} style={{ height: height + 'vh' }}><div className="stick">{children(p)}</div></section>
}

export function Fly({ p, at = [0, 0.6], from = {}, to = {}, fade, className, style, children }) {
  const x = useTransform(p, at, [from.x || 0, to.x || 0])
  const y = useTransform(p, at, [from.y || 0, to.y || 0])
  const rotate = useTransform(p, at, [from.r || 0, to.r || 0])
  const scale = useTransform(p, at, [from.s ?? 1, to.s ?? 1])
  const opacity = useTransform(p, at, fade || [1, 1])
  const u = useTransform(x, v => v + 'vmin'), w = useTransform(y, v => v + 'vmin')
  return <motion.div className={'fly ' + (className || '')} style={{ ...style, x: u, y: w, rotate, scale, opacity }}>{children}</motion.div>
}
