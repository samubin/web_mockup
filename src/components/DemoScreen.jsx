import alpine from '../assets/alpine.webp'
import cabin from '../assets/cabin.webp'
import sound from '../assets/sound.webp'

function Showcase({ product, portrait, w, h }) {
  const ink = product ? '#211d1a' : '#fff'
  const margin = portrait ? 30 : 72
  const imageWidth = Math.max(w, h * 16 / 9)
  return <g fill={ink}>
    <image href={product ? sound : cabin} width={imageWidth} height={h}
      x={(w - imageWidth) * (portrait ? 0.76 : 0.5)} preserveAspectRatio="xMidYMid slice" />
    {product && portrait && <rect y={h * 0.7} width={w} height={h * 0.3} fill="#fff9f1" />}
    <g transform={`translate(${margin} ${portrait ? 86 : 74})`}>
      <text fontSize={portrait ? 28 : 37} fontWeight="bold" letterSpacing="-1.5">{product ? 'Forma®' : 'STILL /'}</text>
      {portrait ? <path d="M302 -12h27m-27 9h27" stroke={ink} strokeWidth="2" /> :
        <g fontSize="21" textAnchor="end">
          <text x="840">{product ? 'Headphones' : 'Projects'}</text>
          <text x="983">{product ? 'Our story' : 'Studio'}</text>
          <text x="1136">{product ? 'Bag (0)' : 'Contact'}</text>
        </g>}
    </g>
    {product ? <g transform={`translate(${margin} ${portrait ? h * 0.81 : h * 0.45})`}>
      <text fontSize={portrait ? 50 : 132} fontWeight="bold" letterSpacing={portrait ? -3 : -8}>
        Pure<tspan x={portrait ? 116 : 0} dy={portrait ? 0 : 115}>sound.</tspan>
      </text>
      <g transform={portrait ? 'translate(0 18) scale(.64)' : 'translate(0 169)'}>
        <rect width="206" height="58" rx="29" />
        <text x="30" y="37" fill="white" fontSize="21">Shop now　→</text>
      </g>
    </g> : <g transform={`translate(${margin} ${h * 0.83})`}>
      <text y={portrait ? -63 : -137} letterSpacing="3" fontSize={portrait ? 11 : 17}>01　 /　 RESIDENTIAL</text>
      <text fontFamily="Georgia, serif" fontSize={portrait ? 63 : 130} letterSpacing="-3">Still House</text>
    </g>}
  </g>
}

function Brand() {
  return <g fill="white">
    <path d="M0 31 19 0l6 10-13 21H0Zm18 0 13-21 13 21H18Z" />
    <text x="54" y="29" fontSize="34" fontWeight="bold" letterSpacing="-1.7">Altura</text>
  </g>
}

// The demo behaves like a responsive website, with the same landscape on every screen.
export function DemoScreen({ id, demo, width, height }) {
  const portrait = width < height
  const unit = width / (portrait ? 390 : 1280)
  const h = height / unit
  const w = width / unit
  if (demo === 'sound' || demo === 'cabin') {
    return <g transform={`scale(${unit})`}><Showcase product={demo === 'sound'} portrait={portrait} w={w} h={h} /></g>
  }
  const imageWidth = Math.max(w, h * 1.777)
  const left = portrait ? 29 : 81
  const y = portrait ? h * 0.57 : h * 0.456
  const headlineScale = portrait ? 0.54 : Math.min(1, h / 665)
  return (
    <g transform={`scale(${unit})`} fontFamily="Arial, sans-serif" fill="#fff">
      <defs>
        <linearGradient id={id + 'shade'} x2={portrait ? 0 : 1} y2={portrait ? 1 : 0}>
          <stop stopColor="#0b1632" stopOpacity={portrait ? 0.28 : 0.42} />
          <stop offset={portrait ? 0.28 : 0.66} stopColor="#182345" stopOpacity="0" />
          <stop offset="1" stopColor="#051632" stopOpacity={portrait ? 0.76 : 0} />
        </linearGradient>
        <linearGradient id={id + 'edges'} x2="0" y2="1">
          <stop stopColor="#0d1839" stopOpacity=".45" />
          <stop offset=".25" stopColor="#0d1839" stopOpacity="0" />
          <stop offset=".8" stopColor="#0d1839" stopOpacity=".08" />
          <stop offset="1" stopColor="#031028" stopOpacity=".55" />
        </linearGradient>
      </defs>
      <image href={alpine} x={portrait ? w * 0.61 - imageWidth * 0.685 : (w - imageWidth) / 2}
        width={imageWidth} height={h} preserveAspectRatio="xMidYMin slice" />
      <rect width={w} height={h} fill={`url(#${id}shade)`} />
      <rect width={w} height={h} fill={`url(#${id}edges)`} />
      <g transform={portrait ? 'translate(29 72) scale(.7)' : 'translate(81 47)'}>
        <Brand />
      </g>
      {portrait ? (
        <path d="M333 78h27m-27 9h27" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      ) : (
        <g fontSize="19" textAnchor="middle">
          <text x="490" y="71">Destinations</text>
          <text x="647" y="71">Experiences</text>
          <text x="772" y="71">About</text>
          <rect x="1042" y="37" width="157" height="53" rx="27" fill="none" stroke="#ffffffbb" strokeWidth="1.5" />
          <text x="1120" y="70">Get in touch</text>
        </g>
      )}
      <g transform={`translate(${left} ${y}) scale(${headlineScale})`}>
        <g fontFamily="Georgia, 'Times New Roman', serif" fontSize="120" letterSpacing="-5">
          <text>Beyond the</text>
          <text y="115" fontStyle="italic" letterSpacing="-4">ordinary.</text>
        </g>
        <g transform={`translate(2 171) scale(${portrait ? 1.14 : 1})`}>
          <rect width="218" height="62" rx="31" fill="white" />
          <text x="31" y="38" fontSize="20" fontWeight="500" fill="#132038">Explore trips</text>
          <path d="M165 31h21m-9-9 9 9-9 9" fill="none" stroke="#132038" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      <g transform={`translate(${left} ${h - (portrait ? 66 : 61)}) scale(${portrait ? 0.69 : 1})`} fontSize="18">
        <text y="6">01</text>
        <rect x="39" y="-1" width="122" height="2" fill="#ffffff66" />
        <rect x="39" y="-1" width="37" height="2" />
        <text x="179" y="6" opacity=".8">04</text>
      </g>
    </g>
  )
}
