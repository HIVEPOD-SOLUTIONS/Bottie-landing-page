import { motion } from 'framer-motion'
import { useState } from 'react'
import { ease, Heading, Reveal, wrap } from '../components/ui'
import { faqs } from '../content'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20`}>
        <Heading title="Questions" />
        <div>
          {faqs.map(({ q, a }, i) => (
            <Reveal key={q} delay={i * 0.07} className="border-t border-line last:border-b">
              <h3>
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-[19px] font-medium tracking-[-0.02em] transition-colors hover:text-cobalt"
                >
                  {q}
                  <span aria-hidden className={`relative size-4 shrink-0 transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`}>
                    <span className="absolute inset-x-0 top-[7px] h-0.5 bg-current" />
                    <span className="absolute inset-y-0 left-[7px] w-0.5 bg-current" />
                  </span>
                </button>
              </h3>
              <motion.div
                id={`faq-${i}`}
                aria-hidden={open !== i}
                initial={false}
                animate={{ height: open === i ? 'auto' : 0 }}
                transition={{ duration: 0.4, ease }}
                className="overflow-hidden"
              >
                <motion.p
                  initial={false}
                  animate={{ opacity: open === i ? 1 : 0, y: open === i ? 0 : 14 }}
                  transition={{ duration: 0.4, ease }}
                  className="max-w-[62ch] pb-7 text-[16px] leading-relaxed text-mute"
                >
                  {a}
                </motion.p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
