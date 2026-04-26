import { useState } from 'react'

export default function Hex({ label, color, bg }) {
  const [hov, setHov] = useState(false)

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: 90,
        height: 104,
        clipPath: 'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)',
        background: hov ? `linear-gradient(135deg,${color}33,${bg})` : bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        transform: hov ? 'scale(1.12) translateY(-4px)' : 'scale(1)',
        boxShadow: hov ? `0 0 24px ${color}44` : 'none',
      }}
    >
      <span
        style={{
          fontSize: 11,
          fontWeight: 700,
          color,
          textAlign: 'center',
          letterSpacing: '0.04em',
          lineHeight: 1.2,
          padding: '0 6px',
        }}
      >
        {label}
      </span>
    </div>
  )
}
