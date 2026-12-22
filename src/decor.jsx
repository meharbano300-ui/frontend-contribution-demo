import { useId } from 'react'

// section ke kinaron par tairti cheezein
import { Bit } from './art.jsx'
export function Floaties({ items }) {
  return <div className="floaties" aria-hidden="true">{items.map(([k, x, y, s], i) => <div key={i} className="bob" style={{ left: x + '%', top: y + '%', animationDelay: -i * 1.3 + 's', animationDuration: 4 + (i % 3) + 's' }}><Bit k={k} size={s} /></div>)}</div>
}

// pizza ki toppings, roshni aur saaye ke saath
export function Topping({ k }) {
  const id = useId()
  const g = (a, b, c) => <radialGradient id={id} cx="35%" cy="30%" r="75%"><stop offset="0" stopColor={a} /><stop offset=".55" stopColor={b} /><stop offset="1" stopColor={c} /></radialGradient>
  const fill = `url(#${id})`
  const art = {
    basil: <>{g('#8fcf4a', '#3f8a22', '#1d4a10')}<path d="M0-46C34-30 40 10 0 46C-40 10-34-30 0-46Z" fill={fill} /><path d="M0-40V50M0-18L18-30M0-18L-18-30M0 2L24-12M0 2L-24-12M0 22L18 10M0 22L-18 10" stroke="#c4e89a" strokeWidth="1.6" fill="none" opacity=".65" /></>,
    tomato: <>{g('#ff8a6a', '#dc2f1c', '#8d1208')}<circle r="46" fill={fill} /><circle r="37" fill="#f4593c" />{[0, 72, 144, 216, 288].map(a => <g key={a} transform={`rotate(${a})`}><path d="M-12-16Q0-38 13-17Q6-6-12-16Z" fill="#b51d0e" /><ellipse cx="-2" cy="-22" rx="2.4" ry="3.6" fill="#ffe3a0" /><ellipse cx="6" cy="-19" rx="2" ry="3" fill="#ffe3a0" /></g>)}<circle r="8" fill="#ff9a7a" /></>,
    olive: <>{g('#6a5a55', '#2a1f22', '#0d080a')}<path fillRule="evenodd" d="M-44 0a44 44 0 1 0 88 0a44 44 0 1 0-88 0M-17 0a17 17 0 1 0 34 0a17 17 0 1 0-34 0" fill={fill} /><path d="M-30-14Q-22-30-4-34" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".35" /></>,
    mushroom: <>{g('#fff6e4', '#e3c9a0', '#9c7748')}<path d="M-46 0C-46-52 46-52 46 0Q44 12 18 8L16 40Q0 50-16 40L-18 8Q-44 12-46 0Z" fill={fill} stroke="#8a6436" strokeWidth="3" /><path d="M-28 4Q0-16 28 4M-12-4V8M0-8V8M12-4V8" stroke="#8a6436" strokeWidth="2" fill="none" /></>,
    pepperoni: <>{g('#e8603c', '#b32a17', '#6e1008')}<circle r="45" fill={fill} />{[[-18, -14, 6], [14, -20, 4], [20, 10, 7], [-8, 18, 5], [-26, 8, 3], [2, -2, 4]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#f7a27a" opacity=".55" />)}<circle r="43" fill="none" stroke="#5a0c05" strokeWidth="3" opacity=".6" /></>,
    chilli: <>{g('#ff6a4a', '#d4190c', '#770a04')}<path d="M-30-28C4-30 22 0 48 38C8 34-30 8-40-14Q-40-28-30-28Z" fill={fill} /><path d="M-34-24Q-48-30-44-46" stroke="#4d8020" strokeWidth="7" fill="none" strokeLinecap="round" /><path d="M-26-18Q0-12 18 12" stroke="#fff" strokeWidth="3" fill="none" opacity=".4" strokeLinecap="round" /></>,
  }
  return <svg viewBox="-52 -52 104 104" width="100%" style={{ display: 'block' }} aria-hidden="true">{art[k]}</svg>
}
