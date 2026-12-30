import { Heading, wrap } from '../components/ui'
import { partners } from '../content'

export function Partners() {
  return (
    <section id="partners" className="py-24 sm:py-32">
      <div className={wrap}>
        <Heading title="Built on names you can look up." copy="Wallets, payments and on chain finance from established providers." />
      </div>

      {/* One row that scrolls by itself; with reduced motion it can be scrolled by hand. */}
      <div className="mt-14 overflow-hidden motion-reduce:overflow-x-auto">
        <ul className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...partners, ...partners].map((partner, i) => (
            <li
              key={i}
              aria-hidden={i >= partners.length}
              className="mr-4 w-[290px] shrink-0 rounded-[24px] border border-line p-7 transition-colors duration-300 hover:border-cobalt hover:bg-tint sm:w-[340px]"
            >
              <div className="flex h-12 items-center">
                <img
                  src={partner.logo}
                  alt=""
                  className={partner.mark ? 'size-12 rounded-[10px] object-contain' : 'h-9 w-auto max-w-[150px] object-contain object-left'}
                />
              </div>
              <h3 className="mt-8 text-[20px] font-medium tracking-[-0.02em]">{partner.name}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-mute">{partner.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
