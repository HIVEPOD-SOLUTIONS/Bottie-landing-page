import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { LockScreen } from '../components/LockScreen'
import { RevealWords } from '../components/RevealWords'
import { TallyEmbed } from '../components/TallyEmbed'
import { Reveal, wrap } from '../components/ui'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function Waitlist() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-phone]',
          { y: 180, rotateY: -38, rotateX: 16, rotate: 10 },
          { y: 0, rotateY: -12, rotateX: 4, rotate: 4, ease: 'none', scrollTrigger: { trigger: '[data-phone]', start: 'top bottom', end: 'top 25%', scrub: 0.7 } },
        )
        gsap.fromTo('[data-tile]', { rotate: -50, scale: 0.6 }, { rotate: 14, scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.7 } })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="waitlist" className="relative overflow-hidden bg-sun">
      <div className={`${wrap} grid gap-14 pt-24 sm:pt-32 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20`}>
        <div className="lg:pb-28">
          <h2 className="max-w-[9ch] text-[clamp(3.25rem,8vw,6.75rem)] font-medium leading-[0.94] tracking-[-0.055em]">
            <RevealWords text="Hand over the errands." />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-[36ch] text-[19px] leading-relaxed">The Android app is out now. Want news from us, or not on Android? Join the waitlist.</p>
          </Reveal>
          <Reveal delay={0.25} className="mt-2 max-w-[520px]">
            <TallyEmbed />
          </Reveal>
        </div>
        <div className="relative flex h-[560px] justify-center [perspective:1400px] lg:h-auto lg:min-h-[760px] lg:items-center">
          <span data-tile aria-hidden className="absolute left-1/2 top-1/2 -ml-[230px] -mt-[230px] size-[460px] rounded-[48px] bg-white" />
          <div data-phone className="[transform-style:preserve-3d] lg:scale-[1.06]">
            <LockScreen />
          </div>
        </div>
      </div>
    </section>
  )
}
