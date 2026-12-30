import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { brandLogo, navLinks, playStore } from '../content'
import { ButtonLink, ease } from '../components/ui'

export function Brand() {
  return (
    <a href="/" className="flex items-center gap-2.5 text-[19px] font-semibold tracking-[-0.03em]">
      <img src={brandLogo} alt="" className="size-9 rounded-[10px]" />
      Bluvfi
    </a>
  )
}

/** `base` is "/" on other pages, so section links lead back to the landing page. */
export function Nav({ base = '' }: { base?: string }) {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })

  // Marks the link whose section crosses the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          const href = `#${entry.target.id}`
          setCurrent((now) => (entry.isIntersecting ? href : now === href ? '' : now))
        }),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    navLinks.forEach(([, href]) => {
      const section = document.querySelector(href)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Brand />
        <nav aria-label="Primary" className="hidden items-center gap-7 text-[15px] lg:flex">
          {navLinks.map(([label, href]) => (
            <a key={href} href={base + href} aria-current={current === href ? 'location' : undefined} className={`relative py-2 transition-colors hover:text-ink ${current === href ? 'text-ink' : 'text-mute'}`}>
              {label}
              {current === href && <motion.span layoutId="nav-mark" transition={{ duration: 0.4, ease }} className="absolute inset-x-0 bottom-0 h-0.5 bg-cobalt" />}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href={playStore}>Get the app</ButtonLink>
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="size-11 rounded-[12px] border border-line lg:hidden"
          >
            <span className="mx-auto flex w-4 flex-col gap-[5px]">
              <span className={`h-0.5 bg-ink transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`h-0.5 bg-ink transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>
      <motion.span aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-cobalt" />
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.35, ease }}
            className="absolute inset-x-0 top-full overflow-hidden border-b border-line bg-white lg:hidden"
          >
            <div className="px-5 pb-6 pt-2 sm:px-8">
              {[...navLinks.map(([label, href]) => [label, base + href]), ['Join waitlist', `${base}#waitlist`], ['Get the app', playStore]].map(([label, href]) => (
                <a key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-line py-4 text-[19px] font-medium">
                  {label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
