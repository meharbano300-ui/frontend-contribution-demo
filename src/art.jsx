import { useId, useMemo, useState } from 'react'
import photos, { SOURCES } from './photos.js'

export const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

export function Logo({ light = true, small = false }) {
  return (
    <span className="logo">
      <svg viewBox="0 0 64 64" width={small ? 36 : 50} height={small ? 36 : 50} aria-hidden="true">
        <circle cx="32" cy="32" r="31" fill="#c8302b" /><circle cx="32" cy="32" r="27" fill="none" stroke="#f5a623" strokeWidth="1.5" strokeDasharray="2 3" />
        <path d="M24 20q-5-5 0-10M32 19q-5-6 0-12M40 20q-5-5 0-10" stroke="#f2e8d5" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M17 29h30q7 8 3 17q-5 10-18 10t-18-10q-4-9 3-17z" fill="#f2e8d5" />
        <rect x="14" y="24" width="36" height="6" rx="3" fill="#f5a623" />
        <path d="M25 36h14l-13 12h14" stroke="#c8302b" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="logo-text" style={{ color: light ? '#f2e8d5' : '#1a1210' }}><b>Zaiqa</b><i>dum kitchen</i></span>
    </span>
  )
}

/* ---------- ingredients ---------- */
const P = {
  mint: <g><path d="M0-22C16-16 17 6 0 22C-17 6-16-16 0-22Z" fill="#4f8a2b" /><path d="M0-18V24M0-6L8-11M0 4L-8-1M0 10L7 5" stroke="#b4d98a" strokeWidth="1.4" fill="none" /></g>,
  chili: <g><circle r="17" fill="#c92a1d" /><circle r="11" fill="#f0684a" /><g fill="#fbe3a2">{[0, 60, 120, 180, 240, 300].map(a => <ellipse key={a} rx="2.2" ry="3.2" cx={Math.cos(a / 57.3) * 5.5} cy={Math.sin(a / 57.3) * 5.5} />)}</g></g>,
  pea: <g><circle r="9" fill="#5d9b2f" /><circle cx="-3" cy="-3" r="3" fill="#b7dd7c" /></g>,
  anise: <g fill="#6e2f17">{[0, 45, 90, 135, 180, 225, 270, 315].map(a => <g key={a} transform={`rotate(${a})`}><path d="M0 0C7-8 7-18 0-27C-7-18-7-8 0 0Z" /><ellipse cy="-15" rx="2" ry="4" fill="#c9803f" /></g>)}<circle r="4" fill="#3b170b" /></g>,
  cinnamon: <g><rect x="-34" y="-8" width="68" height="16" rx="6" fill="#8a4a22" /><path d="M-30-3H30M-28 3H26" stroke="#c07c44" strokeWidth="2" /><ellipse cx="34" rx="4" ry="8" fill="#5a2c10" /></g>,
  cardamom: <g><path d="M0-17C13-10 12 10 0 17C-12 10-13-10 0-17Z" fill="#9aa75a" /><path d="M0-17V17M-6-9Q-2 0-6 9M6-9Q2 0 6 9" stroke="#66702f" fill="none" /></g>,
  clove: <g fill="#3f1d10"><rect x="-2.5" y="-3" width="5" height="18" rx="2" /><circle cy="-7" r="6" /><circle cy="-9" r="2.5" fill="#7c3c20" /></g>,
  onion: <g fill="none" strokeLinecap="round"><path d="M-18 6Q0-20 18 6" stroke="#8a3d12" strokeWidth="5" /><path d="M-10 10Q2-6 14 10" stroke="#c4691f" strokeWidth="4" /></g>,
  chicken: <g><path d="M-30-6C-24-28 14-30 29-10C40 8 18 28-6 24C-28 22-36 10-30-6Z" fill="#b4531b" /><path d="M-22-8C-12-22 12-20 22-8" stroke="#e8913d" strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M-14 6L2 14M4-2L18 8" stroke="#5c250a" strokeWidth="4" strokeLinecap="round" /></g>,
  egg: <g><ellipse rx="26" ry="31" fill="#fffaf0" /><circle r="14" fill="#f5a623" /><circle cx="-4" cy="-4" r="5" fill="#ffd166" /></g>,
  paneer: <g><rect x="-20" y="-20" width="40" height="40" rx="7" fill="#fbf1d8" /><path d="M-13-6L13 8M-13 6L4 15" stroke="#c98a34" strokeWidth="4" strokeLinecap="round" /></g>,
  raita: <g><circle r="27" fill="#e9e4da" /><circle r="22" fill="#fffdf6" /><g fill="#6a9a3c"><circle cx="-6" cy="-4" r="3" /><circle cx="8" cy="5" r="2.5" /><circle cx="3" cy="-10" r="2" /></g></g>,
  lemon: <g><circle r="21" fill="#f2c31b" /><circle r="17" fill="#fdf0a4" />{[0, 45, 90, 135].map(a => <path key={a} d="M-16 0H16" transform={`rotate(${a})`} stroke="#fff" strokeWidth="2" />)}</g>,
  strawberry: <g><path d="M0 24C-26 6-22-18 0-13C22-18 26 6 0 24Z" fill="#d7263d" /><path d="M-13-14L0-7L13-14L0-20Z" fill="#4f8a2b" /><g fill="#ffd6a0"><circle cx="-8" r="1.5" /><circle cx="7" cy="3" r="1.5" /><circle cy="11" r="1.5" /></g></g>,
  mango: <g><path d="M-24 6C-22-22 16-28 26-6C30 14 6 28-12 22Z" fill="#f7a81b" /><path d="M-14-4C-8-16 8-18 16-10" stroke="#ffd56b" strokeWidth="6" fill="none" strokeLinecap="round" /></g>,
  bean: <g><ellipse rx="13" ry="18" fill="#4a2414" /><path d="M0-16C-7-5 7 5 0 16" stroke="#c28a5a" strokeWidth="3" fill="none" /></g>,
  ice: <g><rect x="-20" y="-20" width="40" height="40" rx="9" fill="#ffffff66" stroke="#fff" strokeWidth="2" /><path d="M-12-9Q-10-13-4-13" stroke="#fff" strokeWidth="3" fill="none" /></g>,
  pista: <g><ellipse rx="10" ry="16" fill="#d9c08b" /><ellipse rx="6" ry="12" fill="#8fae3d" /></g>,
  petal: <path d="M0-20C20-16 16 12 0 20C-6 4-18-6 0-20Z" fill="#d94a6a" />,
}

export function Bit({ k, size = 60, style, className }) {
  return <svg className={className} style={style} width={size} height={size} viewBox="-36 -36 72 72" aria-hidden="true">{P[k]}</svg>
}

/* ---------- bowls (top view) ---------- */
export const DISHES = {
  biryani: { grain: ['#f7e7bd', '#f2c14e', '#e8892b', '#fff4d6'], base: '#d99a3c', top: ['chicken', 'chicken', 'chicken', 'egg', 'egg', 'mint', 'mint', 'onion', 'onion', 'chili', 'lemon'] },
  karahi: { grain: ['#c0391b', '#e0601f', '#a82a12', '#f08a2c'], base: '#9e2a12', top: ['chicken', 'chicken', 'chicken', 'chicken', 'chicken', 'chili', 'chili', 'mint', 'onion'] },
  haleem: { grain: ['#c99245', '#b97a30', '#dba955', '#a96a26'], base: '#b07330', top: ['onion', 'onion', 'onion', 'onion', 'mint', 'mint', 'lemon', 'lemon', 'chili'] },
  paneer: { grain: ['#e8761d', '#f29132', '#d35f12', '#ffa94a'], base: '#d96a18', top: ['paneer', 'paneer', 'paneer', 'paneer', 'paneer', 'pea', 'pea', 'pea', 'mint'] },
  saada: { grain: ['#fffaf0', '#f4ead2', '#fdf3da', '#efe2c0'], base: '#efe1bd', top: [] },
}

export function Bowl({ kind = 'biryani', className, plate = '#161110', children }) {
  const id = useId()
  const [failed, setFailed] = useState('')
  const src = photos[kind]
  const d = DISHES[kind] || DISHES.biryani
  const grains = useMemo(() => {
    const r = rng(kind.length * 977 + 13)
    return Array.from({ length: 900 }, () => {
      const a = r() * 6.283, q = Math.sqrt(r()) * 150
      return { x: Math.cos(a) * q, y: Math.sin(a) * q, rot: r() * 180, c: d.grain[(r() * d.grain.length) | 0] }
    })
  }, [kind])
  const tops = useMemo(() => {
    const r = rng(kind.length * 331 + 7)
    return d.top.map((k, i) => {
      const a = (i / d.top.length) * 6.283 + r() * 0.5, q = 34 + r() * 72
      return { k, x: Math.cos(a) * q, y: Math.sin(a) * q, rot: r() * 360, s: k === 'pea' ? 1 : 1.15 + r() * 0.25 }
    })
  }, [kind])
  if (src && failed !== src) return <div className={'bowl photo ' + (className || '')}><div className="plate"><div><img src={src} alt={kind} onError={() => setFailed(src)} style={{ scale: String(SOURCES[kind]?.zoom || 1), objectPosition: SOURCES[kind]?.pos }} /></div></div>{children}</div>
  return (
    <div className={'bowl ' + (className || '')}>
      <svg viewBox="-200 -200 400 400" role="img" aria-label={kind + ' bowl'}>
        <defs>
          <radialGradient id={id + 'p'} cx="40%" cy="30%"><stop offset="0" stopColor="#4a3a34" /><stop offset="1" stopColor={plate} /></radialGradient>
          <filter id={id + 'f'} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.055" numOctaves="4" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="d" />
            <feSpecularLighting in="n" surfaceScale="3" specularConstant=".55" specularExponent="18" lightingColor="#fff1d0" result="s"><feDistantLight azimuth="225" elevation="42" /></feSpecularLighting>
            <feComposite in="s" in2="d" operator="in" result="sc" />
            <feComposite in="d" in2="sc" operator="arithmetic" k2="1" k3=".75" />
          </filter>
          <radialGradient id={id + 's'}><stop offset=".65" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".5" /></radialGradient>
        </defs>
        <circle r="196" fill={plate === '#161110' ? `url(#${id}p)` : plate} />
        <circle r="184" fill="none" stroke="#c99a4a" strokeOpacity=".6" strokeWidth="2.5" />
        <circle r="163" fill="#00000055" />
        <g filter={`url(#${id}f)`}><circle r="156" fill={d.base} />
        {grains.map((g, i) => <g key={i} transform={`translate(${g.x} ${g.y}) rotate(${g.rot})`}><ellipse cy="1.6" rx="8.5" ry="2.7" fill="#3a1500" opacity=".35" /><ellipse rx="8" ry="2.5" fill={g.c} /></g>)}</g>
        <circle r="156" fill={`url(#${id}s)`} />
        <g filter={`url(#${id}f)`}>{tops.map((t, i) => <g key={i} transform={`translate(${t.x} ${t.y}) rotate(${t.rot}) scale(${t.s})`} style={{ filter: 'drop-shadow(0 5px 4px #0007)' }}>{P[t.k]}</g>)}</g>
        <path d="M-184-40A188 188 0 0 1-40-184" stroke="#fff" strokeOpacity=".5" strokeWidth="6" fill="none" strokeLinecap="round" />
      </svg>
      {children}
    </div>
  )
}

export function Steam() {
  return <div className="steam" aria-hidden="true">{[0, 1, 2, 3].map(i => <span key={i} style={{ left: 22 + i * 17 + '%', animationDelay: i * 0.9 + 's' }} />)}</div>
}

export function Samosa({ flip }) {
  const id = useId()
  const fill = useMemo(() => {
    const r = rng(flip ? 77 : 31)
    return Array.from({ length: 46 }, () => ({ x: -55 + r() * 110, y: -10 + r() * 80, s: 7 + r() * 13, c: ['#f2c14e', '#e8a125', '#5d9b2f', '#d86a1c', '#f7dc8a', '#4f8a2b', '#c92a1d'][(r() * 7) | 0] }))
  }, [flip])
  return (
    <svg viewBox="-130 -140 260 270" className="samosa" style={{ transform: flip ? 'scaleX(-1)' : 0 }} aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd276" /><stop offset=".55" stopColor="#d98a23" /><stop offset="1" stopColor="#8e4a0c" /></linearGradient></defs>
      <filter id={id + 'f'}><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="4" result="n" /><feDiffuseLighting in="n" surfaceScale="3" lightingColor="#fff" result="l"><feDistantLight azimuth="225" elevation="55" /></feDiffuseLighting><feComposite in="l" in2="SourceGraphic" operator="arithmetic" k1="1.2" result="m" /><feComposite in="m" in2="SourceGraphic" operator="in" /></filter>
      <path d="M-8-132C40-70 118 50 112 96C60 128-70 130-112 92C-96 30-48-70-8-132Z" fill={`url(#${id})`} filter={`url(#${id}f)`} />
      <path d="M-62 14C-52-18-30-14-10-28C8-12 40-22 56 8C76 30 72 70 52 86C10 104-38 100-64 80C-78 56-76 34-62 14Z" fill="#8a4a10" />
      {fill.map((f, i) => <circle key={i} cx={f.x} cy={f.y + 6} r={f.s} fill={f.c} />)}
      <path d="M-112 92C-70 130 60 128 112 96" stroke="#a35c12" strokeWidth="9" fill="none" strokeDasharray="3 9" strokeLinecap="round" />
    </svg>
  )
}

export function Naan() {
  return <svg viewBox="-90 -60 180 120" aria-hidden="true"><path d="M-82 8C-70-48 40-60 80-10C92 30 20 56-30 46C-66 40-86 30-82 8Z" fill="#e9bd74" />{[[-40, -5, 15], [5, -20, 11], [35, 8, 17], [-8, 22, 9], [52, -12, 7]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill="#9a5a22" opacity=".75" />)}</svg>
}

export function Katori({ c, k }) {
  return <svg viewBox="-60 -60 120 120" aria-hidden="true"><circle r="56" fill="#b9842f" /><circle r="49" fill="#f0c873" /><circle r="42" fill={c} /><ellipse cx="-12" cy="-16" rx="18" ry="8" fill="#fff" opacity=".2" />{[[-12, 6, 20], [14, -6, -40], [10, 18, 80]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(.55)`}>{P[k]}</g>)}</svg>
}

/* ---------- drink ---------- */
export function Cup({ liquid, deep, foam = '#fff6e6', uid = 'c', loaded = false }) {
  const id = useId() + uid
  const photo = photos[uid.toLowerCase()]
  const drops = useMemo(() => { const r = rng(41); return Array.from({ length: 55 }, () => { const y = -70 + r() * 250; return { x: (r() * 2 - 1) * (84 - (y + 90) * 0.09), y, r: 1 + r() ** 3 * 4 } }) }, [])
  if (photo) return <img className="cup" src={photo} alt="" style={{ objectFit: 'contain' }} />
  const body = 'M-94-92H94L68 190Q66 204 0 206Q-66 204-68 190Z'
  return (
    <svg viewBox="-160 -230 320 460" className="cup" aria-hidden="true">
      <defs>
        <linearGradient id={id + 'l'} x1="0" x2="1"><stop offset="0" stopColor={deep} /><stop offset=".32" stopColor={liquid} /><stop offset=".7" stopColor={liquid} /><stop offset="1" stopColor={deep} /></linearGradient>
        <linearGradient id={id + 'g'} x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".14" stopColor="#fff" stopOpacity=".08" /><stop offset=".8" stopColor="#fff" stopOpacity=".02" /><stop offset="1" stopColor="#fff" stopOpacity=".45" /></linearGradient>
        <clipPath id={id + 'c'}><path d={body} /></clipPath>
      </defs>
      <ellipse cy="207" rx="92" ry="13" fill="#000" opacity=".25" />
      <path d={body} fill="#fff" opacity=".16" />
      <g clipPath={`url(#${id}c)`}>
        <path d="M-100-62Q-50-50 0-62T100-62V215H-100Z" fill={`url(#${id}l)`} />
        <path d="M-100-62Q-50-50 0-62T100-62V-34Q40-8 0-30T-100-24Z" fill={foam} opacity=".75" />
        {[[-48,-40,-14],[8,-52,18],[46,-28,-8],[-14,-8,32],[34,26,12],[-54,30,-26]].map(([x,y,a],i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><rect x="-22" y="-22" width="44" height="44" rx="9" fill="#fff" opacity=".22" stroke="#fff" strokeOpacity=".65" strokeWidth="1.5" /><path d="M-14-6Q-13-14-4-15" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" /></g>)}
      </g>
      <path d={body} fill={`url(#${id}g)`} stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
      <path d="M-68-70L-50 175" stroke="#fff" strokeWidth="9" opacity=".3" strokeLinecap="round" />
      <path d="M-82 16H82L75 92H-75Z" fill="#f2e8d5" /><path d="M-82 16H82L81 24H-81ZM-76 84H76L75 92H-75Z" fill="#c8302b" />
      <text y="68" textAnchor="middle" fill="#c8302b" fontFamily="Bangers" fontSize="42" letterSpacing="2">ZAIQA</text>
      {drops.map((d, i) => <g key={i}><ellipse cx={d.x} cy={d.y} rx={d.r} ry={d.r * 1.3} fill="#fff" opacity=".32" /><circle cx={d.x - d.r * 0.3} cy={d.y - d.r * 0.5} r={d.r * 0.3} fill="#fff" opacity=".9" /></g>)}
      {loaded ? <Topping id={id} liquid={liquid} /> : <>
      <rect x="-102" y="-104" width="204" height="15" rx="6" fill="#fff" opacity=".8" />
      <path d="M-96-104Q-92-168 0-170Q92-168 96-104Z" fill="#fff" fillOpacity=".2" stroke="#fff" strokeOpacity=".8" strokeWidth="2" />
      <path d="M-70-122Q-58-154-20-160" stroke="#fff" strokeWidth="6" fill="none" opacity=".7" strokeLinecap="round" />
      <path d="M6-70L40-222" stroke="#c8302b" strokeWidth="13" strokeLinecap="round" /><path d="M10-90L38-216" stroke="#fff" strokeWidth="3" opacity=".6" strokeDasharray="14 14" />
      </>}
    </svg>
  )
}

export function NaanPhoto() {
  const [bad, setBad] = useState(false)
  return bad || !photos.naan ? <Naan /> : <img className="naan-photo" src={photos.naan} alt="naan" onError={() => setBad(true)} />
}

export function PizzaSlice({ flip }) {
  return <img className="slice" src={photos.slice} alt="pizza slice" style={{ transform: flip ? 'scaleX(-1)' : undefined }} />
}

export function Spice({ k, size }) {
  const [bad, setBad] = useState(false)
  if (bad || !photos[k]) return <Bit k={k === 'pepper' ? 'clove' : k} size={size} />
  return <img className="spice" src={photos[k]} alt={k} style={{ width: size, height: size }} onError={() => setBad(true)} />
}

/* glass ke ooper ice cream, cream, chocolate, wafer aur cherry */
function Topping({ id, liquid }) {
  return (
    <g>
      <filter id={id + 't'} x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".08" numOctaves="4" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="7" result="d" /><feSpecularLighting in="n" surfaceScale="3" specularConstant=".6" specularExponent="14" lightingColor="#fff" result="s"><feDistantLight azimuth="225" elevation="45" /></feSpecularLighting><feComposite in="s" in2="d" operator="in" result="c" /><feComposite in="d" in2="c" operator="arithmetic" k2="1" k3=".6" /></filter>
      <radialGradient id={id + 'v'} cx="38%" cy="30%"><stop offset=".3" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#3a1500" stopOpacity=".35" /></radialGradient>
      <path d="M22-120L80-222L98-212L40-112Z" fill="#c8873a" /><path d="M36-134l22 13M48-156l22 13M60-178l22 13M72-200l20 12" stroke="#8a5218" strokeWidth="3" />
      <path d="M-30-90L-74-226" stroke="#c8302b" strokeWidth="12" strokeLinecap="round" />
      <g filter={`url(#${id}t)`}>
        {[[-48, -112, 46, liquid], [48, -112, 46, '#fbe7c0'], [0, -150, 50, '#f4a6b8']].map(([x, y, r, c]) => <g key={x}><circle cx={x} cy={y} r={r} fill={c} /><circle cx={x} cy={y} r={r} fill={`url(#${id}v)`} /></g>)}
        <path d="M-96-92q10-26 34-16q8-22 34-10q14-20 40-6q26-18 40 8q28-12 44 24z" fill="#fffaf0" />
        <path d="M-34-180q10-26 34-22q30 4 36 26q-14 20-20 4q-6 40-16 6q-8 28-16-2q-12 10-18-12z" fill="#4a2110" />
      </g>
      {[[-62,-130,'#e8485c',20],[-40,-100,'#7fbf3f',-40],[52,-134,'#4536a8',60],[70,-104,'#e8485c',-10],[-14,-138,'#fff',35],[18,-120,'#f5a623',-55],[30,-168,'#fff',15]].map(([x,y,c,r]) => <rect key={x} x={x} y={y} width="11" height="4" rx="2" fill={c} transform={`rotate(${r} ${x} ${y})`} />)}
      <path d="M4-204q2-18 20-24" stroke="#4f7d24" strokeWidth="3" fill="none" /><circle cy="-198" r="15" fill="#c4122f" /><circle cx="-5" cy="-203" r="4" fill="#fff" opacity=".7" />
      <path d="M-100-92H100" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity=".85" />
    </g>
  )
}
