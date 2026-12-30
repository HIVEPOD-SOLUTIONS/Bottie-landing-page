import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Logo } from '../app/parts'
import { ease } from '../motion'
import { RevealWords } from './RevealWords'

export { ease }

export const wrap = 'mx-auto w-full max-w-[1200px] px-5 sm:px-8'

const buttonStyles = {
  dark: 'bg-ink text-white hover:bg-cobalt',
  light: 'bg-white text-ink border border-line hover:border-ink',
  sun: 'bg-sun text-ink hover:bg-white',
}

export function ButtonLink({
  href,
  tone = 'dark',
  children,
}: {
  href: string
  tone?: keyof typeof buttonStyles
  children: ReactNode
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
      className={`inline-flex min-h-12 items-center justify-center rounded-[12px] px-6 text-[15px] font-medium transition-colors duration-200 ${buttonStyles[tone]}`}
    >
      {children}
    </motion.a>
  )
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

export function Heading({ title, copy, className = '' }: { title: string; copy?: string; className?: string }) {
  return (
    <div className={className}>
      <h2 className="max-w-[20ch] text-balance text-[clamp(2rem,4.2vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.035em]">
        <RevealWords text={title} />
      </h2>
      {copy && (
        <Reveal delay={0.2}>
          <p className="mt-5 max-w-[58ch] text-[17px] leading-relaxed opacity-75">{copy}</p>
        </Reveal>
      )}
    </div>
  )
}

/** Brand logo when we have one, otherwise an initial. Shares its artwork with the app screens. */
export function Monogram({ name, active = false }: { name: string; active?: boolean }) {
  return (
    <span aria-hidden className={`shrink-0 rounded-[10px] ring-1 ring-inset ${active ? 'ring-ink/20' : 'ring-line'}`}>
      <Logo name={name} size={36} />
    </span>
  )
}

export function Check({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="m3 8.5 3.2 3.2L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
