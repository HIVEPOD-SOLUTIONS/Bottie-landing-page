import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useState, type RefObject } from 'react'
import type { AppDemo } from './useAppDemo'

type Step = [wait: number, run: (act: AppDemo['act']) => void]

const tour: Step[] = [
  [1800, (act) => act.browse(true)],
  [2400, (act) => act.patch({ sheet: 'chat' })],
  [1000, (act) => act.type('Buy a $15 Netflix gift card')],
  [5000, (act) => act.pay(1)],
  [4600, (act) => act.openTab('History')],
  [3400, (act) => act.go('crypto')],
  [3200, (act) => act.go('spark')],
  [1800, (act) => act.collect()],
  [3600, (act) => act.reset()],
]

/** Plays through the app while it is on screen, until someone takes over. Spread `takeOver` on the phone's wrapper. */
export function useAutopilot(act: AppDemo['act'], ref: RefObject<HTMLElement | null>) {
  const [playing, setPlaying] = useState(true)
  const seen = useInView(ref, { amount: 0.4 })
  const still = useReducedMotion()

  useEffect(() => {
    if (!playing || !seen || still) return
    act.reset()
    let timer = 0
    let step = 0
    const next = () => {
      const [wait, run] = tour[step]
      timer = window.setTimeout(() => {
        run(act)
        step = (step + 1) % tour.length
        next()
      }, wait)
    }
    next()
    return () => clearTimeout(timer)
  }, [playing, seen, still, act])

  const stop = () => {
    if (!playing || still) return
    setPlaying(false)
    act.halt()
  }
  return { playing: playing && !still, takeOver: { onPointerDownCapture: stop, onFocusCapture: stop } }
}
