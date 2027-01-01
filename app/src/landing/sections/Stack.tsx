import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { RevealWords } from '../components/RevealWords'
import { partnerGroups } from '../content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const tones = ['bg-cobalt text-white', 'bg-sun text-ink', 'bg-ink text-white', 'bg-tint text-ink']

/** Desktop: the section holds while app folders slide sideways. Phones and reduced motion: a swipeable row. */
export function Stack() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const row = track.current
        if (!row) return
        const distance = () => row.scrollWidth - document.documentElement.clientWidth
        const slide = gsap.to(row, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 72px',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        gsap.fromTo('[data-progress]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 72px', end: () => `+=${distance()}`, scrub: 0.6 } })
        // Logos drop into each folder as it slides into view.
        gsap.utils.toArray<HTMLElement>('[data-folder]').forEach((folder, i) => {
          if (i < 2) return
          gsap.from(folder.querySelectorAll('[data-app]'), {
            y: 70,
            scale: 0.4,
            opacity: 0,
            stagger: 0.07,
            duration: 0.6,
            ease: 'back.out(1.6)',
            scrollTrigger: { trigger: folder, containerAnimation: slide, start: 'left 82%', toggleActions: 'play none none reverse' },
          })
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="overflow-hidden bg-white pb-24 lg:flex lg:h-[calc(100svh-72px)] lg:min-h-[600px] lg:flex-col lg:justify-center lg:pb-0">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-10 px-5 sm:px-8">
        <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.035em]">
          <RevealWords text="The rest of the stack" />
        </h2>
        <span aria-hidden className="hidden h-1 w-60 overflow-hidden rounded-full bg-tint lg:block lg:motion-reduce:hidden">
          <span data-progress className="block size-full origin-left bg-cobalt" />
        </span>
      </div>
      <div className="mt-8 max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto motion-reduce:overflow-x-auto lg:mt-10" tabIndex={0} role="region" aria-label="Partners by category">
        <ul ref={track} className="flex w-max gap-4 px-5 max-lg:items-start sm:px-8 lg:px-[max(32px,calc((100vw-1136px)/2))]">
          {partnerGroups.map((group, i) => (
            <li
              key={group.title}
              data-folder
              className={`flex w-[84vw] max-w-[360px] shrink-0 snap-center flex-col rounded-[32px] p-6 sm:p-8 lg:h-[min(500px,calc(100svh-260px))] lg:max-w-none ${group.items.length > 6 ? 'lg:w-[820px]' : group.items.length < 3 ? 'lg:w-[440px]' : 'lg:w-[620px]'} ${tones[i % tones.length]}`}
            >
              <h3 className="text-[26px] font-medium leading-tight tracking-[-0.035em] lg:text-[32px]">{group.title}</h3>
              <ul className={`mt-8 grid grid-cols-2 gap-x-4 gap-y-7 lg:my-auto lg:gap-x-6 ${group.items.length > 6 ? 'lg:grid-cols-4' : group.items.length < 3 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'}`}>
                {group.items.map((item) => (
                  <li key={item.name} data-app>
                    <span
                      className={`grid size-[76px] place-items-center overflow-hidden rounded-[20px] shadow-card ${item.wide ? 'p-2.5' : 'p-3.5'} ${item.dark ? 'bg-ink ring-1 ring-white/25' : 'bg-white'}`}
                    >
                      <img src={item.logo} alt="" className="max-h-full object-contain" />
                    </span>
                    <span className="mt-3 block text-[16px] font-medium leading-tight">{item.name}</span>
                    <span className="mt-1 block text-[13px] leading-snug opacity-85">{item.copy}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
