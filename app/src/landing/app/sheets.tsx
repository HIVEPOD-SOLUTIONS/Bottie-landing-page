import { motion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { brandLogo } from '../content'
import { ease } from '../motion'
import { useApp } from './context'
import { askFor, networks, products, suggestions, usd } from './data'
import { Btn, Hint, Icon, Label, Logo, PayCard, Thinking } from './parts'

function Sheet({ label, top, children }: { label: string; top: string; children: ReactNode }) {
  const { act } = useApp()
  const close = () => act.patch({ sheet: 'none', listening: false })
  return (
    <motion.div className="absolute inset-0 z-10" initial={{ backgroundColor: 'rgb(0 0 0 / 0)' }} animate={{ backgroundColor: 'rgb(0 0 0 / 0.6)' }} exit={{ backgroundColor: 'rgb(0 0 0 / 0)' }}>
      <span aria-hidden className="absolute inset-0" onClick={close} />
      <motion.div
        role="group"
        aria-label={label}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ duration: 0.4, ease }}
        onKeyDown={(event) => event.key === 'Escape' && close()}
        className={`absolute inset-x-0 bottom-0 flex flex-col overflow-hidden rounded-t-[24px] border-t border-app-line bg-app-0 ${top}`}
      >
        <span aria-hidden className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-app-3" />
        <button type="button" aria-label={`Close ${label.toLowerCase()}`} onClick={close} className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-app-2 text-app-soft">
          <Hint name="close" round="rounded-full" />
          <Icon name="close" className="size-4" />
        </button>
        {children}
      </motion.div>
    </motion.div>
  )
}

export function ChatSheet() {
  const { state, act } = useApp()
  const { messages, thinking, listening, draft } = state
  const list = useRef<HTMLDivElement>(null)
  const last = messages[messages.length - 1]
  const idle = !thinking && !listening && last?.order?.status !== 'ready' && last?.order?.status !== 'paying'

  // Grow the scroll position with the conversation, without moving the page.
  useEffect(() => {
    const box = list.current
    if (box) box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' })
  }, [messages, thinking])

  return (
    <Sheet label="Chat" top="top-[92px]">
      <img src={brandLogo} alt="" className="mx-auto mt-3 size-8 shrink-0 rounded-[8px]" />
      <div ref={list} role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 pb-3 pt-4 [scrollbar-width:none]">
        {!messages.length && (
          <div className="py-3">
            <p className="text-[23px] font-bold tracking-[-0.03em]">Good morning, Maya. 👋</p>
            <p className="mt-3 text-[15px] leading-relaxed text-app-soft">I'm Bluvfi, your financial assistant. Ask me to buy a gift card, look up a stock or check your balance.</p>
          </div>
        )}
        {messages.map(({ from, text, order }, i) => (
          <div key={i} data-item>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }}>
              {from === 'you' ? (
                <p className="ml-auto w-fit max-w-[82%] rounded-[22px] bg-app-blue px-4 py-2.5 text-[14px] text-white">{text}</p>
              ) : (
                <p className="max-w-[92%] text-[14px] leading-relaxed">{text}</p>
              )}
              {order && (
                <div className="mt-2.5">
                  <PayCard order={order} index={i} />
                </div>
              )}
            </motion.div>
          </div>
        ))}
        {thinking && <Thinking />}
      </div>
      {idle && (
        <div className="flex shrink-0 gap-2 overflow-x-auto px-4 pb-2 pt-1 [scrollbar-width:none]">
          {suggestions.map((text, i) => (
            <button key={text} type="button" onClick={() => act.ask(text)} className="relative shrink-0 whitespace-nowrap rounded-full border border-app-line bg-app-1 px-3.5 py-2 text-[13px]">
              {i === 0 && <Hint name="ask" round="rounded-full" />}
              {text}
            </button>
          ))}
        </div>
      )}
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (!thinking) act.ask(draft)
        }}
        className="flex shrink-0 items-center gap-2 px-4 pb-4 pt-1"
      >
        {listening ? (
          <span className="flex h-[46px] flex-1 items-center justify-center gap-1 rounded-full border border-app-line bg-app-1" role="status" aria-label="Listening">
            {[12, 22, 30, 16, 26, 34, 18, 28, 14, 24, 32, 16].map((height, i) => (
              <motion.span key={i} className="w-1 rounded-full bg-app-bright" style={{ height }} animate={{ scaleY: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.07 }} />
            ))}
          </span>
        ) : (
          <input
            value={draft}
            onChange={(event) => act.patch({ draft: event.target.value })}
            placeholder="Ask Bluvfi anything…"
            aria-label="Message Bluvfi"
            maxLength={120}
            className="h-[46px] min-w-0 flex-1 rounded-full border border-app-line bg-app-1 px-5 text-[16px] text-app-text placeholder:text-app-faint"
          />
        )}
        {draft ? (
          <button type="submit" aria-label="Send" className="grid size-[42px] shrink-0 place-items-center rounded-full bg-app-blue text-white">
            <Icon name="send" className="size-5" />
          </button>
        ) : (
          <button type="button" aria-label="Talk to Bluvfi" disabled={listening || thinking} onClick={act.talk} className="grid size-[42px] shrink-0 place-items-center text-app-soft">
            <Icon name="mic" className="size-5" />
          </button>
        )}
      </form>
    </Sheet>
  )
}

export function WalletSheet() {
  const { state, act } = useApp()
  const [tab, setTab] = useState<'Buy' | 'Balances'>('Buy')
  const [amount, setAmount] = useState('50')
  const [network, setNetwork] = useState('Solana')
  const value = Math.min(5000, Math.max(11, Number(amount) || 0))
  return (
    <Sheet label="Wallet" top="top-[92px]">
      <div className="flex-1 space-y-3 overflow-y-auto px-5 pb-5 pt-4 [scrollbar-width:none]">
        <p className="text-[22px] font-bold tracking-[-0.03em]">Wallet</p>
        <div className="flex gap-2">
          {(['Buy', 'Balances'] as const).map((name) => (
            <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)} className={`rounded-full px-4 py-2 text-[13px] ${tab === name ? 'bg-app-blue text-white' : 'bg-app-2 text-app-soft'}`}>
              {name}
            </button>
          ))}
        </div>
        {tab === 'Balances' ? (
          <ul>
            {Object.entries(state.wallets).map(([name, held]) => (
              <li key={name} className="flex justify-between border-b border-app-line py-3 text-[15px]">
                <span className="text-app-soft">{name} USDC</span>
                <span className="font-space font-bold">{usd(held)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <p className="rounded-[12px] border border-app-line bg-app-1 p-3.5 text-[13px] leading-relaxed text-app-soft">
              Buy USDC directly into your Bluvfi wallet with a card, Apple Pay, or Google Pay. No external wallet needed.
            </p>
            <Label>Amount (USD)</Label>
            <input
              value={amount}
              onChange={(event) => setAmount(event.target.value.replace(/[^\d.]/g, ''))}
              inputMode="decimal"
              maxLength={7}
              aria-label="Amount in dollars"
              className="w-full rounded-[12px] border border-app-line bg-app-1 px-4 py-2.5 font-space text-[16px] text-app-text"
            />
            <p className="text-[12px] text-app-soft">Minimum $11. Lower amounts are rounded up.</p>
            <Label>Network</Label>
            <div className="flex flex-wrap gap-2">
              {networks.map((name) => (
                <button key={name} type="button" aria-pressed={network === name} onClick={() => setNetwork(name)} className={`rounded-full px-3 py-1.5 text-[13px] ${network === name ? 'bg-app-blue text-white' : 'bg-app-2 text-app-soft'}`}>
                  {name}
                </button>
              ))}
            </div>
            <Btn onClick={() => act.addMoney(value, network)}>
              Buy {usd(value)} USDC on {network}
            </Btn>
          </>
        )}
      </div>
    </Sheet>
  )
}

export function CatalogSheet() {
  const { act } = useApp()
  return (
    <Sheet label="Products" top="top-[92px]">
      <div className="px-5 pt-4">
        <p className="text-[22px] font-bold tracking-[-0.03em]">Digital products</p>
        <p className="text-[12px] text-app-soft">A few examples. Tap one to buy it.</p>
      </div>
      <ul className="mt-3 grid flex-1 grid-cols-2 content-start gap-2 overflow-y-auto px-4 pb-5 [scrollbar-width:none]">
        {products
          .filter(({ asset }) => !asset)
          .map((product) => (
            <li key={product.brand}>
              <button type="button" onClick={() => act.ask(askFor(product))} className="w-full rounded-[14px] border border-app-line bg-app-1 p-3 active:scale-[0.97]">
                <Logo name={product.brand} />
                <span className="mt-2.5 block truncate text-[14px] font-semibold">{product.brand}</span>
                <span className="font-space text-[12px] text-app-soft">{usd(product.price)}</span>
              </button>
            </li>
          ))}
      </ul>
    </Sheet>
  )
}
