import { memo } from 'react'
import { finishes, models } from '../studio'
import { DemoScreen } from './DemoScreen'

function Screen({ id, image, demo, fit, glare, x, y, w, h, r = 0, top = 0 }) {
  const align = { cover: 'xMidYMin slice', center: 'xMidYMid slice', bottom: 'xMidYMax slice', contain: 'xMidYMid meet', stretch: 'none' }
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={id + 'clip'}><rect width={w} height={h} rx={r} /></clipPath>
        <linearGradient id={id + 'gloss'} x2="1" y2=".45">
          <stop stopColor="white" stopOpacity=".27" />
          <stop offset=".45" stopColor="white" stopOpacity=".09" />
          <stop offset=".451" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}clip)`}>
        <rect width={w} height={h} fill="#09090a" />
        {image ? <image href={image} y={top} width={w} height={h - top} preserveAspectRatio={align[fit]} /> :
          <DemoScreen id={id} demo={demo} width={w} height={h} />}
        {glare && <rect width={w} height={h} fill={`url(#${id}gloss)`} />}
      </g>
    </g>
  )
}

function Metal({ id, finish }) {
  const [, light, dark] = finishes[finish]
  const surface = [
    [0, dark], [.01, light], [.02, dark], [.04, '#ffffff'], [.065, dark],
    [.11, light], [.46, light], [.7, light], [.89, light], [.935, dark],
    [.96, '#ffffff'], [.98, dark], [.99, light], [1, dark],
  ]
  return (
    <defs>
      <linearGradient id={id + 'edge'} x2="0" y2="1">
        {surface.map(([offset, color]) => <stop key={offset} offset={offset} stopColor={color} />)}
      </linearGradient>
      <linearGradient id={id + 'base'}>
        {surface.map(([offset, color]) => <stop key={offset} offset={offset} stopColor={color} />)}
      </linearGradient>
      <linearGradient id={id + 'bevel'} x2="0" y2="1">
        <stop stopColor="#fff" stopOpacity=".8" />
        <stop offset=".16" stopColor="#000" stopOpacity="0" />
        <stop offset=".62" stopColor="#000" stopOpacity=".12" />
        <stop offset=".82" stopColor="#000" stopOpacity=".45" />
        <stop offset="1" stopColor="#000" stopOpacity=".8" />
      </linearGradient>
    </defs>
  )
}

function WindowsLaptop(props) {
  const { id } = props
  const think = id === 'thinkpad'
  const surface = id === 'surface'
  const bottom = models[id].h - (think ? 40 : 26)
  const side = surface ? 44 : 38
  const bezel = think ? 24 : surface ? 21 : 12
  const top = think ? 41 : surface ? 30 : 23
  const radius = think ? 11 : surface ? 29 : 16
  const base = think ? 'M2 0H1398L1380 29H20Z' : 'M1 0H1399Q1394 23 1351 23H49Q6 23 1 0Z'
  return <>
    <rect x={side} y="9" width={1400 - 2 * side} height={bottom - 6} rx={radius} fill="#141417" stroke={`url(#${id}edge)`} strokeWidth="5" />
    {think && <path d="M600 10Q611 0 624 0H776Q789 0 800 10Z" fill="#222226" />}
    <circle cx="700" cy={top / 2 + 4} r={think ? 7 : 4} fill="#090911" stroke="#414144" strokeWidth="2" />
    <circle cx="701" cy={top / 2 + 3} r="2" fill="#3f4976" />
    <Screen {...props} x={side + bezel} y={top} w={1400 - 2 * (side + bezel)} h={bottom - top - (think ? 50 : 25)} r={surface ? 14 : 3} />
    {think && <g fontSize="19" fill="#c9c9cb" fontWeight="bold">
      <text x="70" y={bottom - 15}>Lenovo</text>
      <text x="1290" y={bottom - 15}>X1</text>
      <circle cx="1324" cy={bottom - 28} r="3" fill="#ed424a" />
    </g>}
    <g transform={`translate(0 ${bottom})`}>
      <path d={base} fill={`url(#${id}base)`} />
      <path d={base} fill={`url(#${id}bevel)`} />
      {think && <path d={base} fill="#0e0e12" opacity=".81" />}
      {surface && <path d="M625 0h150l-10 6H635Z" fill="#0005" />}
      <path d="M112 0h96m984 0h96" stroke="#111114" strokeWidth="7" />
    </g>
  </>
}

function Laptop(props) {
  const { id, menu } = props
  if (id !== 'pro' && id !== 'air') return <WindowsLaptop {...props} />
  const air = id === 'air'
  const bottom = air ? 807 : 812
  const inset = air ? 14 : 18
  const bar = menu ? 33 : 0
  const base = air ? 'M1 0h1398v5q0 13-38 13H39Q1 18 1 5Z' : 'M1 0h1398v11q0 20-40 20H41Q1 31 1 11Z'
  return <>
    <rect x="68" y="1" width="1264" height={bottom} rx="32" fill={`url(#${id}edge)`} stroke="#55545c" strokeWidth="2" />
    <rect x="71" y="4" width="1258" height={bottom - 2} rx="29" fill="#09090b" stroke="#252429" strokeWidth="2.5" />
    {menu && <g fill="white" fontSize="14" fontWeight="500">
      <rect x="86" y={inset} width="1228" height="40" rx="13" fill="#252631" />
      <text x="112" y={inset + 22} xmlSpace="preserve">Finder     File     Edit     View     Go     Window     Help</text>
      <text x="1267" y={inset + 22} textAnchor="end">100%　　 Mon  9:41 AM</text>
    </g>}
    <Screen {...props} x={68 + inset} y={inset + bar} w={1264 - inset * 2} h={bottom - inset - 33 - bar} r={menu ? 2 : 15} top={menu ? 0 : 28} />
    <path d={`M616 ${inset - 1}h168q-9 0-9 8v11q0 11-11 11H636q-11 0-11-11v-11q0-8-9-8Z`} fill="#09090b" />
    <circle cx="700" cy={inset + 12} r="4.5" fill="#151620" stroke="#22252c" />
    <circle cx="701" cy={inset + 11} r="1.6" fill="#33395a" />
    <g transform={`translate(0 ${bottom})`}>
      <path d={base} fill={`url(#${id}base)`} stroke="#333337" strokeWidth="1.5" />
      <path d={base} fill={`url(#${id}bevel)`} />
      <path d="M591 0h218q-4 11-21 11H612Q595 11 591 0Z" fill="#000" opacity=".32" />
      <path d="M591 1h218" stroke="#3b3940" strokeWidth="2" />
      <path d="M99 0h94l-7 5h-80zm1108 0h94l-7 5h-80z" transform={`translate(0 ${air ? 18 : 31})`} fill="#19191d" />
    </g>
  </>
}

function TabletOrPhone(props) {
  const { id, status } = props
  const statusColor = !props.image && props.demo === 'sound' ? '#211d1a' : 'white'
  const { w, h } = models[id]
  const tablet = models[id].type === 'tablet'
  const island = id === 'iphone' || id === 'max'
  const inset = { ipad: 32, ipadAir: 45, ipadMini: 57, tab: 24, max: 13, mini: 21, ultra: 14, oneplus: 12 }[id] ?? 16
  const r = { ipad: 42, ipadAir: 52, ipadMini: 65, tab: 29, galaxy: 17, ultra: 35, mini: 59, max: 72, iphone: 67, oneplus: 56 }[id] ?? 48
  const edge = `url(#${id}edge)`
  return <>
    {!tablet && [146, 217, 300].map((y, index) =>
      <rect key={y} y={y} x="1" width="9" height={index ? 66 : 37} rx="4" fill={edge} stroke="#312d30" />)}
    <rect x={w - 9} y="247" width="8" height="98" rx="4" fill={edge} stroke="#312d30" />
    <rect x="5" y="1.5" width={w - 10} height={h - 3} rx={r} fill={edge} stroke="#444047" strokeWidth="2.5" />
    <rect x="8" y="4.5" width={w - 16} height={h - 9} rx={r - 3} stroke="#090909" strokeWidth="2" fill="#111113" />
    <rect x="10" y="7" width={w - 20} height={h - 14} rx={r - 5} stroke="#28282b" strokeWidth="2" fill="#030304" />
    <Screen {...props} x={inset + 4} y={inset} w={w - inset * 2 - 8} h={h - inset * 2} r={Math.max(5, r - inset + 1)}
      top={!tablet && status ? 52 : 0} />
    {tablet && <>
      {id === 'tab' && <rect x="783" y="581" width="26" height="118" rx="10" fill="#030304" />}
      <circle cx={w - inset / 2 - 3} cy={h / 2} r="6" fill="#191927" stroke="#353641" />
      {id === 'tab' && <circle cx="805" cy="665" r="5" fill="#232332" />}
    </>}
    {!tablet && <>
      {island && <rect x={id === 'max' ? 155 : 150} y="27" width={id === 'max' ? 104 : 114} height="33" rx="17" fill="#030303" />}
      {id === 'mini' && <path d="M119 20h176q-10 0-10 10v9q0 17-17 17H146q-17 0-17-17v-9q0-10-10-10Z" fill="#030304" />}
      <circle cx={island ? 246 : 207} cy="43" r={island ? 7 : 10} fill="#090910" />
      <circle cx={island ? 245 : 207} cy="42" r="3" fill="#171a2a" />
      {status && <g fill={statusColor}>
        <text x="69" y="50" fontSize="17" fontWeight="bold">9:41</text>
        <path d="M287 49v-4h3v4zm5 0v-7h3v7zm5 0v-10h3v10zm5 0V36h3v13zM310 40q9-8 18 0l-9 10Z" />
        <rect x="334" y="37" width="22" height="12" rx="3" stroke={statusColor} strokeWidth="1.2" fill="none" />
        <rect x="336" y="39" width="18" height="8" rx="1.5" />
        <rect x="358" y="41" width="2" height="4" rx="1" />
        <rect x="146" y={h - 30} width="122" height="5" rx="3" />
      </g>}
    </>}
  </>
}

function Desktop(props) {
  const { id, finish } = props
  const edge = `url(#${id}edge)`
  const base = `url(#${id}base)`
  if (id === 'imac') return <>
    <path d="M526 885H874L890 1122L946 1156V1166H454V1156L510 1122Z" fill={edge} />
    <path d="M526 885H874L890 1122H510Z" fill="#0003" />
    <rect x="2" y="2" width="1396" height="960" rx="37" fill={finishes[finish][1]} stroke={base} strokeWidth="4" />
    <path d="M4 842V39Q4 4 39 4H1361Q1396 4 1396 39V842Z" fill="#f9f9f9" />
    <circle cx="700" cy="21" r="7" fill="#1b1b22" />
    <Screen {...props} x={39} y={40} w={1322} h={744} />
  </>
  if (id === 'dell' || id === 'lg') {
    const wide = id === 'lg'
    const bottom = wide ? 625 : 817
    return <>
      {wide ? <g fill="#212125" stroke={base} strokeWidth="4">
        <rect x="652" y="583" width="96" height="206" />
        <path d="M290 851Q700 660 1110 851H1049Q700 738 351 851Z" />
      </g> : <>
        <rect x="617" y="799" width="166" height="224" fill={edge} />
        <rect x="676" y="886" width="48" height="83" rx="24" fill="#28282e" />
        <path d="M474 994H926L1012 1044V1056H388V1044Z" fill={base} />
        <path d="M388 1044H1012V1056H388Z" fill="#0005" />
      </>}
      <rect x="2" y="2" width="1396" height={bottom} rx="12" fill="#1b1b20" stroke={base} strokeWidth="4" />
      <Screen {...props} x={14} y={14} w={1372} h={bottom - 48} r={3} />
      <text x="700" y={bottom - 10} textAnchor="middle" fill="#dddde2" fontSize="18" fontWeight="bold">{wide ? 'LG' : 'DELL'}</text>
      <circle cx="1365" cy={bottom - 16} r="3" fill="white" />
    </>
  }
  return <>
    <path d="M543 769h314l15 215 48 41v10H480v-10l48-41Z" fill="url(#displayedge)" />
    <path d="M543 769h314l15 215H528Z" fill="#111" opacity=".18" />
    <rect y="1" x="1" width="1398" height="814" rx="26" fill="#101012" stroke="url(#displaybase)" strokeWidth="5" />
    <Screen {...props} x={32} y={32} w={1336} h={751} />
  </>
}

function Browser(props) {
  const { id, darkBrowser, url } = props
  const { w, h } = models[id]
  const chrome = id === 'chrome'
  const arc = id === 'arc'
  const left = arc ? 78 : 0
  const bar = chrome ? 100 : arc ? 12 : 66
  const start = chrome ? 52 : 14
  const ink = darkBrowser ? '#dfdfee' : '#535363'
  const fill = darkBrowser ? '#393941' : '#ffffff'
  const demoAddress = { sound: 'forma.example', cabin: 'still.example', alpine: 'altura.travel' }
  const address = url ? url.replace(/^https?:\/\//, '').slice(0, 51) : props.image ? '' : demoAddress[props.demo]
  return <>
    <defs><clipPath id={id + 'windowMask'}><rect width={w} height={h} rx="23" /></clipPath></defs>
    <g clipPath={`url(#${id}windowMask)`} fill={ink} fontSize="18">
      <rect width={w} height={h} fill={darkBrowser ? '#24242a' : arc ? '#c9d5ef' : '#e8e8ee'} />
      {['#ff5d55', '#ffc02f', '#27c640'].map((color, i) =>
        <circle key={color} fill={color} cx={arc ? 18 + 20 * i : 28 + 26 * i} cy={chrome ? 25 : 32} r={arc ? 7 : 8.5} />)}
      {arc ? <g fontSize="28" textAnchor="middle">
        <text x="39" y="107">←</text><text x="39" y="158">↻</text><text x="39" y="211">+</text>
      </g> : <>
        {chrome && <>
          <rect x="112" y="10" width="282" height="62" rx="16" fill={fill} />
          <text x="138" y="36">{address.slice(0, 21)}</text>
          <text x="366" y="36">×　　 +</text>
          <rect y="47" width={w} height="56" fill={fill} />
        </>}
        <text x={chrome ? 28 : 134} y={start + 27} fontSize="24">‹　 ›　　 ↻</text>
        <rect x={chrome ? 172 : 375} y={start} width={chrome ? 1100 : 650} height="38" rx={chrome ? 20 : 11} fill={chrome ? (darkBrowser ? '#222328' : '#f1f1f5') : fill} />
        <text x={chrome ? 197 : 700} textAnchor={chrome ? 'start' : 'middle'} y={start + 25}>{address}</text>
        <text x="1312" y={start + 26} fontSize="23">＋　⋮</text>
      </>}
      <Screen {...props} x={left} y={bar} w={w - left - (arc ? 12 : 0)} h={h - bar - (arc ? 12 : 0)} r={arc ? 14 : 0} />
    </g>
  </>
}

const frame = { laptop: Laptop, phone: TabletOrPhone, tablet: TabletOrPhone, browser: Browser, desktop: Desktop }

export const DeviceFrame = memo(function DeviceFrame(props) {
  const { type, w, h } = models[props.id]
  const Hardware = frame[type]
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" style={{ display: 'block' }} fontFamily="Arial, sans-serif">
      <Metal id={props.id} finish={props.finish} />
      <Hardware {...props} />
    </svg>
  )
})
