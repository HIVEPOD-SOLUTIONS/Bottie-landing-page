import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { ease } from '../motion'

/** Counts from zero the first time it is seen. The final value is in the markup from the start. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.8 })
  const still = useReducedMotion()

  useEffect(() => {
    if (!seen || still) return
    const controls = animate(0, value, {
      duration: 1.4,
      ease,
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = Math.round(latest).toLocaleString('en-US')
      },
    })
    return () => controls.stop()
  }, [seen, still, value])

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString('en-US')}
    </span>
  )
}
