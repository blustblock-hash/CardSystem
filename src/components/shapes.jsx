export function BlobShape({ color = 'white', opacity = 0.18, size = 320 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 300 300"
      style={{ position: 'absolute', right: -60, top: -60, opacity, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <path
        d="M155 30 C220 10 290 50 285 120 C280 190 220 240 155 250 C90 260 20 210 15 140 C10 70 90 50 155 30Z"
        fill={color}
      />
    </svg>
  )
}

export function WaveShape({ color = 'white', opacity = 0.18, size = 320 }) {
  return (
    <svg
      width={size}
      height={size * 0.5}
      viewBox="0 0 320 160"
      style={{ position: 'absolute', right: -20, bottom: 0, opacity, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <path
        d="M0 80 C60 40 100 120 160 80 C220 40 260 120 320 80 L320 160 L0 160Z"
        fill={color}
      />
      <path
        d="M0 110 C50 80 110 140 170 110 C230 80 270 140 320 110 L320 160 L0 160Z"
        fill={color}
        opacity={0.5}
      />
    </svg>
  )
}

export function TriangleShape({ color = 'white', opacity = 0.18, size = 280 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 280 280"
      style={{ position: 'absolute', right: -40, top: -40, opacity, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <polygon points="280,0 280,280 0,280" fill={color} />
    </svg>
  )
}

export function ArchShape({ color = 'white', opacity = 0.18, size = 300 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 300 300"
      style={{ position: 'absolute', right: -50, top: -50, opacity, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <path
        d="M150 0 C230 0 300 70 300 150 C300 230 230 300 150 300 L300 300 L300 0Z"
        fill={color}
      />
    </svg>
  )
}

export function DecorativeShape({ shape, color = 'white', opacity = 0.18 }) {
  switch (shape) {
    case 'blob': return <BlobShape color={color} opacity={opacity} />
    case 'wave': return <WaveShape color={color} opacity={opacity} />
    case 'triangle': return <TriangleShape color={color} opacity={opacity} />
    case 'arch': return <ArchShape color={color} opacity={opacity} />
    default: return null
  }
}
