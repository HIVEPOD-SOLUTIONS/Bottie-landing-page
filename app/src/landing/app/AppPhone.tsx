import { AnimatePresence, motion } from 'framer-motion'
import { PhoneFrame } from '../components/PhoneFrame'
import { AppContext } from './context'
import { Hint, Icon } from './parts'
import { Crypto, Home, Profile, SignUp, Spark } from './screens'
import { CatalogSheet, ChatSheet, WalletSheet } from './sheets'
import { startState, type AppDemo, type AppState } from './useAppDemo'

const screens = { signup: SignUp, home: Home, crypto: Crypto, profile: Profile, spark: Spark }

const tabs = [
  ['Home', 'home'],
  ['Crypto', 'crypto'],
  ['AI Chat', 'chat'],
  ['Profile', 'profile'],
] as const

/** The app's screen at its real proportions (336 x 727), scaled to fit inside PhoneFrame. */
export function AppScreen({ state, act, hint }: AppDemo & { hint?: string }) {
  const Screen = screens[state.screen]
  return (
    <AppContext.Provider value={{ state, act, hint }}>
      <div className="absolute left-0 top-0 flex h-[727px] w-[336px] origin-top-left scale-[0.875] flex-col overflow-hidden bg-app-0 font-dm text-[14px] leading-normal text-app-text [&_:focus-visible]:outline-app-bright">
        <div className="relative min-h-0 flex-1">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={state.screen} className="absolute inset-0" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <Screen />
            </motion.div>
          </AnimatePresence>
          {/* Keeps scrolled content from showing behind the clock. */}
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60px] bg-[linear-gradient(var(--color-app-0)_80%,transparent)]" />
        </div>
        {state.screen !== 'signup' && (
          <nav aria-label="App tabs" className="relative z-20 grid h-[84px] shrink-0 grid-cols-4 border-t border-app-line bg-app-1 pt-2">
            {tabs.map(([name, id]) => {
              const on = id === 'chat' ? state.sheet === 'chat' : state.sheet !== 'chat' && state.screen === id
              return (
                <button
                  key={id}
                  type="button"
                  aria-current={on ? 'page' : undefined}
                  onClick={() => (id === 'chat' ? act.patch({ sheet: 'chat' }) : act.go(id))}
                  className={`relative flex h-[50px] flex-col items-center text-[11.5px] font-semibold transition-colors ${on ? 'text-app-bright' : 'text-[#c9c8bd]'}`}
                >
                  <Hint name={`${id}-tab`} />
                  <Icon name={id} className="mb-0.5 size-6" />
                  {name}
                </button>
              )
            })}
          </nav>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-[84px] top-0 z-10 overflow-hidden [&>*]:pointer-events-auto">
          <AnimatePresence initial={false}>
            {state.sheet === 'chat' && <ChatSheet key="chat" />}
            {state.sheet === 'wallet' && <WalletSheet key="wallet" />}
            {state.sheet === 'catalog' && <CatalogSheet key="catalog" />}
          </AnimatePresence>
        </div>
      </div>
    </AppContext.Provider>
  )
}

const noop = () => {}
const idle = new Proxy({}, { get: () => noop }) as AppDemo['act']

/** A picture of the app in one state: looks the same, ignores taps and the keyboard. */
export function AppStill(state: Partial<AppState>) {
  return (
    <div ref={(node) => node?.setAttribute('inert', '')} className="absolute inset-0">
      <AppScreen state={{ ...startState, ...state }} act={idle} />
    </div>
  )
}

export function AppPhone({ demo, hint, label }: { demo: AppDemo; hint?: string; label: string }) {
  return (
    <PhoneFrame tone="light" label={label}>
      <AppScreen {...demo} hint={hint} />
    </PhoneFrame>
  )
}
