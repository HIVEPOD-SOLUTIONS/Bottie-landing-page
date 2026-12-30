import { useGSAP } from '@gsap/react'
import { motion, MotionConfig } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Children, isValidElement, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { PhoneFrame } from '../landing/components/PhoneFrame'
import { RevealWords } from '../landing/components/RevealWords'
import { Check, wrap } from '../landing/components/ui'
import { ease } from '../landing/motion'
import { Footer } from '../landing/sections/Footer'
import { Nav } from '../landing/sections/Nav'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const policies = [
  ['Privacy Policy', '/privacy'],
  ['Terms of Service', '/terms'],
  ['AML Policy', '/aml'],
  ['Cookie Policy', '/cookies'],
]

type SectionProps = { id: string; num: string; title: string; children: ReactNode }

export function Section({ id, num, title, children }: SectionProps) {
  return (
    <section id={id} className="relative scroll-mt-28 pb-14 pt-9">
      <motion.span
        aria-hidden
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-ink"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease }}
      />
      <h2 className="mb-5 flex gap-4 text-[clamp(1.6rem,3vw,2.15rem)] font-medium leading-[1.12] tracking-[-0.035em]">
        <span className="text-cobalt">{num}</span> <span>{title}</span>
      </h2>
      <div className="legal-prose">{children}</div>
    </section>
  )
}

/** Shared shell for the legal pages. The contents list is built from the <Section> children. */
export function LegalPage({ title, lead, intro, children }: { title: string; lead: string; intro?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState('')
  const contents = useMemo(
    () => Children.toArray(children).flatMap((child) => (isValidElement<SectionProps>(child) ? [{ id: child.props.id, num: child.props.num, title: child.props.title }] : [])),
    [children],
  )

  useEffect(() => {
    const before = document.title
    document.title = `${title} | Bluvfi`
    return () => {
      document.title = before
    }
  }, [title])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)), {
      rootMargin: '-25% 0px -70% 0px',
    })
    root.current?.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useGSAP(
    () => {
      gsap.matchMedia().add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-phone]', { y: 260, rotateY: 40, rotate: 14, duration: 1.4, delay: 0.15, ease: 'power3.out' })
        gsap.to('[data-drift]', { y: -90, ease: 'none', scrollTrigger: { trigger: 'header[data-hero]', start: 'top 72px', end: 'bottom top', scrub: 0.6 } })
        gsap.to('[data-tile]', { rotate: 60, ease: 'none', scrollTrigger: { trigger: 'header[data-hero]', start: 'top 72px', end: 'bottom top', scrub: 0.6 } })
      })
    },
    { scope: root },
  )

  const list = (
    <ol>
      {contents.map((entry) => (
        <li key={entry.id}>
          <a
            href={`#${entry.id}`}
            aria-current={current === entry.id ? 'location' : undefined}
            className={`relative flex gap-3 rounded-[12px] px-3.5 py-2 text-[15px] leading-snug transition-colors ${current === entry.id ? 'font-medium text-ink' : 'text-mute hover:text-ink'}`}
          >
            {current === entry.id && <motion.span layoutId="toc-mark" transition={{ duration: 0.35, ease }} className="absolute inset-0 rounded-[12px] bg-sun" />}
            <span className="relative w-6 shrink-0 tabular-nums">{entry.num}</span>
            <span className="relative">{entry.title}</span>
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} className="bluvfi-landing overflow-x-clip bg-white font-geist text-[16px] leading-normal text-ink antialiased">
        <Nav base="/" />

        <header data-hero className="relative overflow-hidden bg-cobalt text-white">
          <div className={`${wrap} relative grid lg:min-h-[520px] lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16`}>
            <div className="flex flex-col justify-center py-16 sm:py-20">
              <h1 className="text-[clamp(3rem,8vw,6.25rem)] font-medium leading-[0.94] tracking-[-0.055em]">
                <RevealWords text={title} />
              </h1>
              <p className="mt-6 text-[18px] leading-relaxed">{lead}</p>
              <p className="mt-1 text-[16px] text-white/85">Last updated: September 5, 2026</p>
              <nav aria-label="Legal pages" className="mt-9 flex flex-wrap gap-2">
                {policies.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    aria-current={label === title ? 'page' : undefined}
                    className={`inline-flex min-h-11 items-center rounded-full px-5 text-[15px] font-medium transition-colors duration-200 ${label === title ? 'bg-sun text-ink' : 'bg-cobalt-deep text-white hover:bg-white hover:text-ink'}`}
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>
            <div aria-hidden className="relative hidden lg:block">
              <span data-tile className="absolute left-1/2 top-24 -ml-[210px] size-[420px] rotate-12 rounded-[44px] bg-sun" />
              <div data-drift className="absolute inset-x-0 top-16 flex justify-center [perspective:1300px]">
                <div data-phone>
                  <div className="[transform:rotateY(-14deg)_rotateX(5deg)_rotate(4deg)]">
                    <PhoneFrame>
                      <div className="size-full bg-white px-5 pt-16">
                        <p className="text-[27px] font-medium tracking-[-0.035em]">Legal</p>
                        <ul className="mt-5 space-y-2.5">
                          {policies.map(([label], i) => (
                            <motion.li
                              key={label}
                              initial={{ opacity: 0, x: 50 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.6, ease, delay: 0.7 + i * 0.1 }}
                              className={`flex items-center justify-between rounded-[18px] p-4 text-[16px] font-medium ${label === title ? 'bg-cobalt text-white' : 'bg-mist'}`}
                            >
                              {label}
                              {label === title && <Check className="size-5 text-sun" />}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </PhoneFrame>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] gap-10 pb-16 pt-12 sm:pt-16 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-20 lg:pb-24`}>
          <details className="group rounded-[20px] bg-mist lg:hidden">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-5 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
              Contents
              <span aria-hidden className="relative size-4 transition-transform duration-300 group-open:rotate-45">
                <span className="absolute inset-x-0 top-[7px] h-0.5 bg-current" />
                <span className="absolute inset-y-0 left-[7px] w-0.5 bg-current" />
              </span>
            </summary>
            <div className="px-2 pb-4">{list}</div>
          </details>
          <aside className="hidden lg:block">
            <nav aria-label="Contents" className="sticky top-24 max-h-[calc(100svh-120px)] overflow-y-auto">
              {list}
            </nav>
          </aside>
          <div className="max-w-[760px]">
            {intro && <p className="mb-14 text-[clamp(1.2rem,2vw,1.5rem)] leading-[1.45] tracking-[-0.015em]">{intro}</p>}
            <main>{children}</main>
          </div>
        </div>

        <Footer base="/" />
      </div>
    </MotionConfig>
  )
}
