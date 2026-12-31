import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { brandLogos } from '../brandLogos'
import { ease } from '../motion'
import { useApp } from './context'
import { usd } from './data'
import type { Order } from './useAppDemo'

export function Label({ children, className = 'text-[11px] tracking-[0.08em] text-app-soft' }: { children: ReactNode; className?: string }) {
  return <p className={`font-space uppercase ${className}`}>{children}</p>
}

/** Ring that pulses around the control the guide wants tapped next. */
export function Hint({ name, round = 'rounded-[14px]' }: { name: string; round?: string }) {
  const { hint } = useApp()
  if (hint !== name) return null
  return (
    <motion.span
      aria-hidden
      data-hint
      className={`pointer-events-none absolute -inset-[3px] z-10 border-[3px] border-sun ${round}`}
      animate={{ opacity: [1, 0.35, 1], scale: [1, 1.03, 1] }}
      transition={{ repeat: Infinity, duration: 1.3 }}
    />
  )
}

const tones = {
  blue: 'bg-app-blue text-white',
  sage: 'bg-app-sage text-app-0',
  outline: 'border border-app-line text-app-text',
}

export function Btn({ tone = 'blue', hint, className = '', children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: keyof typeof tones; hint?: string }) {
  return (
    <button
      type="button"
      {...rest}
      className={`relative w-full rounded-[12px] px-3 py-[11px] text-center text-[14px] font-semibold transition-[opacity,scale] active:scale-[0.97] disabled:opacity-55 ${tones[tone]} ${className}`}
    >
      {hint && <Hint name={hint} />}
      {children}
    </button>
  )
}

const files = '/app-logos/'

/** Real brand artwork. `fill` images are already tiles; the rest are marks that need some room. */
const images: Record<string, { src: string; fill?: boolean }> = {
  Netflix: { src: `${files}netflix.png`, fill: true },
  Airbnb: { src: `${files}airbnb.png`, fill: true },
  Amazon: { src: `${files}amazon.png` },
  'Google Play': { src: `${files}googleplay.png` },
  'Hotels.com': { src: `${files}hotels.png`, fill: true },
  Uber: { src: `${files}uber.png`, fill: true },
  Steam: { src: `${files}steam.png` },
  PlayStation: { src: `${files}playstation.png` },
  Walmart: { src: `${files}walmart.png` },
  MTN: { src: `${files}mtn.png` },
  Airtel: { src: `${files}airtel.svg` },
  Vodacom: { src: `${files}vodacom.svg` },
  Safaricom: { src: `${files}safaricom.png` },
  // Travel eSIMs are sold through Bitrefill.
  'Travel eSIM': { src: '/partners/bitrefill.svg' },
  Bitrefill: { src: '/partners/bitrefill.svg' },
  Cryptorefills: { src: `${files}cryptorefills.png`, fill: true },
  TSLA: { src: `${files}tesla.png` },
  AMZN: { src: `${files}amazon.png` },
  MSFT: { src: `${files}msft.png`, fill: true },
  SPY: { src: `${files}spy.png`, fill: true },
  QQQ: { src: `${files}qqq.png`, fill: true },
  VOO: { src: `${files}voo.png`, fill: true },
  SPACEX: { src: `${files}spacex.png`, fill: true },
}

/** Brand logo in a rounded tile: the app's own image, a brand mark, or an initial. */
export function Logo({ name, size = 40 }: { name: string; size?: number }) {
  const mark = brandLogos[name]
  const image = images[name]
  return (
    <span aria-hidden style={{ width: size, height: size }} className="grid shrink-0 place-items-center overflow-hidden rounded-[10px] bg-white text-ink">
      {image ? (
        <img src={image.src} alt="" className={image.fill ? 'size-full object-cover' : 'size-[78%] object-contain'} />
      ) : mark ? (
        <svg viewBox="0 0 24 24" fill={mark.color} className="size-[64%]">
          <path d={mark.path} />
        </svg>
      ) : (
        <span className="font-semibold" style={{ fontSize: size * 0.42 }}>
          {name.slice(0, 1)}
        </span>
      )}
    </span>
  )
}

export function Icon({ name, className = 'size-6' }: { name: 'home' | 'crypto' | 'chat' | 'profile' | 'mic' | 'back' | 'close' | 'send'; className?: string }) {
  const paths = {
    home: <path d="M3 9l7-6 7 6v7a1 1 0 01-1 1h-4v-5H8v5H4a1 1 0 01-1-1V9z" />,
    crypto: (
      <>
        <circle cx="10" cy="10" r="7.5" />
        <path d="M8 6v8M12 6v8M7 8h5a1.5 1.5 0 010 3H7m0 0h5.5a1.5 1.5 0 010 3H7" />
      </>
    ),
    chat: <path d="M18 10c0 4.418-3.582 8-8 8a7.96 7.96 0 01-4-.107L2 19l1.107-4A7.96 7.96 0 012 10C2 5.582 5.582 2 10 2s8 3.582 8 8z" />,
    profile: (
      <>
        <circle cx="10" cy="6.5" r="3.5" />
        <path d="M3 18c.8-3.6 3.8-6 7-6s6.2 2.4 7 6" />
      </>
    ),
    mic: (
      <>
        <rect x="7.2" y="2" width="5.6" height="10" rx="2.8" />
        <path d="M4.5 9.5a5.5 5.5 0 0011 0M10 15v3" />
      </>
    ),
    back: <path d="M12 4l-6 6 6 6" />,
    close: <path d="M5 5l10 10M15 5L5 15" />,
    send: <path d="M10 16V4M5 9l5-5 5 5" />,
  }
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {paths[name]}
    </svg>
  )
}

/** Shar: the app's glowing orb with its trail, redrawn from SharOrb.tsx. */
export function SharOrb({ size, lit = true }: { size: number; lit?: boolean }) {
  const id = useId()
  const still = useReducedMotion()
  const breathe = still || !lit ? undefined : { repeat: Infinity, repeatType: 'mirror' as const, duration: 2.4, ease: 'easeInOut' as const }
  return (
    <span aria-hidden className="relative block shrink-0" style={{ width: size, height: size }}>
      <motion.svg viewBox="0 0 100 100" className="absolute inset-0 size-full" animate={breathe && { opacity: [0.72, 1], scale: [0.94, 1.06] }} transition={breathe}>
        <defs>
          <radialGradient id={`${id}h`} cx="56" cy="44" r="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8fb0ff" stopOpacity=".55" />
            <stop offset=".45" stopColor="#0a0ae8" stopOpacity=".28" />
            <stop offset="1" stopColor="#0a0ae8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="56" cy="44" r="46" fill={`url(#${id}h)`} />
      </motion.svg>
      <motion.svg viewBox="0 0 100 100" className="absolute inset-0 size-full" animate={breathe && { y: [-size * 0.02, size * 0.02] }} transition={breathe}>
        <defs>
          <radialGradient id={`${id}c`} cx="51" cy="38" r="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff" />
            <stop offset=".28" stopColor="#f4f8ff" />
            <stop offset=".62" stopColor="#9db8ff" />
            <stop offset="1" stopColor="#4352ff" />
          </radialGradient>
          <linearGradient id={`${id}t`} x1="6" y1="80" x2="46" y2="52" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9db8ff" stopOpacity="0" />
            <stop offset="1" stopColor="#9db8ff" stopOpacity=".75" />
          </linearGradient>
        </defs>
        <path d="M5 82C20 77 33 66 46 53C40 67 28 78 5 82Z" fill={`url(#${id}t)`} />
        <circle cx="20" cy="72" r="1.3" fill="#f4f8ff" opacity=".55" />
        <circle cx="31" cy="66" r="1" fill="#f4f8ff" opacity=".7" />
        <circle cx="56" cy="44" r="21" fill="none" stroke="#9db8ff" strokeOpacity=".3" strokeWidth=".8" />
        <circle cx="56" cy="44" r="14.5" fill={`url(#${id}c)`} />
        <ellipse cx="51.5" cy="38.5" rx="4.2" ry="3" fill="#fff" opacity=".85" />
      </motion.svg>
    </span>
  )
}

export function Change({ value, prefix = '' }: { value: number; prefix?: string }) {
  return (
    <span className={`text-[11px] ${value < 0 ? 'text-app-red' : 'text-app-sage'}`}>
      {prefix} {value < 0 ? '▼' : '▲'} {Math.abs(value).toFixed(2)}%
    </span>
  )
}

const frames = ['✦', '✧', '✶', '✷', '✸', '✹', '✺', '✻']
const phrases = ['Looking things up', 'Working on it', 'Crunching numbers']

export function Thinking() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setTick((now) => now + 1), 120)
    return () => clearInterval(timer)
  }, [])
  return (
    <p className="flex items-center gap-2 text-[14px] text-app-soft">
      <span aria-hidden className="w-4 text-app-sage">{frames[tick % frames.length]}</span>
      {phrases[Math.floor(tick / 9) % phrases.length]}...
    </p>
  )
}

/** The app's approval card, from BitrefillPaymentCard and StockTradeCard. */
export function PayCard({ order, index }: { order: Order; index: number }) {
  const { act } = useApp()
  const { product, amount, status } = order
  if (status === 'done') {
    return (
      <motion.p
        initial={{ scale: 0.94 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.35, ease }}
        className="rounded-[14px] border border-app-sage/25 bg-app-sage/10 p-4 text-[14px] text-app-sage"
      >
        {product.asset ? `✓ Bought ${usd(amount)} of ${product.brand}` : '✓ Payment sent — confirming with Bitrefill…'}
      </motion.p>
    )
  }
  if (status === 'cancelled') return <p className="rounded-[14px] border border-app-line bg-app-1 p-4 text-[12px] text-app-soft">Payment cancelled.</p>
  return (
    <div className="space-y-3 rounded-[14px] border border-app-line bg-app-1 p-4">
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-semibold">{product.asset ? `Buy ${product.brand}` : 'Confirm Payment'}</p>
        {!product.asset && <span className="text-[11px] text-app-soft">Expires in 15m</span>}
      </div>
      <div className="flex items-center gap-3">
        <Logo name={product.brand} size={36} />
        <span className="text-[14px]">{product.title}</span>
      </div>
      <div className="flex items-center justify-between rounded-[10px] bg-app-0 p-3">
        <span className="text-[12px] text-app-soft">Amount</span>
        <span className="font-space text-[14px] font-bold">{amount.toFixed(2)} USDC</span>
      </div>
      <div className="grid grid-cols-[2fr_3fr] gap-2">
        <Btn tone="outline" disabled={status === 'paying'} onClick={() => act.cancel(index)}>
          Cancel
        </Btn>
        <Btn tone="sage" hint="pay" disabled={status === 'paying'} onClick={() => act.pay(index)}>
          {status === 'paying' ? 'Paying…' : product.asset ? 'Confirm buy' : `Pay ${amount.toFixed(2)} USDC`}
          <span data-tap aria-hidden className="absolute right-3 top-1/2 -mt-5 size-10 rounded-full bg-sun opacity-0" />
        </Btn>
      </div>
    </div>
  )
}
