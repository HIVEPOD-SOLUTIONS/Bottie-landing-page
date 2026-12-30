import { motion, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { AppPhone } from '../app/AppPhone'
import { useAppDemo, type AppState, type Goal } from '../app/useAppDemo'
import { ButtonLink, Check, ease, Heading, wrap } from '../components/ui'
import { apkRelease, playStore } from '../content'

const steps: [Goal, title: string, copy: string][] = [
  ['browse', 'Look around', 'Open Browse under Bills to see where gift cards, top-ups and eSIMs come from.'],
  ['ask', 'Ask for something', 'Open AI Chat and say what you want. Type it, or tap the microphone.'],
  ['approve', 'Approve it', 'Check the amount, then tap Pay. Nothing moves before that.'],
  ['history', 'See the record', 'Close the chat and open History. Your purchase is at the top.'],
  ['spark', 'Collect your Daily Spark', 'Tap the orb once a day for Shar, the reward points in Bluvfi.'],
]

/** Which control to pulse so the visitor can finish the current step from wherever they are. */
function hintFor(goal: Goal | undefined, { screen, sheet, homeTab, messages }: AppState) {
  const home = screen === 'home' && sheet === 'none'
  if (goal === 'browse') return sheet !== 'none' ? 'close' : !home ? 'home-tab' : homeTab === 'Bills' ? 'browse' : 'Bills-tab'
  if (goal === 'ask') return sheet === 'chat' ? 'ask' : 'chat-tab'
  if (goal === 'approve') {
    if (sheet !== 'chat') return 'chat-tab'
    return messages.some(({ order }) => order?.status === 'ready') ? 'pay' : 'ask'
  }
  if (goal === 'history') return sheet !== 'none' ? 'close' : !home ? 'home-tab' : 'History-tab'
  if (goal === 'spark') return sheet !== 'none' ? 'close' : screen === 'spark' ? 'collect' : !home ? 'home-tab' : 'spark-card'
}

export function TryIt() {
  const demo = useAppDemo()
  const { state, act } = demo
  const still = useReducedMotion()
  const phone = useRef<HTMLDivElement>(null)
  const current = steps.find(([goal]) => !state.goals.includes(goal))?.[0]
  const finished = !current

  // On small screens the phone sits below the steps, so go there before anything moves on it.
  const watch = (goal: Goal) => {
    if (window.innerWidth >= 1024) return show(goal)
    phone.current?.scrollIntoView({ block: 'start', behavior: still ? 'instant' : 'smooth' })
    setTimeout(() => show(goal), still ? 0 : 800)
  }

  // Does the step on the phone for people who would rather watch.
  const show = (goal: Goal) => {
    if (goal === 'browse') {
      act.openTab('Bills')
      act.browse(true)
    } else if (goal === 'ask') act.type('Buy a $15 Netflix gift card')
    else if (goal === 'approve') {
      const ready = state.messages.findIndex(({ order }) => order?.status === 'ready')
      act.patch({ sheet: 'chat' })
      if (ready >= 0) act.pay(ready)
      else if (!state.thinking) act.type('Buy a $15 Netflix gift card')
    } else if (goal === 'history') act.openTab('History')
    else {
      act.go('spark')
      act.collect()
    }
  }

  const links = (
      <div className="flex flex-wrap max-lg:justify-center lg:mt-8 items-center gap-3">
        <ButtonLink href={playStore}>Get it on Google Play</ButtonLink>
        {finished ? (
          <button type="button" onClick={() => act.reset()} className="min-h-12 px-3 text-[15px] font-medium underline underline-offset-4">
            Start again
          </button>
        ) : (
          <a href={apkRelease} className="inline-flex min-h-12 items-center px-3 text-[15px] font-medium underline underline-offset-4">
            Download the APK
          </a>
        )}
      </div>
  )

  return (
    <section id="try" className="overflow-hidden bg-white py-24 sm:py-32">
      <div className={`${wrap} grid grid-cols-[minmax(0,1fr)] items-center gap-4 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <Heading title="Go on, use it." copy="This is a working copy of the app, loaded with sample money. Follow the steps or tap whatever you like." />
          <ol className="mt-8 lg:mt-10">
            {steps.map(([goal, title, copy], i) => {
              const done = state.goals.includes(goal)
              const on = goal === current
              return (
                <li key={goal} className={`relative border-t border-line max-lg:border-b lg:last:border-b ${on ? '' : 'max-lg:hidden'}`}>
                  {on && <motion.span layoutId="try-line" transition={{ duration: 0.4, ease }} className="absolute inset-x-0 -top-px h-0.5 bg-cobalt" />}
                  <div className="flex gap-4 py-4">
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-[10px] text-[15px] font-medium transition-colors duration-300 ${done ? 'bg-cobalt text-white' : on ? 'bg-sun text-ink' : 'bg-mist text-mute'}`}
                    >
                      {done ? <Check /> : i + 1}
                      {done && <span className="sr-only">Done</span>}
                    </span>
                    <div className="flex-1">
                      <h3 className={`text-[19px] font-medium leading-8 tracking-[-0.02em] ${on || done ? '' : 'text-mute'}`}>{title}</h3>
                      <motion.div initial={false} animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.35, ease }} className="overflow-hidden" aria-hidden={!on}>
                        <p className="max-w-[44ch] pt-1 text-[16px] leading-relaxed text-mute">{copy}</p>
                        <button type="button" tabIndex={on ? undefined : -1} onClick={() => watch(goal)} className="mb-1 mt-2 min-h-11 text-[15px] font-medium text-cobalt underline decoration-cobalt/30 underline-offset-4 hover:decoration-cobalt">
                          Show me
                        </button>
                      </motion.div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
          {finished && <p className="py-4 text-[17px] font-medium lg:hidden">All five done. Keep tapping, it still works.</p>}
          <div className="hidden lg:block">{links}</div>
        </div>
        <div ref={phone} className="relative flex scroll-mt-[60px] justify-center py-8 lg:py-14">
          <motion.span
            aria-hidden
            className="absolute inset-x-0 inset-y-20 rounded-[48px] bg-cobalt lg:inset-x-4"
            initial={{ rotate: -14, scale: 0.8 }}
            whileInView={{ rotate: -5, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 60, damping: 14 }}
          />
          <motion.div
            className="relative"
            initial={{ y: 120, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ type: 'spring', stiffness: 70, damping: 15 }}
          >
            <div className="lg:my-6 lg:scale-[1.08]">
              <AppPhone demo={demo} hint={hintFor(current, state)} label="Working Bluvfi app demo, sample data" />
            </div>
          </motion.div>
        </div>
        <div className="lg:hidden">{links}</div>
      </div>
    </section>
  )
}
