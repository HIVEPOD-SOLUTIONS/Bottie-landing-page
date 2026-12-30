import type { ReactNode } from 'react'

const key = 'absolute w-[3px] bg-[linear-gradient(90deg,#4b4d5c,#a3a5b3)]'

/** Realistic handset: metal rail, side keys, bezel, island, status bar and home indicator. */
export function PhoneFrame({ children, tone = 'dark', label }: { children: ReactNode; tone?: 'dark' | 'light'; label?: string }) {
  return (
    <div
      role={label ? 'group' : undefined}
      aria-label={label}
      className="relative h-[660px] w-[318px] shrink-0 max-[379px]:[zoom:0.86] rounded-[54px] bg-[linear-gradient(135deg,#d9dbe6_0%,#6d6f7e_18%,#2c2d3a_45%,#7d7f8e_78%,#e4e6ef_100%)] p-[3px] text-left text-ink shadow-float"
    >
      <span aria-hidden className={`${key} -left-[3px] top-[112px] h-7 rounded-l-[3px]`} />
      <span aria-hidden className={`${key} -left-[3px] top-[164px] h-14 rounded-l-[3px]`} />
      <span aria-hidden className={`${key} -left-[3px] top-[232px] h-14 rounded-l-[3px]`} />
      <span aria-hidden className={`${key} -right-[3px] top-[184px] h-20 rotate-180 rounded-l-[3px]`} />
      <div className="size-full rounded-[51px] bg-black p-[9px]">
        <div className={`relative size-full overflow-hidden rounded-[42px] ${tone === 'light' ? 'bg-app-0' : 'bg-white'}`}>
          {children}
          <div data-status aria-hidden className={`pointer-events-none absolute inset-x-0 top-0 z-20 flex h-12 items-center justify-between px-6 text-[14px] font-semibold ${tone === 'light' ? 'text-white' : 'text-ink'}`}>
            <span>9:41</span>
            <span className="absolute left-1/2 top-[11px] flex h-[26px] w-[88px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-2">
              <span className="size-2.5 rounded-full bg-[radial-gradient(circle_at_35%_35%,#3d4a8a,#0b0d1c_65%)]" />
            </span>
            <span className="flex items-center gap-1.5">
              <svg viewBox="0 0 17 11" fill="currentColor" className="w-[17px]">
                <rect y="7" width="3" height="4" rx=".8" />
                <rect x="4.6" y="5" width="3" height="6" rx=".8" />
                <rect x="9.2" y="2.5" width="3" height="8.5" rx=".8" />
                <rect x="13.8" width="3" height="11" rx=".8" />
              </svg>
              <svg viewBox="0 0 25 12" fill="none" className="w-6">
                <rect x=".5" y=".5" width="21" height="11" rx="3.2" stroke="currentColor" opacity=".5" />
                <rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" />
                <path d="M23 4v4c.9-.3 1.5-1.1 1.5-2S23.9 4.3 23 4Z" fill="currentColor" opacity=".5" />
              </svg>
            </span>
          </div>
          <span aria-hidden className={`pointer-events-none absolute bottom-2 left-1/2 z-20 h-1 w-28 -translate-x-1/2 rounded-full ${tone === 'light' ? 'bg-white' : 'bg-ink'}`} />
          <span aria-hidden className="pointer-events-none absolute inset-0 z-30 bg-[linear-gradient(118deg,rgb(255_255_255/0.16)_0%,rgb(255_255_255/0.05)_26%,transparent_26.5%)]" />
        </div>
      </div>
    </div>
  )
}
