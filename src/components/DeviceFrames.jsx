import { memo } from 'react'
import { finishes, models } from '../studio'
import { DemoScreen } from './DemoScreen'

function Screen({ id, image, fit, glare, x, y, w, h, r = 0, top = 0 }) {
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
          <DemoScreen id={id} width={w} height={h} />}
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

function Laptop(props) {
  const { id, menu } = props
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
  const { w, h } = models[id]
  const tablet = id === 'ipad'
  const iphone = id === 'iphone'
  const inset = tablet ? 32 : 16
  const r = tablet ? 42 : id === 'galaxy' ? 17 : iphone ? 67 : 48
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
    {!tablet && <>
      {iphone && <rect x="150" y="27" width="114" height="33" rx="17" fill="#030303" />}
      <circle cx={iphone ? 246 : 207} cy="43" r={iphone ? 7 : 10} fill="#090910" />
      <circle cx={iphone ? 245 : 207} cy="42" r="3" fill="#171a2a" />
      {status && <g fill="white">
        <text x="69" y="50" fontSize="17" fontWeight="bold">9:41</text>
        <path d="M287 49v-4h3v4zm5 0v-7h3v7zm5 0v-10h3v10zm5 0V36h3v13zM310 40q9-8 18 0l-9 10Z" />
        <rect x="334" y="37" width="22" height="12" rx="3" stroke="white" strokeWidth="1.2" fill="none" />
        <rect x="336" y="39" width="18" height="8" rx="1.5" />
        <rect x="358" y="41" width="2" height="4" rx="1" />
        <rect x="146" y={h - 30} width="122" height="5" rx="3" />
      </g>}
    </>}
  </>
}

function Desktop(props) {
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
  const address = url ? url.replace(/^https?:\/\//, '').slice(0, 51) : props.image ? '' : 'altura.travel'
  return <>
    <defs><clipPath id="windowMask"><rect width={w} height={h} rx="23" /></clipPath></defs>
    <g clipPath="url(#windowMask)" fill={ink} fontSize="18">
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
