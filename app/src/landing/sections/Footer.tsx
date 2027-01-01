import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { wrap } from '../components/ui'
import { navLinks } from '../content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const columns = [
  { title: 'Explore', links: navLinks },
  {
    title: 'Legal',
    links: [
      ['Privacy Policy', '/privacy'],
      ['Terms of Service', '/terms'],
      ['AML Policy', '/aml'],
      ['Cookie Policy', '/cookies'],
    ],
  },
  {
    title: 'Talk to us',
    links: [
      ['X / Twitter', 'https://x.com/bluvfi'],
      ['Instagram', 'https://www.instagram.com/bluvfi'],
      ['TikTok', 'https://www.tiktok.com/music/original-sound-7725439205651811073'],
      ['Telegram', 'https://t.me/+KXpDSUAnfg44MTg0'],
      ['hivepod@bluvfi.xyz', 'mailto:hivepod@bluvfi.xyz'],
    ],
  },
]

export function Footer({ base = '' }: { base?: string }) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-letter]', {
          yPercent: 110,
          rotate: 12,
          stagger: 0.08,
          duration: 0.9,
          ease: 'back.out(1.3)',
          scrollTrigger: { trigger: '[data-word]', start: 'top 98%', toggleActions: 'play none none reset' },
        })
      })
    },
    { scope: root },
  )

  return (
    <footer ref={root} className="overflow-hidden bg-cobalt text-white">
      <div className={`${wrap} grid gap-14 pt-20 sm:pt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20`}>
        <div>
          <p className="max-w-[15ch] text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.04em]">Say what you need. Tap to pay.</p>
          <a
            href={`${base}#waitlist`}
            className="mt-8 inline-flex min-h-12 items-center rounded-[12px] bg-sun px-6 text-[15px] font-medium text-ink transition-colors duration-200 hover:bg-white"
          >
            Join waitlist
          </a>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="text-[15px] text-white/75">{title}</h2>
              <ul className="mt-3">
                {links.map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href.startsWith('#') ? base + href : href}
                      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group inline-block py-1.5 text-[17px] font-medium"
                    >
                      <span className="bg-[linear-gradient(var(--color-sun),var(--color-sun))] bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">
                        {label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className={`${wrap} mt-20`}>
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-t border-white/30 pt-6 text-[14px]">
        <p className="max-w-[70ch] text-white/85">Bluvfi is an AI financial assistant product built under Hivepod Digital Solutions (the Company).</p>
        <a href="#top" className="font-medium underline-offset-4 hover:underline">
          Back to top
        </a>
        </div>
      </div>

      <p data-word aria-hidden className="mt-6 flex select-none justify-center overflow-hidden text-[36vw] font-semibold leading-[0.92] tracking-[-0.065em]">
        {'Bluvfi'.split('').map((letter, i) => (
          <span key={i} data-letter className="inline-block">
            {letter}
          </span>
        ))}
      </p>
    </footer>
  )
}
