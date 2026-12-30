import { motion } from 'framer-motion'
import { useState } from 'react'
import { AppPhone } from '../app/AppPhone'
import { productFor } from '../app/data'
import { useAppDemo, type AppDemo } from '../app/useAppDemo'
import { ease, Heading, wrap } from '../components/ui'
import { features } from '../content'

const order = { product: productFor('Airbnb'), amount: 50, status: 'ready' as const }

/** Puts the phone on the screen each feature is about. Same order as `features`. */
const open: ((act: AppDemo['act']) => void)[] = [
  (act) => act.type('What is my balance?'),
  (act) => act.talk(),
  (act) =>
    act.patch({
      sheet: 'chat',
      messages: [
        { from: 'you', text: 'Buy a $50 Airbnb gift card' },
        { from: 'bluvfi', text: 'Airbnb gift card, $50.00. Check it and approve when you are ready.', order },
      ],
    }),
  (act) => act.go('signup'),
  (act) => act.patch({ sheet: 'wallet' }),
  (act) => act.go('crypto'),
  (act) => act.openTab('History'),
  (act) => act.go('spark'),
]

export function Features() {
  const [active, setActive] = useState(0)
  const demo = useAppDemo({ sheet: 'chat' })

  const choose = (i: number) => {
    setActive(i)
    demo.act.reset()
    open[i](demo.act)
  }

  return (
    <section id="features" className="bg-mist py-24 sm:py-32">
      <div className={wrap}>
        <Heading title="A familiar finance app that does the errands." />
        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* Small screens: a strip of tabs, so the phone stays in view while switching. */}
          <div className="lg:hidden">
            <div role="group" aria-label="Features" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8">
              {features.map(([title], i) => (
                <button
                  key={title}
                  type="button"
                  aria-pressed={i === active}
                  onClick={(event) => {
                    const tab = event.currentTarget
                    tab.parentElement?.scrollTo({ left: tab.offsetLeft - 20, behavior: 'smooth' })
                    choose(i)
                  }}
                  className={`min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-[15px] font-medium transition-colors ${i === active ? 'bg-cobalt text-white' : 'bg-white'}`}
                >
                  {title}
                </button>
              ))}
            </div>
            <p className="mt-5 min-h-[78px] text-[16px] leading-relaxed text-mute">{features[active][1]}</p>
          </div>
          <div className="hidden lg:block">
            {features.map(([title, copy], i) => {
              const on = i === active
              return (
                <div key={title} className="relative border-t border-line last:border-b">
                  {on && <motion.span layoutId="feature-line" className="absolute inset-x-0 -top-px h-0.5 bg-cobalt" />}
                  <h3>
                    <button
                      type="button"
                      id={`feature-tab-${i}`}
                      aria-expanded={on}
                      aria-controls={`feature-copy-${i}`}
                      onClick={() => choose(i)}
                      className={`w-full py-4 text-[20px] font-medium tracking-[-0.02em] transition-colors ${on ? 'text-ink' : 'text-mute hover:text-ink'}`}
                    >
                      {title}
                    </button>
                  </h3>
                  <motion.div
                    id={`feature-copy-${i}`}
                    initial={false}
                    animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="overflow-hidden"
                    aria-hidden={!on}
                  >
                    <p className="max-w-[46ch] pb-6 text-[16px] leading-relaxed text-mute">{copy}</p>
                  </motion.div>
                </div>
              )
            })}
          </div>
          <div className="relative grid h-[730px] justify-items-center overflow-hidden rounded-[28px] bg-cobalt pt-12 max-[379px]:h-[650px] [perspective:1300px] sm:h-[760px] lg:sticky lg:top-24">
            <span aria-hidden className="absolute -right-16 -top-20 size-72 -skew-y-12 bg-cobalt-deep" />
            <span aria-hidden className="absolute -bottom-24 -left-10 size-56 -skew-y-12 bg-cobalt-deep" />
            <motion.div
              onViewportEnter={() => {
                if (demo.state.messages.length || active) return
                open[0](demo.act)
              }}
              className="relative [transform-style:preserve-3d]"
              initial={{ rotateY: -40, rotateX: 18, y: 160 }}
              whileInView={{ rotateY: active % 2 ? 11 : -11, rotateX: 5, y: 0 }}
              viewport={{ amount: 0.2, once: true }}
              transition={{ type: 'spring', stiffness: 70, damping: 15 }}
            >
              <AppPhone demo={demo} label={`${features[active][0]} in the app, sample data`} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
