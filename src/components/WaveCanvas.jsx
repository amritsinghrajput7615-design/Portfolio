import { useEffect, useRef } from 'react'

export default function WaveCanvas() {
  const ref = useRef()

  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    let raf
    let t = 0

    const resize = () => {
      c.width = c.offsetWidth
      c.height = c.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height)
      for (let w = 0; w < 18; w++) {
        ctx.beginPath()
        ctx.strokeStyle = `rgba(${120 + w * 6}, ${40 + w * 3}, 255, ${0.06 + w * 0.012})`
        ctx.lineWidth = 1
        for (let x = 0; x <= c.width; x += 3) {
          const y =
            c.height * 0.5 +
            Math.sin((x / c.width) * Math.PI * 3 + t + w * 0.4) * (60 + w * 14) +
            Math.cos((x / c.width) * Math.PI * 2 + t * 0.7 + w * 0.2) * (30 + w * 6)
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
      t += 0.012
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 w-full h-full opacity-70"
    />
  )
}
