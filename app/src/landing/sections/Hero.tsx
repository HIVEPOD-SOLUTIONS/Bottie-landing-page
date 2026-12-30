import { useGSAP } from '@gsap/react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Fragment, useRef } from 'react'
import { AppPhone } from '../app/AppPhone'
import { useAppDemo } from '../app/useAppDemo'
import { useAutopilot } from '../app/useAutopilot'
import { CountUp } from '../components/CountUp'
import { LogoMarquee } from '../components/LogoMarquee'
import { TileField } from '../components/TileField'
import { ButtonLink, Check, ease, Monogram, wrap } from '../components/ui'
import { playStore } from '../content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
})

const title = 'Say what you need. Tap to pay.'

const bills = [
  ['Netflix', 'Gift card'],
  ['Airbnb', 'Gift card'],
  ['Mobile top-up', 'Airtime and data'],
  ['Travel eSIM', 'Data plan'],
]

const history = [
  ['Netflix gift card', 'Approved in chat'],
  ['QQQ', 'Added to your portfolio'],
  ['Mobile top-up', 'Asked for by voice'],
]

const facts = [
  [10000, '+', 'gift cards, top-ups and eSIMs'],
  [180, '', 'countries covered'],
  [7, '', 'networks to buy USDC on'],
] as const

export function Hero() {
  const stage = useRef<HTMLDivElement>(null)
  const phone = useRef<HTMLDivElement>(null)
  const demo = useAppDemo()
  const { playing, takeOver } = useAutopilot(demo.act, phone)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-rise]', { y: 240, rotateX: 48, scale: 0.85, duration: 1.5, delay: 0.35, ease: 'power3.out' })
      })
      // The phone leans towards the cursor.
      mm.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
        const turnY = gsap.quickTo('[data-tilt]', 'rotationY', { duration: 0.8, ease: 'power3' })
        const turnX = gsap.quickTo('[data-tilt]', 'rotationX', { duration: 0.8, ease: 'power3' })
        const lean = (event: PointerEvent) => {
          turnY((event.clientX / window.innerWidth - 0.5) * 22)
          turnX((0.5 - event.clientY / window.innerHeight) * 12)
        }
        window.addEventListener('pointermove', lean)
        return () => window.removeEventListener('pointermove', lean)
      })
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: stage.current, start: 'top 85%', end: 'top 20%', scrub: 0.8 },
        })
        timeline
          .from('[data-panel=left]', { x: 210, rotate: 5, ease: 'none' }, 0)
          .from('[data-panel=right]', { x: -210, rotate: -5, ease: 'none' }, 0)
          .from('[data-panel=voice]', { y: 90, ease: 'none' }, 0)
      })
    },
    { scope: stage },
  )

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[820px] [mask-image:linear-gradient(#000_65%,transparent)]">
        <TileField className="max-sm:opacity-20" />
      </div>
      <div className={`${wrap} relative pt-16 text-center sm:pt-24`}>
        <h1 className="mx-auto max-w-[15ch] text-balance text-[clamp(2.75rem,7vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.05em]">
          {title.split(' ').map((word, i) => (
            <Fragment key={i}>
              <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '115%', rotate: 8 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.05 + i * 0.06 }}
                >
                  {word}
                </motion.span>
              </span>{' '}
            </Fragment>
          ))}
        </h1>
        <motion.p {...rise(0.4)} className="mx-auto mt-6 max-w-[46ch] text-pretty text-[18px] leading-relaxed text-mute">
          Bluvfi is an AI money assistant for your phone. Ask for a gift card, a mobile top-up, an eSIM or a stock. Nothing moves
          until you approve it.
        </motion.p>
        <motion.div {...rise(0.5)} className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={playStore}>Get it on Google Play</ButtonLink>
          <ButtonLink href="#waitlist" tone="light">
            Join waitlist
          </ButtonLink>
        </motion.div>

        <div ref={stage} className="relative mt-14 flex justify-center text-left sm:mt-16 [perspective:1500px]">
          <div data-panel="left" className="absolute left-0 top-24 hidden w-[330px] rounded-[24px] bg-white p-6 shadow-card ring-1 ring-line lg:block">
            <h2 className="text-[19px] font-medium tracking-[-0.02em]">Bills</h2>
            <ul className="mt-4 space-y-4">
              {bills.map(([name, group]) => (
                <li key={name} className="flex items-center gap-3 text-[15px]">
                  <Monogram name={name} />
                  <span className="flex-1">
                    <span className="block font-medium leading-tight">{name}</span>
                    <span className="text-[13px] text-mute">{group}</span>
                  </span>
                  <span className="rounded-full bg-tint px-3 py-1 text-[13px] font-medium text-cobalt">Buy</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-rise ref={phone} {...takeOver} className="relative z-10 [transform-style:preserve-3d]">
            <div data-tilt>
              <AppPhone demo={demo} label="Bluvfi app demo, sample data" />
            </div>
          </div>

          <div data-panel="right" className="absolute right-0 top-16 hidden w-[330px] rounded-[24px] bg-cobalt p-6 text-white shadow-float lg:block">
            <h2 className="text-[19px] font-medium tracking-[-0.02em]">History</h2>
            <ul className="mt-4 divide-y divide-white/25">
              {history.map(([name, note]) => (
                <li key={name} className="flex items-center justify-between py-3 text-[15px]">
                  <span>
                    <span className="block font-medium leading-tight">{name}</span>
                    <span className="text-[13px] opacity-85">{note}</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-[13px] text-sun">
                    <Check className="size-3.5" /> Settled
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div data-panel="voice" className="absolute right-0 top-[400px] hidden w-[290px] items-center gap-4 rounded-[24px] bg-sun p-5 shadow-card lg:flex">
            <span className="flex h-9 items-center gap-[3px]" aria-hidden>
              {[12, 24, 34, 18, 28, 14].map((h, i) => (
                <motion.span
                  key={i}
                  className="w-1 rounded-full bg-ink"
                  style={{ height: h }}
                  animate={{ scaleY: [1, 0.4, 1] }}
                  transition={{ repeat: Infinity, duration: 1, delay: i * 0.11 }}
                />
              ))}
            </span>
            <p className="text-[15px] font-medium leading-snug">“Top up my phone with $10”</p>
          </div>
        </div>
        <p className="mt-5 text-[13px] text-mute">{playing ? 'Playing by itself. Tap the phone to take over. Sample data.' : 'It is yours. Tap around. Sample data.'}</p>
      </div>

      <div className="mt-16 border-y border-line bg-white">
        <dl className={`${wrap} grid gap-8 py-12 sm:grid-cols-3`}>
          {facts.map(([value, suffix, label]) => (
            <div key={label} className="flex flex-col-reverse gap-1 sm:text-center">
              <dt className="text-[15px] text-mute">{label}</dt>
              <dd className="text-[52px] font-medium leading-none tracking-[-0.05em]">
                <CountUp value={value} />
                {suffix}
              </dd>
            </div>
          ))}
        </dl>
        <div className="pb-14">
          <LogoMarquee />
        </div>
      </div>
    </section>
  )
}
