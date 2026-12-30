import { coins, productFor, products, stocks, usd, type Product } from './data'
import type { AppState } from './useAppDemo'

type Answer = { text: string; order?: { product: Product; amount: number } }

const words = (text: string) => text.toLowerCase().replace(/[^a-z0-9$.+ ]/g, ' ')

function amountIn(text: string) {
  const match = text.match(/\$\s?(\d+(?:\.\d{1,2})?)/) ?? text.match(/\b(\d+(?:\.\d{1,2})?)\b(?!\s?gb)/)
  return match ? Number(match[1]) : undefined
}

const has = (text: string, word: string) => new RegExp(`(^|\\W)${word.toLowerCase().replace(/[.+]/g, '\\$&')}(\\W|$)`).test(text)

const stockNames: Record<string, string> = { apple: 'AAPL', tesla: 'TSLA', google: 'GOOGL', microsoft: 'MSFT', nvidia: 'NVDA', spacex: 'SPACEX' }

function productIn(text: string): Product | undefined {
  const direct = products.find((product) => has(text, product.brand))
  if (direct) return direct
  if (/top.?up|airtime|recharge/.test(text)) return { ...productFor('MTN'), brand: 'Mobile top-up', title: 'Mobile top-up' }
  if (/e.?sim|roaming|travel data/.test(text)) return productFor('Travel eSIM')
  const company = Object.keys(stockNames).find((name) => has(text, name))
  return company ? productFor(stockNames[company]) : undefined
}

/** The demo's stand-in for the assistant: matches keywords and answers from the sample account. */
export function answer(question: string, state: AppState): Answer {
  const text = words(question)
  const wantsPrice = /price|worth|how much is|how is|doing/.test(text)

  const coin = coins.find(({ symbol, name }) => has(text, symbol) || has(text, name))
  if (coin && !/balance/.test(text)) {
    return { text: `${coin.name} is at ${usd(coin.price)}, ${coin.day < 0 ? 'down' : 'up'} ${Math.abs(coin.day)}% in 24 hours.` }
  }

  const product = productIn(text)
  if (product && wantsPrice && stocks[product.brand]) {
    const { name, price, day } = stocks[product.brand]
    return { text: `${name} is at ${usd(price)}, ${day < 0 ? 'down' : 'up'} ${Math.abs(day)}% today. Want to buy some? Tell me how much.` }
  }
  if (product) {
    const amount = amountIn(text) ?? product.price
    if (amount < 1) return { text: 'The smallest amount I can prepare here is $1.' }
    if (amount > state.wallets.Solana) {
      return { text: `That is ${usd(amount)} and your Solana wallet has ${usd(state.wallets.Solana)}. Add USDC from the Wallets card on Home, or pick a smaller amount.` }
    }
    return { text: `${product.title}, ${usd(amount)}. Check it and approve when you are ready.`, order: { product, amount } }
  }

  if (/balance|wallet|money|how much do i have/.test(text)) {
    const total = Object.values(state.wallets).reduce((sum, value) => sum + value, 0)
    return { text: `You have ${usd(total)} in USDC: ${usd(state.wallets.EVM)} on EVM, ${usd(state.wallets.Arc)} on Arc and ${usd(state.wallets.Solana)} on Solana.` }
  }
  if (/spen[dt]|history|bought|purchase/.test(text)) {
    const total = state.purchases.reduce((sum, { amount }) => sum + amount, 0)
    return { text: `${state.purchases.length} purchases, ${usd(total)} in total. The latest is ${state.purchases[0].title}.` }
  }
  if (/portfolio|invest|stock|advice/.test(text)) {
    const total = state.positions.reduce((sum, { value }) => sum + value, 0)
    return { text: `Your portfolio is ${usd(total)}: ${state.positions.map(({ ticker }) => ticker).join(', ')}. I can look up a price or prepare a buy, like “Buy $20 of NVDA”.` }
  }
  if (/spark|shar|streak|reward/.test(text)) return { text: `Your streak is ${state.streak} days. Open Daily Spark on Home and tap the orb to collect.` }
  if (/product|find|gift|card|bill|what can/.test(text)) return { text: 'I can get gift cards, mobile top-ups and eSIMs, look up prices and buy stocks. Try “Buy a $25 Airbnb gift card”.' }
  if (/^(hi|hey|hello|good)/.test(text.trim())) return { text: 'Hi Maya. What do you need?' }
  return { text: 'This is a demo, so I only know a few things here. Try a gift card, a top-up, an eSIM, a stock or your balance.' }
}
