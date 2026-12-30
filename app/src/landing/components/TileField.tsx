import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'

const GAP = 24

/** Rippling field built from the slanted tile in the logo. Fades out behind centred text. */
export function TileField({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const still = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    let width = 0
    let height = 0
    let frame = 0
    let last = 0
    let visible = true

    const draw = (time: number) => {
      const t = time / 1000
      ctx.clearRect(0, 0, width, height)
      for (let col = 0; col * GAP < width + GAP; col++) {
        for (let row = 0; row * GAP < height + GAP; row++) {
          const x = col * GAP
          const y = row * GAP
          // 0 in the middle of the canvas, 1 at the left and right edges
          const edge = Math.min(1, Math.max(0, (Math.abs(x / width - 0.5) * 2 - 0.42) / 0.5))
          if (edge === 0) continue
          const wave = Math.sin(x * 0.009 + t * 0.7) + Math.sin(y * 0.013 - t * 0.5) + Math.sin((x + y) * 0.007 + t * 0.35)
          const size = Math.max(0, (wave + 1.4) / 4.4) * edge * GAP * 0.86
          if (size < 1) continue
          const sun = (col * 7 + row * 13) % 29 === 0
          ctx.fillStyle = sun ? '#ffcc00' : '#0b0be0'
          ctx.globalAlpha = sun ? 1 : 0.25 + 0.65 * (size / GAP)
          const slant = size * 0.38
          ctx.beginPath()
          ctx.moveTo(x, y + slant)
          ctx.lineTo(x + size, y)
          ctx.lineTo(x + size, y + size)
          ctx.lineTo(x, y + size + slant)
          ctx.fill()
        }
      }
    }

    const loop = (time: number) => {
      if (visible && time - last > 33) {
        last = time
        draw(time)
      }
      frame = requestAnimationFrame(loop)
    }

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, window.devicePixelRatio || 1)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw(last)
    })
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    resize.observe(canvas)
    seen.observe(canvas)
    if (!still) frame = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      seen.disconnect()
    }
  }, [still])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 size-full ${className}`} />
}
