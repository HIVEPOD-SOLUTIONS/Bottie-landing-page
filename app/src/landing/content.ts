// All copy and data for the landing page lives here.

export const workflowSteps = [
  ['Sign up in one step', 'Use Google, your email or a passkey. Your wallet is made for you, with no seed phrase to write down.'],
  ['Find what you need', 'Gift cards, mobile top-ups and eSIMs live under Bills. Stocks and ETFs live under Invest.'],
  ['Ask, then approve', 'Say "Buy a Netflix gift card". Bluvfi prepares it and shows the amount. You tap Pay, or Cancel.'],
  ['See where it went', 'Every purchase lands in History, with your totals next to it.'],
]

export const features = [
  ['AI chat', 'Ask in plain words. Bluvfi finds products, checks your balance and prepares a payment for you to approve.'],
  ['Voice input', 'Tap the microphone and talk. It becomes the same request you could have typed.'],
  ['Your approval', 'The assistant cannot spend by itself. Every payment shows the amount first and waits for your tap.'],
  ['Built-in wallet', 'Sign in with Google, email or a passkey and your wallet is ready. The keys stay yours.'],
  ['Add money', 'Buy USDC inside the app with a card, Apple Pay or Google Pay, on the network you pick.'],
  ['Live crypto prices', 'Every coin on the market in one list. Search by name or ticker, then ask about it.'],
  ['One history', 'What you buy by tap and what you buy by chat end up in the same list.'],
  ['Daily Spark', 'Tap the orb once a day to collect Shar, the reward points in Bluvfi. Keep the streak going to earn more.'],
]

export const integrations = [
  ['Bill and asset payments', 'Payment modal', 'Transfers USDC gaslessly from the Privy wallet via arcKit.send().'],
  ['Chat bill confirm', 'Bill confirmation card', 'Runs the same send path from an inline AI confirmation card.'],
  ['Chat investment confirm', 'Asset confirmation card', 'Executes purchases from chat and updates the portfolio.'],
  ['Funding sheet', 'Fund wallet sheet', 'Supports Arc AppKit Send and Bridge tabs for USDC top ups.'],
  ['Payment request', 'Asks what needs to be paid', 'Bluvfi checks the payment details before money moves.'],
  ['Payment confirmation', 'Marks the payment as done', 'After you approve, Bluvfi confirms the payment and adds it to your history.'],
]

export const setupItems = [
  ['AI', 'Vercel AI SDK v6 with OpenAI GPT 4o mini for chat and OpenAI Whisper for voice transcription.'],
  ['Wallets and chain', 'Privy embedded EOA wallets, wagmi v2, viem, Arc AppKit — chain-agnostic, works across all supported mainnets.'],
  ['Data', 'React context plus localStorage for UI state, Neon Postgres and Drizzle ORM for payment history.'],
  ['Environment', 'Privy, Alchemy, Neon, OpenAI, Circle buyer private key, seller address, and app URL variables.'],
]

export type Partner = { name: string; tag: string; logo: string; copy: string; mark?: boolean }
export type StackItem = { name: string; logo: string; copy: string; wide?: boolean; dark?: boolean }

export const partners: Partner[] = [
  { name: 'Privy', tag: 'Auth', logo: '/partners/privy.png', mark: true, copy: 'Email and passkey sign in with embedded EVM and Solana wallets.' },
  { name: 'Arc', tag: 'Payments', logo: '/partners/arc.svg', copy: 'Arc AppKit powers the USDC wallet, cross chain bridging, and x402 nanopayments.' },
  { name: 'Circle', tag: 'Payments', logo: '/partners/circle.svg', copy: 'USDC and Circle Gateway settle every payment.' },
  { name: 'Bitrefill', tag: 'Gift cards and bills', logo: '/partners/bitrefill.svg', mark: true, copy: 'Gift cards, eSIMs, and mobile top ups paid in USDC.' },
  // { name: 'Credible Finance', tag: 'Banking', logo: '/partners/credible-finance.svg', copy: 'On ramp, off ramp, collections, and remittance.' },
  { name: 'XRPL', tag: 'XRP Ledger', logo: '/partners/xrpl.svg', copy: 'XRP wallets and swaps on the XRP Ledger.' },
  { name: 'xStocks', tag: 'Real world assets', logo: '/partners/xstocks.svg', mark: true, copy: 'Tokenized stocks on Solana.' },
  { name: 'NEAR Intents', tag: 'XRP Ledger', logo: '/partners/near-intents.png', mark: true, copy: 'Cross chain swap routing for XRP.' },
]

export const partnerGroups: { title: string; items: StackItem[] }[] = [
  {
    title: 'AI and language models',
    items: [
      { name: 'OpenAI', logo: '/partners/openai.png', copy: 'Primary AI chat.' },
      { name: 'Google Gemini', logo: '/partners/gemini.svg', copy: 'Activity narration, weekly insights, and voice transcription.' },
      { name: 'Qwen', logo: '/partners/qwen.png', copy: 'Alibaba DashScope alternative LLM with a model fallback chain.' },
    ],
  },
  {
    title: 'Blockchain infrastructure',
    items: [
      { name: 'Alchemy', logo: '/partners/alchemy.svg', copy: 'RPC nodes for Base and Solana.' },
      { name: 'Helius', logo: '/partners/helius.png', copy: 'Solana mainnet RPC for Flash Trade.' },
      { name: 'QuickNode', logo: '/partners/quicknode.png', copy: 'Solana mainnet RPC for Flash Trade.' },
      { name: 'MagicBlock', logo: '/partners/magicblock.svg', wide: true, dark: true, copy: 'Solana ephemeral rollup for Flash Trade perpetuals.' },
    ],
  },
  {
    title: 'Payments',
    items: [
      { name: 'x402 Protocol', logo: '/partners/x402.svg', wide: true, copy: 'HTTP 402 micropayment standard on EVM.' },
      { name: 'Solana Pay', logo: '/partners/solana-pay.svg', copy: 'Solana Pay Kit and MPP for Solana micropayments.' },
      { name: 'SpherePay', logo: '/partners/spherepay.svg', wide: true, copy: 'Payment infrastructure API.' },
      { name: 'Fuze Finance', logo: '/partners/fuze.svg', wide: true, dark: true, copy: 'Crypto and fiat global finance.' },
    ],
  },
  {
    title: 'DeFi and trading',
    items: [
      { name: 'Flash Trade', logo: '/partners/flash-trade.webp', wide: true, dark: true, copy: 'Solana perpetuals trading.' },
      { name: 'Velvet Capital', logo: '/partners/velvet.svg', copy: 'DeFi index vaults on Base.' },
      { name: 'dYdX v4', logo: '/partners/dydx.png', copy: 'Perpetuals DEX, read only indexer.' },
      { name: '0x Protocol', logo: '/partners/0x.png', copy: 'DEX aggregator for EVM swap quotes.' },
      { name: 'Doma Protocol', logo: '/partners/doma.svg', copy: 'DeFi REST and GraphQL.' },
      { name: 'Yo Protocol', logo: '/partners/yo.png', copy: 'Yield vaults on Solana.' },
    ],
  },
  {
    title: 'Real world assets, XRP, and banking',
    items: [
      { name: 'GRAIL by Oro', logo: '/partners/oro.png', copy: 'Gold trading on Solana.' },
      { name: 'Bluvfi XRPL Service', logo: '/Bluvfiv2.jpg', copy: 'Internal microservice for XRP wallets and swaps.' },
      { name: 'Ripple Payments ODL', logo: '/partners/ripple.png', copy: 'Cross border payments via RippleNet, in development.' },
    ],
  },
  {
    title: 'Compute, entertainment, and data',
    items: [
      { name: 'Nosana', logo: '/partners/nosana.svg', copy: 'Decentralized GPU cloud on Solana.' },
      { name: 'Roaster', logo: '/partners/roaster.svg', copy: 'AI rap battle platform with Solana wagering.' },
      { name: 'CoinMarketCap', logo: '/partners/coinmarketcap.png', copy: 'Live crypto price ticker.' },
      { name: 'Google AdMob', logo: '/partners/admob.png', copy: 'Interstitial and rewarded ads on Android.' },
      { name: 'Neon', logo: '/partners/neon.png', copy: 'Serverless PostgreSQL via Drizzle ORM.' },
    ],
  },
  {
    title: 'Developer platform',
    items: [
      { name: 'Capacitor', logo: '/partners/capacitor.png', copy: 'Native Android wrapper.' },
      { name: 'Serwist', logo: '/partners/serwist.png', wide: true, dark: true, copy: 'PWA service worker.' },
      { name: 'Model Context Protocol', logo: '/partners/mcp.svg', copy: "Connects to Bitrefill's MCP endpoint." },
      { name: 'Wagmi', logo: '/partners/wagmi.svg', wide: true, copy: 'EVM wallet connection.' },
      { name: 'viem', logo: '/partners/viem.svg', wide: true, copy: 'EVM transaction building.' },
      { name: 'AWS Amplify', logo: '/partners/amplify.png', copy: 'CI/CD and web hosting.' },
      { name: 'Vercel', logo: '/partners/vercel.svg', wide: true, copy: 'Deployment and weekly cron jobs.' },
      { name: 'Upstash', logo: '/partners/upstash.png', copy: 'Redis anti replay store for Solana MPP payments.' },
    ],
  },
]

export const securityLayers = [
  ['Encryption at rest', 'Data Encryption', 'Sensitive account, payment, and activity records are protected with modern encryption practices designed for resilient data storage.'],
  ['Sensitive channels', 'End to End Encryption', 'Private communications and wallet related flows are designed to reduce exposure while requests move through the Bluvfi experience.'],
  ['API and webhooks', 'API Security', 'Server endpoints use authorization checks, signed payload patterns, and request validation to reduce tampering risk during transmission.'],
]

export const securityOperations = [
  ['Non Custodial Design', 'Bluvfi is designed around embedded wallets and user confirmation, so users keep control of funds where payment execution applies.'],
  ['Cloud Infrastructure', 'The platform is built for highly available cloud environments with industry standard operational security practices.'],
  ['Continuous Monitoring', 'Payment, API, and application activity can be monitored for anomalies, abuse patterns, and unexpected settlement behavior.'],
  ['Access Controls', 'Administrative systems are designed around role based access controls, least privilege permissions, and multi factor authentication.'],
]

export const faqs = [
  {
    q: 'What is Bluvfi, in plain English?',
    a: 'Bluvfi is a mobile first AI financial assistant that helps you buy gift cards, mobile top-ups, eSIMs and investments by chat or tap. You stay in control because every action still asks for confirmation before payment.',
  },
  {
    q: 'Is my money safe?',
    a: 'Yes. Payments come from your embedded wallet only after you confirm them. Bluvfi keeps crypto details out of the way, records history, and uses the same checked payment path for chat and button actions.',
  },
  {
    q: 'How is this different from just using an AI chatbot?',
    a: 'A chatbot only talks. Bluvfi can prepare real purchases and investments, then show a confirmation card so you can approve the action in the same app.',
  },
  {
    q: 'Can I stop the AI anytime?',
    a: 'Yes. The AI queues actions for confirmation. Nothing is paid just because the AI suggests it, and cancelled payments are treated as normal user cancellations.',
  },
  {
    q: 'Is Bluvfi ready to use right now?',
    a: 'Yes, on Android. Get it on Google Play, or join the waitlist below to hear from us.',
  },
]

export type CatalogItem = { name: string; group: 'Gift cards' | 'Mobile top-ups' | 'eSIMs' | 'Stocks' | 'ETFs' | 'Private markets' }

const items = (group: CatalogItem['group'], names: string[]): CatalogItem[] => names.map((name) => ({ name, group }))

/** Examples of what the app can buy; the real catalogs are far longer. */
export const catalog: CatalogItem[] = [
  ...items('Gift cards', ['Netflix', 'Airbnb', 'Spotify', 'Amazon', 'Google Play', 'Hotels.com', 'Uber', 'Steam', 'PlayStation', 'Walmart']),
  ...items('Mobile top-ups', ['MTN', 'Airtel', 'Vodacom', 'Safaricom']),
  ...items('eSIMs', ['Travel eSIM']),
  ...items('Stocks', ['AAPL', 'TSLA', 'GOOGL', 'MSFT', 'NVDA', 'AMZN']),
  ...items('ETFs', ['SPY', 'QQQ', 'VOO']),
  ...items('Private markets', ['SPACEX']),
]

export const isAsset = (item: CatalogItem) => ['Stocks', 'ETFs', 'Private markets'].includes(item.group)

export const playStore = 'https://play.google.com/store/apps/details?id=com.bluvfi.xyz'
export const apkRelease = 'https://github.com/HIVEPOD-SOLUTIONS/Bluvfi-app/releases/latest'

export const navLinks = [
  ['How it works', '#how-it-works'],
  ['Try it', '#try'],
  ['Features', '#features'],
  ['Catalog', '#catalog'],
  ['Partners', '#partners'],
  ['Security', '#security'],
  ['FAQ', '#faq'],
]
