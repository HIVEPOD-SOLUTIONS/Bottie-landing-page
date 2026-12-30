import { useEffect, useMemo, useRef, useState } from 'react'
import { answer } from './assistant'
import type { Product } from './data'

export type Order = { product: Product; amount: number; status: 'ready' | 'paying' | 'done' | 'cancelled' }
export type Message = { from: 'you' | 'bluvfi'; text: string; order?: Order }
export type Purchase = { brand: string; title: string; amount: number; when: string }
export type Goal = 'browse' | 'ask' | 'approve' | 'history' | 'spark'

export type AppState = {
  screen: 'signup' | 'home' | 'crypto' | 'profile' | 'spark'
  homeTab: 'Bills' | 'Invest' | 'Banking' | 'History'
  /** Second half of the Bills and Invest toggles: Browse and Market. */
  browsing: boolean
  sheet: 'none' | 'chat' | 'wallet' | 'catalog'
  messages: Message[]
  thinking: boolean
  listening: boolean
  draft: string
  wallets: { EVM: number; Arc: number; Solana: number }
  purchases: Purchase[]
  positions: { ticker: string; value: number }[]
  streak: number
  collected: boolean
  /** Guided steps the visitor has finished. */
  goals: Goal[]
}

export const startState: AppState = {
  screen: 'home',
  homeTab: 'Bills',
  browsing: false,
  sheet: 'none',
  messages: [],
  thinking: false,
  listening: false,
  draft: '',
  wallets: { EVM: 120, Arc: 25, Solana: 80 },
  purchases: [
    { brand: 'Netflix', title: 'Netflix gift card', amount: 15, when: 'Yesterday' },
    { brand: 'Airbnb', title: 'Airbnb gift card', amount: 50, when: '2 days ago' },
    { brand: 'Mobile top-up', title: 'Mobile top-up', amount: 10, when: '3 days ago' },
    { brand: 'Google Play', title: 'Google Play gift card', amount: 25, when: 'Last week' },
  ],
  positions: [
    { ticker: 'AAPL', value: 250 },
    { ticker: 'VOO', value: 100 },
  ],
  streak: 5,
  collected: false,
  goals: [],
}

const reach = (state: AppState, goal: Goal): Goal[] => (state.goals.includes(goal) ? state.goals : [...state.goals, goal])

const setOrder = (state: AppState, index: number, status: Order['status']): Message[] =>
  state.messages.map((message, i) => (i === index && message.order ? { ...message, order: { ...message.order, status } } : message))

function settle(state: AppState, index: number): AppState {
  const order = state.messages[index]?.order
  if (order?.status !== 'paying') return state
  const { product, amount } = order
  const held = state.positions.some(({ ticker }) => ticker === product.brand)
  return {
    ...state,
    messages: setOrder(state, index, 'done'),
    wallets: { ...state.wallets, Solana: state.wallets.Solana - amount },
    purchases: [{ brand: product.brand, title: product.title, amount, when: 'Just now' }, ...state.purchases],
    positions: !product.asset
      ? state.positions
      : held
        ? state.positions.map((position) => (position.ticker === product.brand ? { ...position, value: position.value + amount } : position))
        : [...state.positions, { ticker: product.brand, value: amount }],
    goals: reach(state, 'approve'),
  }
}

/** State and actions for one working copy of the app. */
export function useAppDemo(initial: Partial<AppState> = {}) {
  const [state, setState] = useState<AppState>(() => ({ ...startState, ...initial }))
  const timers = useRef(new Set<number>())

  useEffect(() => {
    const running = timers.current
    return () => running.forEach(clearTimeout)
  }, [])

  const act = useMemo(() => {
    const patch = (next: Partial<AppState>) => setState((now) => ({ ...now, ...next }))
    const later = (delay: number, run: () => void) => {
      const id = window.setTimeout(() => {
        timers.current.delete(id)
        run()
      }, delay)
      timers.current.add(id)
    }
    const stop = () => {
      timers.current.forEach(clearTimeout)
      timers.current.clear()
    }

    const ask = (question: string) => {
      const text = question.trim()
      if (!text) return
      setState((now) => ({
        ...now,
        sheet: 'chat',
        draft: '',
        listening: false,
        thinking: true,
        messages: [...now.messages, { from: 'you', text }],
        goals: reach(now, 'ask'),
      }))
      later(1100, () =>
        setState((now) => {
          const { text: reply, order } = answer(text, now)
          return { ...now, thinking: false, messages: [...now.messages, { from: 'bluvfi', text: reply, order: order && { ...order, status: 'ready' } }] }
        }),
      )
    }

    /** Types into the chat box letter by letter, then sends. */
    const type = (text: string) => {
      patch({ sheet: 'chat', listening: false })
      for (let i = 1; i <= text.length; i++) later(i * 32, () => patch({ draft: text.slice(0, i) }))
      later(text.length * 32 + 350, () => ask(text))
    }

    return {
      patch,
      ask,
      type,
      reset: (next: Partial<AppState> = {}) => {
        stop()
        setState({ ...startState, ...next })
      },
      /** Drops anything still queued, such as half-typed text. */
      halt: () => {
        stop()
        patch({ draft: '', thinking: false, listening: false })
      },
      go: (screen: AppState['screen']) => patch({ screen, sheet: 'none' }),
      openTab: (homeTab: AppState['homeTab']) =>
        setState((now) => ({
          ...now,
          screen: 'home',
          sheet: 'none',
          homeTab,
          browsing: false,
          goals: homeTab === 'History' && now.goals.includes('approve') ? reach(now, 'history') : now.goals,
        })),
      browse: (browsing: boolean) => setState((now) => ({ ...now, browsing, goals: browsing && now.homeTab === 'Bills' ? reach(now, 'browse') : now.goals })),
      talk: () => {
        patch({ sheet: 'chat', listening: true, draft: '' })
        later(1900, () => ask('Top up my phone with $10'))
      },
      pay: (index: number) => {
        setState((now) => {
          const order = now.messages[index]?.order
          if (order?.status !== 'ready') return now
          // An older card can ask for more than what is left.
          if (order.amount > now.wallets.Solana) {
            return { ...now, messages: [...setOrder(now, index, 'cancelled'), { from: 'bluvfi', text: 'Your Solana wallet no longer covers that. Add USDC and ask me again.' }] }
          }
          return { ...now, messages: setOrder(now, index, 'paying') }
        })
        later(1200, () => setState((now) => settle(now, index)))
        later(2400, () =>
          setState((now) => {
            const order = now.messages[index]?.order
            if (order?.status !== 'done') return now
            const text = order.product.asset ? `Done. ${order.product.brand} is in your portfolio.` : `Done. Your ${order.product.title} is ready, and it is in your History.`
            return { ...now, messages: [...now.messages, { from: 'bluvfi', text }] }
          }),
        )
      },
      cancel: (index: number) => setState((now) => ({ ...now, messages: setOrder(now, index, 'cancelled') })),
      collect: () => setState((now) => (now.collected ? now : { ...now, collected: true, streak: now.streak + 1, goals: reach(now, 'spark') })),
      addMoney: (amount: number, network: string) =>
        setState((now) => {
          const wallet = network === 'Solana' ? 'Solana' : 'EVM'
          return { ...now, sheet: 'none', wallets: { ...now.wallets, [wallet]: now.wallets[wallet] + amount } }
        }),
    }
  }, [])

  return { state, act }
}

export type AppDemo = ReturnType<typeof useAppDemo>
