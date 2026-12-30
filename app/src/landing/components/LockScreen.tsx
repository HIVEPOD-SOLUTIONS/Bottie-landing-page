import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { brandLogo } from '../content'
import { ease } from '../motion'
import { PhoneFrame } from './PhoneFrame'

const notes = [
  ['Daily Spark', 'Your orb is ready to collect.'],
  ['Mobile top-up', 'Ready for your approval.'],
  ['QQQ purchase', 'Bought. Your portfolio is updated.'],
  ['Netflix gift card', 'Paid. It is in your History.'],
]

/** Lock screen that keeps receiving Bluvfi notifications while it is on screen. */
export function LockScreen() {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { amount: 0.3 })
  const still = useReducedMotion()
  const [count, setCount] = useState(1)

  useEffect(() => {
    if (!seen || still) return
    const timer = setInterval(() => setCount((now) => now + 1), 2600)
    return () => clearInterval(timer)
  }, [seen, still])

  const total = still ? 3 : count
  const shown = Array.from({ length: Math.min(3, total) }, (_, i) => total - 1 - i)

  return (
    <div ref={ref}>
      <PhoneFrame tone="light" label="Lock screen with Bluvfi notifications, sample data">
        <div className="relative size-full overflow-hidden bg-cobalt text-white">
          <span aria-hidden className="absolute -right-24 top-64 size-80 -skew-y-12 bg-cobalt-deep" />
          <span aria-hidden className="absolute -left-20 bottom-[-60px] size-64 -skew-y-12 bg-cobalt-deep" />
          <p className="relative pt-20 text-center text-[84px] font-medium leading-none tracking-[-0.05em]">9:41</p>
          <ul className="relative mt-10 space-y-2.5 px-3">
            <AnimatePresence initial={false} mode="popLayout">
              {shown.map((id) => {
                const [title, body] = notes[id % notes.length]
                return (
                  <motion.li
                    key={id}
                    layout
                    initial={{ opacity: 0, y: -70, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.55, ease }}
                    className="flex items-center gap-3 rounded-[22px] bg-white p-3.5 text-ink shadow-card"
                  >
                    <img src={brandLogo} alt="" className="size-10 rounded-[10px]" />
                    <span>
                      <span className="block text-[15px] font-medium leading-tight">{title}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-mute">{body}</span>
                    </span>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ul>
        </div>
      </PhoneFrame>
    </div>
  )
}
