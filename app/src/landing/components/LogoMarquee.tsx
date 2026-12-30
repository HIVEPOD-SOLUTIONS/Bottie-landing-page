import { partnerGroups, partners } from '../content'

type Logo = { name: string; logo: string; wide?: boolean; dark?: boolean }

const logos: Logo[] = [
  ...partners.map(({ name, logo, mark }) => ({ name, logo, wide: !mark })),
  ...partnerGroups.flatMap((group) => group.items),
].filter((item) => item.logo.startsWith('/partners/'))

const half = Math.ceil(logos.length / 2)
const rows = [logos.slice(0, half), logos.slice(half)]

/** Two rows of partner logos that scroll by themselves in opposite directions. */
export function LogoMarquee() {
  return (
    <div className="space-y-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      {rows.map((row, r) => (
        <ul key={r} className={`flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none ${r ? '[animation-direction:reverse]' : ''}`}>
          {[...row, ...row].map((item, i) => (
            <li
              key={i}
              aria-hidden={i >= row.length}
              className={`mr-4 flex h-[76px] shrink-0 items-center gap-3 rounded-[18px] px-6 ${item.dark ? 'bg-ink' : 'bg-white ring-1 ring-inset ring-line'}`}
            >
              <img
                src={item.logo}
                alt={item.wide ? item.name : ''}
                className={item.wide ? 'h-7 w-auto max-w-[130px] object-contain' : 'size-9 rounded-[8px] object-contain'}
              />
              {!item.wide && <span className="whitespace-nowrap text-[17px] font-medium">{item.name}</span>}
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}
