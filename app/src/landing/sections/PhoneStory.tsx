import { useGSAP } from '@gsap/react'
import { useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { AppStill } from '../app/AppPhone'
import { productFor } from '../app/data'
import { startState, type AppState } from '../app/useAppDemo'
import { PhoneFrame } from '../components/PhoneFrame'
import { wrap } from '../components/ui'
import { workflowSteps } from '../content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const chips = ['No seed phrase', '10,000+ products', 'Nothing moves without you', 'Saved to History']

// One moment from the real app for each step.
const moments: Partial<AppState>[] = [
  { screen: 'signup' },
  { browsing: true },
  {
    sheet: 'chat',
    messages: [
      { from: 'you', text: 'Buy a $15 Netflix gift card' },
      { from: 'bluvfi', text: 'Netflix gift card, $15.00. Check it and approve when you are ready.', order: { product: productFor('Netflix'), amount: 15, status: 'ready' } },
    ],
  },
  { homeTab: 'History', purchases: [{ brand: 'Netflix', title: 'Netflix gift card', amount: 15, when: 'Just now' }, ...startState.purchases.slice(1)] },
]
const turns = [-16, 14, -12, 0]

/** Sticky scene: scrolling turns the phone in 3D and moves it through the four steps. */
export function PhoneStory() {
  const root = useRef<HTMLElement>(null)
  const still = useReducedMotion()

  useGSAP(
    () => {
      if (still) return
      const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector)
      const screens = all('[data-screen]')
      const copies = all('[data-copy]')
      const chip = all('[data-chip]')
      const bars = all('[data-bar]')

      gsap.set(screens.slice(1), { yPercent: 100 })
      gsap.set([...copies.slice(1), ...chip.slice(1)], { autoAlpha: 0, y: 50 })
      gsap.set('[data-phone]', { rotateY: turns[0], rotateX: 6 })

      // Phone rises and tips upright as the scene scrolls into view.
      gsap.from('[data-lift]', {
        y: 260,
        rotateX: 38,
        scale: 0.86,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'top 72px', scrub: 0.6 },
      })

      const timeline = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 0.5 },
        scrollTrigger: { trigger: root.current, start: 'top 72px', end: 'bottom bottom', scrub: 0.7 },
      })
      timeline.to('[data-tile]', { rotate: 200, duration: 4, ease: 'none' }, 0)
      bars.forEach((bar, i) => timeline.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, i))
      for (let i = 1; i < screens.length; i++) {
        const at = i - 0.25
        timeline
          .to('[data-phone]', { rotateY: turns[i], rotateX: i === 3 ? 0 : 6, duration: 0.6 }, at)
          .to(screens[i - 1], { scale: 0.9, yPercent: -12 }, at)
          .to(screens[i], { yPercent: 0 }, at)
          .from(screens[i].querySelectorAll('[data-item]'), { y: 70, opacity: 0, stagger: 0.03, duration: 0.3, ease: 'power2.out' }, at + 0.22)
          .to([copies[i - 1], chip[i - 1]], { autoAlpha: 0, y: -50, duration: 0.25 }, at)
          .to([copies[i], chip[i]], { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' }, at + 0.22)
      }
      // The approval tap, just before the settled screen arrives.
      timeline.fromTo('[data-tap]', { opacity: 0, scale: 2.4 }, { opacity: 0.9, scale: 1, duration: 0.15 }, 2.45).to('[data-tap]', { opacity: 0, scale: 1.8, duration: 0.12 }, 2.61)
      timeline.to({}, { duration: 0.01 }, 3.99)
    },
    { scope: root, dependencies: [still], revertOnUpdate: true },
  )

  if (still) {
    return (
      <section id="how-it-works" className="bg-cobalt py-24 text-white">
        <ol className={`${wrap} grid justify-items-center gap-14 md:grid-cols-2`}>
          {workflowSteps.map(([title, copy], i) => (
            <li key={title} className="w-[318px] max-w-full">
              <PhoneFrame tone="light">
                <AppStill {...moments[i]} />
              </PhoneFrame>
              <h3 className="mt-7 text-[22px] font-medium leading-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-white/85">{copy}</p>
            </li>
          ))}
        </ol>
      </section>
    )
  }

  return (
    <section ref={root} id="how-it-works" className="relative h-[460vh] bg-cobalt text-white">
      <div className="sticky top-[72px] h-[calc(100svh-72px)] overflow-hidden">
        <div className={`${wrap} relative grid h-full grid-cols-[minmax(0,1fr)] grid-rows-[230px_minmax(0,1fr)] lg:grid-cols-2 lg:grid-rows-1 lg:items-center`}>
          <div className="relative z-10 pt-6 lg:pt-0">
            <div aria-hidden className="flex max-w-[440px] gap-2">
              {workflowSteps.map(([title]) => (
                <span key={title} className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
                  <span data-bar className="block size-full origin-left bg-sun" />
                </span>
              ))}
            </div>
            <ol className="relative mt-6 h-[170px] lg:mt-10 lg:h-[300px]">
              {workflowSteps.map(([title, copy]) => (
                <li key={title} data-copy className="absolute inset-0">
                  <h2 className="max-w-[13ch] text-[clamp(1.8rem,5vw,4.25rem)] font-medium leading-[1] tracking-[-0.045em] max-lg:max-w-none">{title}</h2>
                  <p className="mt-3 max-w-[42ch] text-[16px] leading-relaxed text-white/90 lg:mt-6 lg:text-[18px]">{copy}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative flex justify-center [perspective:1400px]">
            <span data-tile aria-hidden className="absolute left-1/2 top-1/2 -ml-[210px] -mt-[210px] size-[420px] rounded-[40px] bg-cobalt-deep" />
            <div data-lift className="[transform-style:preserve-3d]">
              <div data-phone className="relative [transform-style:preserve-3d]">
                <div className="origin-top max-lg:scale-[0.78] max-lg:[@media(max-height:760px)]:scale-[0.62] lg:origin-center lg:[@media(max-height:800px)]:scale-[0.84]">
                  <PhoneFrame tone="light" label="Bluvfi app walkthrough, sample data">
                    {workflowSteps.map(([title], i) => (
                      <div key={title} data-screen className="absolute inset-0">
                        <AppStill {...moments[i]} />
                      </div>
                    ))}
                  </PhoneFrame>
                </div>
                {chips.map((text, i) => (
                  <span
                    key={text}
                    data-chip
                    className={`absolute whitespace-nowrap rounded-[14px] bg-sun px-5 py-3 text-[15px] font-medium text-ink shadow-float max-lg:hidden ${['-left-28 top-[68%]', '-right-28 top-[84%]', '-left-32 top-[68%]', '-right-32 top-[84%]'][i]}`}
                  >
                    {text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
