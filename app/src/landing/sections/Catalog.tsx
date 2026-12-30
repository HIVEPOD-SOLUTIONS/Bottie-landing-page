import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { AppPhone } from '../app/AppPhone'
import { askFor, productFor } from '../app/data'
import { useAppDemo } from '../app/useAppDemo'
import { Heading, Monogram, wrap } from '../components/ui'
import { catalog, isAsset, type CatalogItem } from '../content'

const bills = catalog.filter((item) => !isAsset(item))
const assets = catalog.filter(isAsset)
const half = (list: CatalogItem[], part: 0 | 1) => list.filter((_, i) => i % 2 === part)
const find = (name: string) => catalog.find((item) => item.name === name) as CatalogItem

// The phone flips through these until someone picks a tile.
const tour = ['Netflix', 'NVDA', 'Airbnb', 'AAPL', 'Travel eSIM', 'TSLA'].map(find)

type StreamProps = { items: CatalogItem[]; picked: string; onPick: (item: CatalogItem) => void; reverse?: boolean; vertical?: boolean }

/** A strip of tiles that scrolls by itself and pauses while someone points at it or tabs into it. */
function Stream({ items, picked, onPick, reverse = false, vertical = false }: StreamProps) {
  // Short lists repeat so that one half of the strip is always longer than the window.
  const run = items.length < 7 ? [...items, ...items] : items
  return (
    <div className={vertical ? 'h-full flex-1 overflow-hidden motion-reduce:overflow-y-auto' : 'overflow-hidden motion-reduce:overflow-x-auto'}>
      <ul
        className={`flex hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none ${vertical ? 'animate-marquee-y flex-col' : 'w-max animate-marquee'} ${reverse ? '[animation-direction:reverse]' : ''}`}
      >
        {[...run, ...run].map((item, i) => {
          const repeat = i >= items.length
          const on = item.name === picked
          return (
            <li key={i} aria-hidden={repeat} className={vertical ? 'pb-3' : 'shrink-0 pr-3'}>
              <button
                type="button"
                tabIndex={repeat ? -1 : undefined}
                aria-pressed={on}
                onClick={() => onPick(item)}
                className={`rounded-[20px] transition-[background-color,color,scale] duration-300 active:scale-95 ${vertical ? 'w-full p-4' : 'flex items-center gap-3 px-4 py-3'} ${on ? (isAsset(item) ? 'bg-sun' : 'bg-cobalt text-white') : 'bg-mist hover:bg-tint'}`}
              >
                <Monogram name={item.name} active={isAsset(item)} />
                <span className={vertical ? 'mt-4 block' : 'block whitespace-nowrap'}>
                  <span className="block text-[15px] font-medium leading-tight">{item.name}</span>
                  <span className="mt-0.5 block text-[13px] opacity-75">{item.group}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function Catalog() {
  const stage = useRef<HTMLDivElement>(null)
  const watching = useInView(stage, { amount: 0.3 })
  const still = useReducedMotion()
  const [item, setItem] = useState(tour[0])
  const [touring, setTouring] = useState(true)
  const demo = useAppDemo({ sheet: 'chat' })
  const { act } = demo

  // Each pick starts a fresh request in the app, ready to approve.
  useEffect(() => {
    if (!watching) return
    act.reset({ sheet: 'chat' })
    act.ask(askFor(productFor(item.name)))
  }, [item, watching, act])

  useEffect(() => {
    if (!touring || !watching || still) return
    const timer = setInterval(() => setItem((now) => tour[(tour.indexOf(now) + 1) % tour.length]), 5200)
    return () => clearInterval(timer)
  }, [touring, watching, still])

  const pick = (next: CatalogItem) => {
    setTouring(false)
    setItem(next)
  }

  const shared = { picked: item.name, onPick: pick }

  return (
    <section id="catalog" className="overflow-hidden py-24 sm:py-32">
      <div className={wrap}>
        <Heading title="Gift cards on one side, stocks on the other." copy="A few examples of what you can ask for. Tap one and the app gets it ready to approve." />
      </div>

      <div className="mt-12 space-y-3 lg:hidden">
        <Stream items={bills} {...shared} />
        <Stream items={assets} {...shared} reverse />
      </div>

      <div ref={stage} className={`${wrap} mt-8 flex items-center justify-center gap-10 lg:mt-16 xl:gap-16`}>
        <div className="hidden h-[700px] flex-1 gap-3 [mask-image:linear-gradient(transparent,#000_14%,#000_86%,transparent)] lg:flex">
          <Stream vertical items={half(bills, 0)} {...shared} />
          <Stream vertical items={half(bills, 1)} {...shared} reverse />
        </div>
        <motion.div
          initial={{ y: 140, rotate: -8 }}
          whileInView={{ y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: 'spring', stiffness: 70, damping: 14 }}
        >
          <div onPointerDownCapture={() => setTouring(false)} onFocusCapture={() => setTouring(false)}>
            <AppPhone demo={demo} label="Buying from the catalog in the app, sample data" />
          </div>
        </motion.div>
        <div className="hidden h-[700px] flex-1 gap-3 [mask-image:linear-gradient(transparent,#000_14%,#000_86%,transparent)] lg:flex">
          <Stream vertical items={half(assets, 0)} {...shared} reverse />
          <Stream vertical items={half(assets, 1)} {...shared} />
        </div>
      </div>
    </section>
  )
}
