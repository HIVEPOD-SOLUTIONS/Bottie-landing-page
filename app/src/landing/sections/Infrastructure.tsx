import { useGSAP } from '@gsap/react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, useState } from 'react'
import { ease, Heading, Reveal, wrap } from '../components/ui'
import { integrations, setupItems } from '../content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const log = [
  ['Request', '402 Payment Required'],
  ['Approve', 'Confirmed by you'],
  ['Send', 'arcKit.send() in USDC'],
  ['Settle', 'Circle Gateway x402'],
  ['Record', 'Added to history'],
]

export function Infrastructure() {
  const [active, setActive] = useState(0)
  const [step, setStep] = useState(0)
  const root = useRef<HTMLElement>(null)
  const steps = useRef<HTMLOListElement>(null)
  const watching = useInView(steps, { amount: 0.5 })
  const still = useReducedMotion()

  useEffect(() => {
    if (!watching || still) return
    const timer = setInterval(() => setStep((now) => (now + 1) % log.length), 1300)
    return () => clearInterval(timer)
  }, [watching, still])

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          root.current,
          { clipPath: 'inset(0% 7% 0% 7% round 56px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'top 25%', scrub: 0.5 } },
        )
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="circle" className="bg-ink py-24 text-white sm:py-32">
      <div className={wrap}>
        <Heading
          title="Arc moves the USDC. Circle Gateway settles it."
          copy="Payments leave your Privy wallet through arcKit.send() on supported mainnets. You can fund it from a browser wallet or bridge in from another chain."
        />
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <Reveal className="rounded-[28px] bg-cobalt p-7 sm:p-10">
            <h3 className="text-[22px] font-medium tracking-[-0.02em]">One payment, start to finish</h3>
            <ol ref={steps} className="mt-6">
              {log.map(([name, detail], i) => (
                <li
                  key={name}
                  className={`relative grid grid-cols-[20px_88px_minmax(0,1fr)] items-center gap-3 px-4 py-[17px] text-[16px] transition-colors duration-300 max-sm:px-3 ${!still && i === step ? 'text-ink' : 'text-white'}`}
                >
                  {!still && i === step && <motion.span layoutId="log-mark" transition={{ type: 'spring', stiffness: 260, damping: 26 }} className="absolute inset-0 rounded-[14px] bg-sun" />}
                  <span aria-hidden className={`relative size-3 -skew-y-12 transition-colors ${!still && i === step ? 'bg-cobalt' : 'bg-sun'}`} />
                  <span className="relative font-medium">{name}</span>
                  <span className="relative">{detail}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1} className="flex min-h-[420px] flex-col rounded-[28px] border border-white/20 p-7 sm:p-10">
            <h3 id="setup" className="text-[22px] font-medium tracking-[-0.02em]">What it is built with</h3>
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Tech stack">
              {setupItems.map(([title], i) => (
                <button
                  key={title}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={`min-h-11 rounded-full px-4 text-[15px] font-medium transition-colors ${i === active ? 'bg-sun text-ink' : 'bg-white/10 hover:bg-white/20'}`}
                >
                  {title}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease }}
                className="mt-auto pt-10 text-[clamp(1.25rem,2vw,1.6rem)] leading-snug tracking-[-0.02em]"
              >
                {setupItems[active][1]}
              </motion.p>
            </AnimatePresence>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {integrations.map(([title, , copy], i) => (
            <li key={title}>
              <Reveal delay={(i % 3) * 0.08} className="border-t border-white/25 pt-5">
                <h3 className="text-[18px] font-medium tracking-[-0.02em]">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">{copy}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
