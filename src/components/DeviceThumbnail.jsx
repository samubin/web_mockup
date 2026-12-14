import { useId } from 'react'

export function DeviceThumbnail({ type }) {
  const id = useId()
  const screen = `url(#${id})`
  const rim = '#34353a'
  const metal = `url(#${id}-metal)`
  const phone = (
    <g>
      <rect x="24" y="1.5" width="24" height="47" rx="6" fill="#161619" stroke="#63646a" strokeWidth="1.2" />
      <rect x="25.6" y="3" width="20.8" height="44" rx="4.8" fill={screen} />
      <rect x="32" y="4.2" width="8" height="2" rx="1" fill="#171719" />
    </g>
  )
  const laptop = (
    <g>
      <rect x="6" y="5" width="60" height="38" rx="3.2" fill="#17171a" stroke="#636469" strokeWidth=".8" />
      <rect x="7.85" y="6.85" width="56.3" height="33.3" rx="1.3" fill={screen} />
      <path d="M31.5 6h9v1.6q0 .8-.8.8h-7.4q-.8 0-.8-.8Z" fill="#151519" />
      <path d="M.5 42h71v1.2q0 2.5-5 2.5h-61q-5 0-5-2.5Z" fill={metal} stroke="#7f8086" strokeWidth=".45" />
      <path d="M31 42h10q0 1.2-2 1.2h-6q-2 0-2-1.2Z" fill="#74757b" />
    </g>
  )
  return (
    <svg width="66" height="44" viewBox="0 0 72 50" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2=".8" y2="1">
          <stop stopColor="#f9fafc" />
          <stop offset=".43" stopColor="#d3d6dd" />
          <stop offset=".435" stopColor="#c0c4ce" />
          <stop offset="1" stopColor="#8e94a1" />
        </linearGradient>
        <linearGradient id={id + '-metal'} x2="0" y2="1">
          <stop stopColor="#888994" />
          <stop offset=".43" stopColor="#e3e4e7" />
          <stop offset="1" stopColor="#666770" />
        </linearGradient>
      </defs>
      {type === 'multi' && <>
        <g transform="translate(0 3) scale(.9)">{laptop}</g>
        <g transform="translate(35 13) scale(.73)">{phone}</g>
      </>}
      {type === 'laptop' && laptop}
      {type === 'phone' && phone}
      {type === 'desktop' && <>
        <path d="M29 34h14l1 11 3 2v1H25v-1l3-2Z" fill={metal} />
        <rect x="6" y="2" width="60" height="36" rx="2.5" fill="#141416" stroke="#888990" strokeWidth=".65" />
        <rect x="7.85" y="3.85" width="56.3" height="32.3" rx=".8" fill={screen} />
      </>}
      {type === 'tablet' && <>
        <rect x="17" y="1.5" width="38" height="47" rx="4" fill="#101012" stroke={rim} />
        <rect x="19" y="3.5" width="34" height="43" rx="2.4" fill={screen} />
      </>}
      {type === 'browser' && <>
        <rect x="5" y="5" width="62" height="40" rx="3" fill={screen} stroke="#9195a1" strokeWidth=".8" />
        <path d="M5 13V8q0-3 3-3h56q3 0 3 3v5Z" fill="#f8f9fc" stroke="#a0a3ae" strokeWidth=".65" />
        {[10,14,18].map(x => <circle key={x} cx={x} cy="9" r="1.2" fill="#8c909b" />)}
        <rect x="25" y="7.3" width="25" height="3.4" rx="1.5" fill="#d4d6de" />
      </>}
    </svg>
  )
}
