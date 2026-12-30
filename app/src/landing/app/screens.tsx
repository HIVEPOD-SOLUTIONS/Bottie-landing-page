import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { brandLogo } from '../content'
import { ease } from '../motion'
import { useApp } from './context'
import { askFor, coins, productFor, stocks, usd } from './data'
import { Btn, Change, Hint, Icon, Label, Logo, SharOrb } from './parts'
import type { AppState } from './useAppDemo'

// `data-item` marks blocks that the scroll story staggers in.

const card = 'rounded-[16px] border border-app-line bg-app-1'
const sparkCard = 'flex w-full items-center gap-3 rounded-[14px] border border-[#8fb0ff]/30 bg-app-blue/15'

export function SignUp() {
  const { act } = useApp()
  const enter = () => act.go('home')
  return (
    <div className="flex size-full flex-col justify-center px-5">
      <img data-item src={brandLogo} alt="" className="mx-auto size-14 rounded-[14px]" />
      <p data-item className="mt-6 text-center text-[24px] font-bold tracking-[-0.03em]">Create your account</p>
      <p data-item className="mt-2 text-center text-[14px] text-app-soft">Your AI finance assistant is one step away.</p>
      <div data-item className="mt-9">
        <Btn tone="outline" onClick={enter} className="flex items-center justify-center gap-2">
          <svg viewBox="0 0 24 24" aria-hidden className="size-[18px]">
            <path fill="#4285f4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h6c-.3 1.4-1 2.5-2.2 3.3v2.8h3.5c2.1-1.9 3.3-4.7 3.3-8.1z" />
            <path fill="#34a853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.8c-1 .7-2.2 1-3.8 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0012 23z" />
            <path fill="#fbbc05" d="M5.8 14c-.4-1.3-.4-2.7 0-4V7.2H2.2a11 11 0 000 9.7z" />
            <path fill="#ea4335" d="M12 5.5c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 002.2 7.2L5.8 10C6.7 7.4 9.1 5.5 12 5.5z" />
          </svg>
          Continue with Google
        </Btn>
      </div>
      <p data-item className="my-4 flex items-center gap-3 text-[13px] text-app-soft">
        <span className="h-px flex-1 bg-app-line" /> or <span className="h-px flex-1 bg-app-line" />
      </p>
      <p data-item className="rounded-[12px] bg-app-2 px-4 py-3 text-[15px] text-app-text">maya@example.com</p>
      <div data-item className="mt-3">
        <Btn onClick={enter}>Continue with email</Btn>
      </div>
      <div data-item className="mt-3">
        <Btn tone="outline" onClick={enter}>Sign in with passkey</Btn>
      </div>
    </div>
  )
}

function SparkCard() {
  const { state, act } = useApp()
  return (
    <button type="button" data-item onClick={() => act.go('spark')} className={`${sparkCard} relative px-3 py-2.5`}>
      <Hint name="spark-card" />
      <SharOrb size={52} />
      <span className="flex-1">
        <Label className="whitespace-nowrap text-[10px] tracking-[0.04em] text-app-soft">Daily Spark · {state.streak} day streak</Label>
        <span className="mt-0.5 block text-[15px] font-semibold">{state.collected ? 'Collected. Back tomorrow' : 'Tap to collect +12 Shar'}</span>
      </span>
      <span aria-hidden className="text-[22px] text-app-soft">›</span>
    </button>
  )
}

function Stat({ title, value, note }: { title: string; value: string; note: string }) {
  return (
    <div className={`${card} p-2.5`}>
      <p className="text-[12px] leading-tight text-app-soft">{title}</p>
      <p className="mt-1.5 font-space text-[15px] font-bold tracking-[-0.04em]">{value}</p>
      <p className="mt-1 text-[12px] text-app-sage">{note}</p>
    </div>
  )
}

function Toggle({ left, right }: { left: string; right: string }) {
  const { state, act } = useApp()
  return (
    <div data-item className="grid grid-cols-2 gap-2">
      {[left, right].map((name, i) => {
        const on = state.browsing === (i === 1)
        return (
          <button
            key={name}
            type="button"
            aria-pressed={on}
            onClick={() => act.browse(i === 1)}
            className={`relative rounded-full py-2 text-center text-[14px] transition-colors ${on ? 'bg-app-blue text-white' : 'bg-app-2 text-app-soft'}`}
          >
            {i === 1 && <Hint name="browse" round="rounded-full" />}
            {name}
          </button>
        )
      })}
    </div>
  )
}

function Row({ logo, title, note, value, status }: { logo: string; title: string; note: string; value: string; status: ReactNode }) {
  return (
    <motion.li layout="position" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease }} className={`${card} flex items-center gap-3 p-3`}>
      <Logo name={logo} size={36} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14px] font-semibold">{title}</span>
        <span className="block text-[12px] text-app-soft">{note}</span>
      </span>
      <span className="text-right">
        <span className="block font-space text-[13px] font-bold">{value}</span>
        <span className="block text-[11px] text-app-sage">{status}</span>
      </span>
    </motion.li>
  )
}

function Bills() {
  const { state, act } = useApp()
  return (
    <>
      <div data-item className={`${card} border-app-sage/25 p-4`}>
        <Label>Digital products</Label>
        <p className="mt-1 flex items-baseline gap-2">
          <span className="font-space text-[30px] font-bold leading-tight">{state.purchases.length}</span>
          <span className="text-[14px] text-app-sage">purchased</span>
        </p>
        <p className="mb-3 text-[12px] text-app-soft">Gift cards · Mobile top-ups · eSIM data plans</p>
        <Btn onClick={() => act.ask('Find me a good gift card')}>Ask AI to find products</Btn>
      </div>
      <Toggle left="My Bills" right="Browse" />
      {state.browsing ? (
        [
          ['Bitrefill', 'USDC', 'Gift cards, mobile top-ups & eSIM data plans — 10,000+ products worldwide'],
          ['Cryptorefills', 'USDC · No gas', 'Gift cards, mobile top-ups & eSIMs — 10,000+ brands in 180 countries'],
        ].map(([name, badge, note]) => (
          <button key={name} data-item type="button" onClick={() => act.patch({ sheet: 'catalog' })} className={`${card} flex w-full items-center gap-3 p-3.5`}>
            <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-white p-2 text-[18px] font-bold text-ink">
              {name === 'Bitrefill' ? <img src="/partners/bitrefill.svg" alt="" /> : 'C'}
            </span>
            <span className="flex-1">
              <span className="flex flex-wrap items-center gap-1.5 text-[15px] font-semibold">
                {name}
                <span className="rounded-full bg-[#4ade80]/10 px-2 py-0.5 text-[11px] font-normal text-[#4ade80]">{badge}</span>
              </span>
              <span className="mt-0.5 block text-[12px] leading-snug text-app-soft">{note}</span>
            </span>
            <span aria-hidden className="text-[22px] text-app-soft">›</span>
          </button>
        ))
      ) : (
        <div data-item>
          <Label>Recent purchases</Label>
          <ul className="mt-2 space-y-2">
            {state.purchases.slice(0, 3).map(({ brand, title, amount, when }, i) => (
              <Row key={state.purchases.length - i} logo={brand} title={title} note={when} value={usd(amount)} status="Completed" />
            ))}
          </ul>
        </div>
      )}
    </>
  )
}

function Invest() {
  const { state, act } = useApp()
  const total = state.positions.reduce((sum, { value }) => sum + value, 0)
  return (
    <>
      <div className={`${card} p-4`}>
        <Label>Portfolio value</Label>
        <p className="mt-1 font-space text-[28px] font-bold leading-tight">{usd(total)}</p>
        <p className="mb-3 text-[12px] text-app-soft">{state.positions.length} positions</p>
        <Btn onClick={() => act.ask('Tell me about my portfolio')}>Ask AI for advice</Btn>
      </div>
      <Toggle left="My Portfolio" right="Market" />
      {state.browsing ? (
        Object.entries(stocks).slice(0, 6).map(([ticker, { name, price, day }]) => (
          <button key={ticker} type="button" onClick={() => act.ask(askFor(productFor(ticker)))} className={`${card} flex w-full items-center gap-3 p-3`}>
            <Logo name={ticker} size={36} />
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold">{ticker}</span>
              <span className="block truncate text-[12px] text-app-soft">{name}</span>
            </span>
            <span className="text-right">
              <span className="block text-[14px] font-semibold">{usd(price)}</span>
              <Change value={day} />
            </span>
          </button>
        ))
      ) : (
        <ul className="space-y-2">
          {state.positions.map(({ ticker, value }) => (
            <Row
              key={ticker}
              logo={ticker}
              title={ticker}
              note={stocks[ticker] ? `${(value / stocks[ticker].price).toFixed(4)} shares` : 'Private market'}
              value={usd(value)}
              status={stocks[ticker] && <Change value={stocks[ticker].day} />}
            />
          ))}
        </ul>
      )}
    </>
  )
}

function History() {
  const { state } = useApp()
  return (
    <>
      <div data-item className={`${card} p-4`}>
        <Label>Total transacted</Label>
        <p className="mt-1 font-space text-[28px] font-bold leading-tight">{usd(state.purchases.reduce((sum, { amount }) => sum + amount, 0))}</p>
        <p className="text-[12px] text-app-soft">{state.purchases.length} transactions</p>
      </div>
      <ul data-item className="space-y-2">
        {state.purchases.map(({ brand, title, amount, when }, i) => (
          <Row key={state.purchases.length - i} logo={brand} title={title} note={when} value={usd(amount)} status="Completed" />
        ))}
      </ul>
    </>
  )
}

const homeTabs: [AppState['homeTab'], string][] = [
  ['Bills', '🧾'],
  ['Invest', '📈'],
  ['Banking', '🏦'],
  ['History', '💳'],
]

export function Home() {
  const { state, act, hint } = useApp()
  const scroller = useRef<HTMLDivElement>(null)
  const tabs = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  // Bring the open tab into view, and whatever the guide is pointing at.
  useEffect(() => {
    const box = scroller.current
    if (!box || !tabs.current) return
    const untouched = first.current && state.homeTab === 'Bills' && !state.browsing && hint !== 'browse'
    const behavior = first.current ? 'instant' : 'smooth'
    first.current = false
    if (!untouched) box.scrollTo({ top: tabs.current.offsetTop - 60, behavior })
    if (hint !== 'spark-card') return
    // The card sits at the top; leave time to read the list first.
    const timer = setTimeout(() => box.scrollTo({ top: 0, behavior: 'smooth' }), 2600)
    return () => clearTimeout(timer)
  }, [state.homeTab, state.browsing, hint])

  return (
    <div className="relative size-full">
      <div ref={scroller} className="size-full overflow-y-auto px-4 pb-24 pt-[60px] [scrollbar-width:none]">
        <div className="flex items-center justify-between">
          <span aria-hidden className="grid size-9 place-items-center rounded-full border border-app-line bg-app-2 text-[14px] font-semibold">M</span>
          <Label>Bluvfi</Label>
          <button type="button" aria-label="Open chat" onClick={() => act.patch({ sheet: 'chat' })} className="grid size-9 place-items-center text-app-soft">
            <Icon name="chat" className="size-5" />
          </button>
        </div>
        <p className="mt-4 text-[24px] font-bold tracking-[-0.03em]">Good morning, Maya 👋</p>
        <div className="mt-4 grid grid-cols-[1fr_1fr_116px] gap-2">
          <Stat title="Digital Products" value={String(state.purchases.length)} note="purchased" />
          <Stat title="Portfolio" value={usd(state.positions.reduce((sum, { value }) => sum + value, 0))} note={`${state.positions.length} positions`} />
          <button type="button" onClick={() => act.patch({ sheet: 'wallet' })} className={`${card} p-2.5 text-[12px]`}>
            <span className="text-app-soft">Wallets</span>
            {Object.entries(state.wallets).map(([name, value]) => (
              <span key={name} className="mt-1 flex justify-between text-app-soft">
                {name} <span className="font-space font-bold tracking-[-0.06em] text-app-text">{usd(value)}</span>
              </span>
            ))}
            <span className="mt-1 block text-app-sage">+ Add</span>
          </button>
        </div>
        <div className="mt-3">
          <SparkCard />
        </div>
        <div className="mt-3 flex gap-2 overflow-hidden">
          {coins.slice(0, 2).map(({ symbol, logo, price, day }) => (
            <button key={symbol} type="button" onClick={() => act.go('crypto')} className={`${card} min-w-0 flex-1 px-2.5 py-2`}>
              <span className="flex items-center gap-1.5 text-[12px] text-app-soft">
                <img src={`/app-logos/${logo}.png`} alt="" className="size-[18px] rounded-full" />
                {symbol}
                <span className="ml-auto whitespace-nowrap">
                  <Change value={day} />
                </span>
              </span>
              <span className="mt-1 block text-[14px] font-semibold">{usd(price)}</span>
            </button>
          ))}
          <button type="button" onClick={() => act.go('crypto')} className={`${card} px-3 text-[13px] font-semibold`}>
            All
          </button>
        </div>
        <div ref={tabs} role="group" aria-label="Home sections" className="mt-5 grid grid-cols-4 gap-1 border-b border-app-line pb-2">
          {homeTabs.map(([name, icon]) => {
            const on = name === state.homeTab
            return (
              <button
                key={name}
                type="button"
                aria-pressed={on}
                onClick={() => act.openTab(name)}
                className={`relative rounded-[12px] py-2 text-center text-[12.5px] transition-colors ${on ? 'bg-app-blue text-white' : 'text-app-soft'}`}
              >
                <Hint name={`${name}-tab`} />
                <span aria-hidden className="block text-[16px] leading-tight">{icon}</span>
                {name}
              </button>
            )
          })}
        </div>
        <div className="mt-4 space-y-3">
          {state.homeTab === 'Bills' && <Bills />}
          {state.homeTab === 'Invest' && <Invest />}
          {state.homeTab === 'History' && <History />}
          {state.homeTab === 'Banking' && (
            <div className={`${card} p-7 text-center`}>
              <p aria-hidden className="text-[38px]">🏦</p>
              <p className="text-[18px] font-semibold">Banking is coming soon</p>
              <p className="mt-2 text-[14px] text-app-soft">Add funds and withdraw to your bank, right from the app.</p>
            </div>
          )}
        </div>
      </div>
      <div className="absolute inset-x-4 bottom-3 flex items-center rounded-full border border-app-line bg-app-1 pr-2 shadow-[0_8px_24px_rgb(0_0_0/0.5)]">
        <button type="button" onClick={() => act.patch({ sheet: 'chat' })} className="flex-1 py-3 pl-5 text-[14px] text-app-soft">
          Ask Bluvfi anything…
        </button>
        <button type="button" aria-label="Talk to Bluvfi" onClick={act.talk} className="grid size-10 place-items-center text-app-soft">
          <Icon name="mic" className="size-5" />
        </button>
      </div>
    </div>
  )
}

export function Crypto() {
  const { act } = useApp()
  const still = useReducedMotion()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState('')
  const [drift, setDrift] = useState<Record<string, number>>({})

  // Sample prices move a little, the way the live list does.
  useEffect(() => {
    if (still) return
    const timer = setInterval(() => {
      const { symbol } = coins[[0, 1, 3][Math.floor(Math.random() * 3)]]
      setDrift((now) => ({ ...now, [symbol]: (Math.random() - 0.5) * 0.002 }))
    }, 1500)
    return () => clearInterval(timer)
  }, [still])

  const q = query.trim().toLowerCase()
  const shown = coins.filter(({ symbol, name }) => symbol.toLowerCase().includes(q) || name.toLowerCase().includes(q))

  return (
    <div className="flex size-full flex-col px-4 pt-[60px]">
      <p className="text-[24px] font-bold tracking-[-0.03em]">Crypto</p>
      <p className="text-[12px] text-app-soft">Every coin on the market, live</p>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search coin name or ticker"
        aria-label="Search coins"
        className="mt-3 w-full rounded-[14px] border border-app-line bg-app-1 px-4 py-2.5 text-[16px] text-app-text placeholder:text-app-faint"
      />
      <ul className="mt-3 flex-1 space-y-2 overflow-y-auto pb-4 [scrollbar-width:none]">
        {shown.map(({ symbol, name, logo, price, day, hour, week, cap }, i) => (
          <li key={symbol} className={card}>
            <button type="button" aria-expanded={open === symbol} onClick={() => setOpen(open === symbol ? '' : symbol)} className="w-full p-3">
              <span className="flex items-center gap-3">
                <img src={`/app-logos/${logo}.png`} alt="" className="size-9 rounded-full" />
                <span className="flex-1">
                  <span className="block text-[15px] font-semibold leading-tight">{symbol}</span>
                  <span className="text-[12px] text-app-soft">
                    {name}
                    {!q && ` · #${i + 1}`}
                  </span>
                </span>
                <span className="text-right">
                  <motion.span
                    key={drift[symbol] ?? 0}
                    initial={drift[symbol] ? { color: drift[symbol] > 0 ? '#8fae82' : '#e05252' } : false}
                    animate={{ color: '#f2f0e8' }}
                    transition={{ duration: 1 }}
                    className="block text-[15px] font-bold tabular-nums"
                  >
                    {usd(price * (1 + (drift[symbol] ?? 0)))}
                  </motion.span>
                  <Change value={day} prefix="24h" />
                </span>
              </span>
              <span className="mt-2 flex gap-3 text-[12px] text-app-soft">
                <Change value={hour} prefix="1h" />
                <Change value={week} prefix="7d" />
                <span>Cap {cap}</span>
              </span>
            </button>
            {open === symbol && (
              <div className="px-3 pb-3">
                <Btn onClick={() => act.ask(`Price of ${symbol}`)}>Ask Bluvfi about {symbol}</Btn>
              </div>
            )}
          </li>
        ))}
        {!shown.length && <li className="py-10 text-center text-[14px] text-app-soft">No coins match “{query}”.</li>}
      </ul>
    </div>
  )
}

export function Profile() {
  const { state, act } = useApp()
  const [copied, setCopied] = useState('')
  const links = [
    ['Daily Spark', 'Collect Shar every day and keep your streak', () => act.go('spark')],
    ['Activity', 'Everything you bought, in one list', () => act.openTab('History')],
  ] as const
  return (
    <div className="size-full space-y-3 overflow-y-auto px-4 pb-6 pt-[64px] [scrollbar-width:none]">
      <div className="flex items-center gap-4 border-b border-app-line pb-4">
        <span aria-hidden className="grid size-12 place-items-center rounded-full border border-app-line bg-app-2 text-[18px] font-semibold">M</span>
        <div>
          <p className="text-[18px] font-semibold">Maya</p>
          <p className="text-[12px] text-app-soft">maya@example.com</p>
        </div>
      </div>
      {links.map(([title, note, open]) => (
        <button key={title} type="button" onClick={open} className={`${sparkCard} px-3.5 py-3`}>
          <span className="flex-1">
            <span className="block text-[15px] font-semibold">{title}</span>
            <span className="text-[12px] text-app-soft">{note}</span>
          </span>
          <span aria-hidden className="text-[22px] text-app-soft">›</span>
        </button>
      ))}
      {[
        ['EVM wallet', '0x1111...1111'],
        ['Solana wallet', '111111...1111'],
      ].map(([name, address]) => (
        <div key={name} className="pt-1">
          <Label>{name}</Label>
          <button type="button" onClick={() => setCopied(name)} className="mt-1 flex items-center gap-2 font-space text-[14px]">
            {address} <span className="font-dm text-[12px] text-app-sage">{copied === name ? 'Copied ✓' : 'Copy'}</span>
          </button>
        </div>
      ))}
      <div className="pt-1">
        <Label>Balances</Label>
        <ul className="mt-1">
          {Object.entries(state.wallets).map(([name, value]) => (
            <li key={name} className="flex justify-between py-1.5 text-[14px]">
              <span className="font-space text-[12px] uppercase text-app-soft">{name} USDC</span>
              <span className="font-semibold">{usd(value)}</span>
            </li>
          ))}
        </ul>
      </div>
      <Btn onClick={() => act.patch({ sheet: 'wallet' })}>Add money</Btn>
    </div>
  )
}

export function Spark() {
  const { state, act } = useApp()
  return (
    <div className="flex size-full flex-col px-4 pt-[60px]">
      <div className="relative flex h-9 items-center justify-center">
        <button type="button" aria-label="Back to Home" onClick={() => act.go('home')} className="absolute left-0 grid size-9 place-items-center rounded-full border border-app-line bg-app-1">
          <Icon name="back" className="size-4" />
        </button>
        <p className="text-[18px] font-semibold">Daily Spark</p>
      </div>
      <div className="mt-4 rounded-[16px] border border-[#8fb0ff]/30 bg-app-1 px-4 pb-5 pt-2 text-center">
        <button type="button" aria-label="Tap the orb to collect" onClick={act.collect} className="relative mx-auto w-fit">
          <motion.span className="block" animate={state.collected ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={{ duration: 0.7, ease }}>
            <SharOrb size={210} />
          </motion.span>
          <AnimatePresence>
            {state.collected && (
              <motion.span
                initial={{ opacity: 0, y: 20, scale: 0.6 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="absolute inset-x-0 bottom-3 text-center font-space text-[22px] font-bold text-app-text"
              >
                +12 Shar
              </motion.span>
            )}
          </AnimatePresence>
        </button>
        <motion.p key={state.streak} initial={{ scale: 1.5 }} animate={{ scale: 1 }} className="text-[46px] font-bold leading-none">
          {state.streak}
        </motion.p>
        <Label className="mt-2 text-[11px] tracking-[0.08em] text-app-soft">Day streak</Label>
        <div aria-hidden className="mt-4 flex justify-center gap-2.5">
          {['T', 'F', 'S', 'S', 'M', 'T', 'W'].map((day, i) => {
            const on = (i > 0 && i < 6) || (i === 6 && state.collected)
            return (
              <span key={i} className="text-center font-space text-[10px] text-app-soft">
                <span className={`mb-1 block size-5 rounded-full border transition-colors duration-500 ${on ? 'border-app-bright bg-[#4352ff]' : i === 6 ? 'border-app-text' : 'border-app-line bg-app-2'}`} />
                {day}
              </span>
            )
          })}
        </div>
        <p className="mb-4 mt-4 text-[14px] text-app-soft">{state.collected ? 'Come back tomorrow to keep it going.' : 'Keep your 5-day streak going: tap the orb.'}</p>
        <Btn hint="collect" disabled={state.collected} onClick={act.collect}>
          {state.collected ? 'Collected' : 'Collect + 12 Shar'}
        </Btn>
      </div>
    </div>
  )
}
