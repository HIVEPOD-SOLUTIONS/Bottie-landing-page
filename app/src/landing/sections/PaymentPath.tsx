import { useGSAP } from '@gsap/react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef, useState, type ReactNode } from 'react'
import { AppStill } from '../app/AppPhone'
import { askFor, productFor, type Product } from '../app/data'
import type { AppState, Message } from '../app/useAppDemo'
import { brandLogo } from '../content'
import { PhoneFrame } from '../components/PhoneFrame'
import { RevealWords } from '../components/RevealWords'
import { Monogram, Reveal, wrap } from '../components/ui'

gsap.registerPlugin(useGSAP, ScrollTrigger, MotionPathPlugin)

const PREPARE = 0
const APPROVE = 1
const SEND = 2
const SETTLE = 3
const RECORD = 4

const sources = [
  { label: 'Tap', said: askFor(productFor('Airbnb')), product: productFor('Airbnb') },
  { label: 'Chat', said: askFor(productFor('Netflix')), product: productFor('Netflix') },
  { label: 'Voice', said: 'Top up my phone with $10', product: productFor('MTN') },
]

/** What the app's chat shows at each point of the trip. */
function chatAt(phase: number, said: string, product: Product): Partial<AppState> {
  const messages: Message[] = [{ from: 'you', text: said }]
  if (phase >= APPROVE) {
    const status = phase < SEND ? 'ready' : phase < SETTLE + 0.5 ? 'paying' : 'done'
    messages.push({ from: 'bluvfi', text: `${product.title}, $${product.price.toFixed(2)}. Check it and approve when you are ready.`, order: { product, amount: product.price, status } })
  }
  if (phase >= RECORD) messages.push({ from: 'bluvfi', text: `Done. Your ${product.title} is ready, and it is in your History.` })
  return { sheet: 'chat', messages, thinking: phase < APPROVE }
}

// Desktop stage is 1136 x 620. Cards are 290 x 140 at these heights; the phone sits in the middle.
const tops = [0, 240, 480]
const inPaths = tops.map((top) => `M290 ${top + 70} C370 ${top + 70} 350 310 432 310`)
const outPaths = ['M704 310 C790 310 760 70 846 70', 'M991 140 V240', 'M991 380 V480']

function SourceArt({ index }: { index: number }) {
  if (index === 0)
    return (
      <span className="flex items-center gap-3">
        <Monogram name="Airbnb" />
        <span className="flex-1 font-medium">Airbnb</span>
        <span className="rounded-full bg-cobalt px-4 py-1.5 text-[14px] font-medium text-white">Buy</span>
      </span>
    )
  if (index === 1) return <span className="ml-auto block w-fit rounded-[18px] rounded-br-[5px] bg-ink px-4 py-2.5 text-white">Buy a $15 Netflix gift card</span>
  return (
    <span className="flex items-center gap-3">
      <span className="flex h-9 items-center gap-[3px]">
        {[14, 26, 34, 20, 30, 16, 24].map((height, i) => (
          <motion.span
            key={i}
            className="w-1 rounded-full bg-cobalt"
            style={{ height }}
            animate={{ scaleY: [1, 0.35, 1] }}
            transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
          />
        ))}
      </span>
      <span className="font-medium">“Top up my phone”</span>
    </span>
  )
}

function Stop({ title, note, on, className, children }: { title: string; note: string; on: boolean; className: string; children: ReactNode }) {
  return (
    <li
      className={`flex items-center gap-4 rounded-[24px] p-5 transition-[background-color,color,scale] duration-500 lg:absolute lg:right-0 lg:h-[140px] lg:w-[290px] ${on ? 'bg-cobalt text-white lg:scale-[1.04]' : 'bg-white text-ink'} ${className}`}
    >
      <span className="grid size-14 shrink-0 place-items-center rounded-[16px] bg-white p-2.5">{children}</span>
      <span>
        <span className="block text-[18px] font-medium leading-tight tracking-[-0.02em]">{title}</span>
        <span className="mt-1 block text-[14px] leading-snug opacity-85">{note}</span>
      </span>
    </li>
  )
}

export function PaymentPath() {
  const root = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const [source, setSource] = useState(1)
  const [phase, setPhase] = useState(still ? RECORD : PREPARE)
  const payment = sources[source]

  const choose = (i: number) => {
    setSource(i)
    if (!still) setPhase(PREPARE)
  }

  useGSAP(
    () => {
      if (still) return
      const travel = (path: string) => ({ motionPath: { path, align: path, alignOrigin: [0.5, 0.5] as [number, number] }, ease: 'power1.inOut' })
      gsap.set('[data-coin]', { autoAlpha: 0 })
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: '[data-stage]', start: 'top 70%', end: 'bottom 15%', toggleActions: 'play pause resume pause' },
        onComplete: () => {
          setPhase(PREPARE)
          setSource((source + 1) % sources.length)
        },
      })
      timeline
        .to('[data-coin]', { autoAlpha: 1, duration: 0.2 }, 0.4)
        .to('[data-coin]', { ...travel(`#path-in-${source}`), duration: 1 }, 0.4)
        .to('[data-coin]', { autoAlpha: 0, duration: 0.15 })
        .call(setPhase, [APPROVE])
        .fromTo('[data-press]', { autoAlpha: 0, scale: 2.4 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power2.out' }, '+=1.1')
        .to('[data-press]', { autoAlpha: 0, scale: 1.8, duration: 0.3 })
        .call(setPhase, [SEND])
      ;[SEND, SETTLE, RECORD].forEach((next, i) => {
        timeline
          .set('[data-coin]', { autoAlpha: 1 })
          .to('[data-coin]', { ...travel(`#path-out-${i}`), duration: i === 0 ? 0.9 : 0.5 })
          .set('[data-coin]', { autoAlpha: 0 })
          .call(setPhase, [next + 0.5])
          .to({}, { duration: 0.6 })
      })
      timeline.to({}, { duration: 2.2 })
    },
    { scope: root, dependencies: [source, still], revertOnUpdate: true },
  )

  // Half steps mean the coin has arrived at that stop.
  const sent = phase >= SEND + 0.5
  const settled = phase >= SETTLE + 0.5
  const recorded = phase >= RECORD

  return (
    <section ref={root} className="overflow-hidden bg-sun py-24 sm:py-32">
      <div className={wrap}>
        <Reveal className="grid items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16">
          <h2 className="text-balance text-[clamp(2.5rem,6vw,5rem)] font-medium leading-[0.98] tracking-[-0.05em]">
            <RevealWords text="Tap it, type it or say it. It all gets paid the same way." />
          </h2>
          <p className="max-w-[44ch] text-[17px] leading-relaxed lg:pb-2">
            Every button and every command needs the same approval, then takes the same USDC transfer and the same settlement.
          </p>
        </Reveal>

        <div data-stage className="mt-14 flex justify-center lg:mt-20 lg:max-[1199px]:-mb-24">
          <div className="relative w-full origin-top lg:h-[620px] lg:w-[1136px] lg:shrink-0 lg:max-[1199px]:scale-[0.84]">
            <svg viewBox="0 0 1136 620" fill="none" aria-hidden className="absolute inset-0 hidden size-full max-w-none lg:block">
              {inPaths.map((d, i) => (
                <path key={d} id={`path-in-${i}`} d={d} stroke="#0b0be0" strokeWidth="3" className="transition-opacity duration-500" opacity={i === source ? 1 : 0.2} />
              ))}
              {outPaths.map((d, i) => (
                <path key={d} id={`path-out-${i}`} d={d} stroke="#0b0be0" strokeWidth="3" className="transition-opacity duration-500" opacity={phase >= SEND + i ? 1 : 0.2} />
              ))}
              <g data-coin opacity="0">
                <circle r="17" fill="#0b0be0" />
                <circle r="12" stroke="#fff" strokeWidth="2" />
                <path d="M0 -7V7M3.5 -3.5C2 -5.5 -3.5 -5 -3.5 -2.2C-3.5 0.8 3.5 -0.8 3.5 2.3C3.5 5 -2 5.5 -3.5 3.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
              </g>
            </svg>

            <div className="grid grid-cols-3 gap-2 lg:block" role="group" aria-label="Choose how to pay">
              {sources.map(({ label }, i) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={i === source}
                  onClick={() => choose(i)}
                  className={`min-h-12 rounded-[16px] bg-white text-center transition-[box-shadow,scale] duration-500 lg:absolute lg:left-0 lg:h-[140px] lg:w-[290px] lg:rounded-[24px] lg:p-5 lg:text-left ${['lg:top-0', 'lg:top-[240px]', 'lg:top-[480px]'][i]} ${i === source ? 'shadow-[inset_0_0_0_3px_var(--color-cobalt)] lg:scale-[1.04]' : 'hover:shadow-[inset_0_0_0_2px_var(--color-ink)]'}`}
                >
                  <span className="block text-[17px] font-medium lg:mb-4">{label}</span>
                  <span className="hidden text-[15px] lg:block" aria-hidden>
                    <SourceArt index={i} />
                  </span>
                </button>
              ))}
            </div>

            <div className="relative mx-auto mt-8 h-[582px] w-[280px] max-[379px]:h-[500px] max-[379px]:w-[241px] lg:absolute lg:left-1/2 lg:top-[19px] lg:mt-0 lg:-translate-x-1/2">
              <div className="origin-top-left scale-[0.88]">
                <PhoneFrame tone="light" label="Approval in the app, sample data">
                  <AppStill key={source} {...chatAt(phase, payment.said, payment.product)} />
                  <span data-press aria-hidden className="invisible absolute right-10 top-[376px] z-20 size-10 rounded-full bg-sun" />
                </PhoneFrame>
              </div>
            </div>

            <ol className="mt-8 grid gap-2 lg:mt-0 lg:block">
              <Stop title="Stablecoins move" note="With Arc AppKit, NEAR Intents and LI.FI" on={sent} className="lg:top-0">
                <span className="flex flex-wrap justify-center gap-1">
                  <img src="/partners/arc-mark.svg" alt="" className="size-4 max-w-none" />
                  <img src="/partners/near-intents.png" alt="" className="size-4 max-w-none rounded-[4px]" />
                  <img src="/partners/lifi.png" alt="" className="size-4 max-w-none rounded-[4px]" />
                </span>
              </Stop>
              <Stop title="Payment settles" note="Through Circle and Tether" on={settled} className="lg:top-[240px]">
                <span className="flex -space-x-2.5">
                  <img src="/app-logos/usdc.png" alt="" className="size-7 max-w-none rounded-full" />
                  <img src="/app-logos/usdt.png" alt="" className="size-7 max-w-none rounded-full ring-2 ring-white" />
                </span>
              </Stop>
              <Stop title="Saved to history" note={recorded ? `${payment.product.title}, ${payment.product.price.toFixed(2)} USDC` : 'Every payment is recorded'} on={recorded} className="lg:top-[480px]">
                <img src={brandLogo} alt="" className="rounded-[8px]" />
              </Stop>
            </ol>
          </div>
        </div>
        <p className="mt-8 text-center text-[14px]">Pick a way to pay to replay it. Sample data.</p>
      </div>
    </section>
  )
}
