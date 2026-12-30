import { MotionConfig } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'
import { NotificationToasts } from '../components/NotificationCenter'
import { Catalog } from './sections/Catalog'
import { Faq } from './sections/Faq'
import { Features } from './sections/Features'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Infrastructure } from './sections/Infrastructure'
import { Nav } from './sections/Nav'
import { Partners } from './sections/Partners'
import { PaymentPath } from './sections/PaymentPath'
import { PhoneStory } from './sections/PhoneStory'
import { Security } from './sections/Security'
import { Stack } from './sections/Stack'
import { TryIt } from './sections/TryIt'
import { Waitlist } from './sections/Waitlist'

export function LandingPage() {
  // Arriving from another page at /#section: jump once pinned sections have added their height.
  useEffect(() => {
    if (!window.location.hash) return
    let timer = 0
    const jump = () => {
      timer = window.setTimeout(() => {
        ScrollTrigger.refresh()
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
      }, 250)
    }
    if (document.readyState === 'complete') jump()
    else window.addEventListener('load', jump, { once: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('load', jump)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <NotificationToasts />
      <div className="bluvfi-landing overflow-x-clip bg-white font-geist text-[16px] leading-normal text-ink antialiased">
        <Nav />
        <main>
          <Hero />
          <PhoneStory />
          <TryIt />
          <PaymentPath />
          <Features />
          <Catalog />
          <Infrastructure />
          <Partners />
          <Stack />
          <Security />
          <Faq />
          <Waitlist />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
