import { motion } from 'framer-motion'
import { RevealWords } from '../components/RevealWords'
import { ButtonLink, ease, Reveal, wrap } from '../components/ui'
import { securityLayers, securityOperations } from '../content'

const draw = {
  initial: { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: { once: true, amount: 0.6 },
}

export function Security() {
  const rows = [...securityOperations.slice(0, 1), ...securityLayers.map(([, title, copy]) => [title, copy]), ...securityOperations.slice(1)]

  return (
    <section id="security" className="bg-mist py-24 sm:py-32">
      <div className={`${wrap} grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-24`}>
        <div className="self-start lg:sticky lg:top-32">
          <motion.svg
            viewBox="0 0 96 108"
            fill="none"
            aria-hidden
            className="w-24"
            initial={{ scale: 0, rotate: -25 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ type: 'spring', stiffness: 160, damping: 13 }}
          >
            <path d="M48 6 88 20v34c0 24-17 40-40 48C25 94 8 78 8 54V20L48 6Z" fill="#0b0be0" />
            <motion.path {...draw} transition={{ duration: 0.8, ease, delay: 0.45 }} d="m31 54 12 12 23-25" stroke="#ffcc00" strokeWidth="8" />
          </motion.svg>
          <Reveal>
            <h2 className="mt-8 text-[clamp(2rem,4.2vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.035em]">
              <RevealWords text="Nothing gets paid until you say so." />
            </h2>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-mute">
              The AI can prepare a payment, but only you can approve it. Careful controls sit behind the wallet, the chat, the API and
              your payment history.
            </p>
            <div className="mt-8">
              <ButtonLink href="mailto:hivepod@bluvfi.xyz">Contact Security Team</ButtonLink>
            </div>
          </Reveal>
        </div>
        <ul>
          {rows.map(([title, copy]) => (
            <li key={title} className="border-t border-line last:border-b">
              <Reveal className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 gap-y-0 py-6">
                <svg viewBox="0 0 28 28" fill="none" aria-hidden className="mt-0.5 size-7">
                  <rect width="28" height="28" rx="9" fill="#0b0be0" />
                  <motion.path {...draw} transition={{ duration: 0.5, ease, delay: 0.35 }} d="m8.5 14.5 4 4 7.5-8.5" stroke="#ffcc00" strokeWidth="2.6" />
                </svg>
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">{title}</h3>
                <p className="col-start-2 mt-2 text-[16px] leading-relaxed text-mute">{copy}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
