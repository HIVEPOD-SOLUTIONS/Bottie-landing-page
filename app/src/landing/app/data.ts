import { catalog, isAsset, type CatalogItem } from '../content'

// Sample data for the working copy of the mobile app. Nothing here is a real account or a live price.

export type Coin = { symbol: string; name: string; logo: string; price: number; day: number; hour: number; week: number; cap: string }

export const coins: Coin[] = [
  { symbol: 'BTC', name: 'Bitcoin', logo: 'btc', price: 100000, day: 1.4, hour: 0.2, week: 3.1, cap: '$2.00T' },
  { symbol: 'ETH', name: 'Ethereum', logo: 'eth', price: 3500, day: 2.2, hour: -0.1, week: 4.5, cap: '$420.00B' },
  { symbol: 'USDT', name: 'Tether', logo: 'usdt', price: 1, day: 0, hour: 0, week: 0, cap: '$180.00B' },
  { symbol: 'SOL', name: 'Solana', logo: 'sol', price: 200, day: -1.2, hour: 0.4, week: 2, cap: '$95.00B' },
  { symbol: 'USDC', name: 'USD Coin', logo: 'usdc', price: 1, day: 0, hour: 0, week: 0, cap: '$60.00B' },
]

/** Sample share prices, in dollars. */
export const stocks: Record<string, { name: string; price: number; day: number }> = {
  AAPL: { name: 'Apple Inc.', price: 250, day: 0.8 },
  VOO: { name: 'Vanguard S&P 500 ETF', price: 500, day: 0.3 },
  NVDA: { name: 'NVIDIA Corp.', price: 180, day: 1.9 },
  TSLA: { name: 'Tesla, Inc.', price: 400, day: -1.1 },
  GOOGL: { name: 'Alphabet Inc.', price: 200, day: 0.6 },
  MSFT: { name: 'Microsoft Corp.', price: 450, day: 0.4 },
  AMZN: { name: 'Amazon.com, Inc.', price: 220, day: 0.7 },
  SPY: { name: 'SPDR S&P 500 ETF', price: 600, day: 0.3 },
  QQQ: { name: 'Invesco QQQ Trust', price: 520, day: 0.5 },
}

export type Product = { brand: string; title: string; price: number; asset: boolean }

const kinds: Record<CatalogItem['group'], [suffix: string, price: number]> = {
  'Gift cards': [' gift card', 25],
  'Mobile top-ups': [' top-up', 10],
  eSIMs: ['', 12],
  Stocks: ['', 20],
  ETFs: ['', 20],
  'Private markets': ['', 20],
}

export const products: Product[] = catalog.map((item) => {
  const [suffix, price] = kinds[item.group]
  return { brand: item.name, title: item.name + suffix, price: item.name === 'Netflix' ? 15 : price, asset: isAsset(item) }
})

export const productFor = (brand: string) => products.find((product) => product.brand === brand) as Product

/** What someone would type to buy this. */
export const askFor = ({ title, price, asset }: Product) => (asset ? `Buy $${price} of ${title}` : `Buy a $${price} ${title}`)

export const networks = ['Base', 'Ethereum', 'Arbitrum', 'Optimism', 'Polygon', 'Avalanche', 'Solana']

export const suggestions = ['Buy a $15 Netflix gift card', 'Top up my phone with $10', 'What is my balance?', 'Price of BTC']

export const usd = (value: number) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
