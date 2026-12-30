import { useEffect } from 'react'

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void }
  }
}

// loadEmbeds() has to run after mount: in an SPA the Tally script has already executed.
export function TallyEmbed() {
  useEffect(() => {
    window.Tally?.loadEmbeds()
  }, [])

  return (
    <iframe
      data-tally-src="https://tally.so/embed/obzra5?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
      loading="lazy"
      width="100%"
      height="387"
      frameBorder="0"
      marginHeight={0}
      marginWidth={0}
      title="Bluvfi Waitlist"
      style={{ maxWidth: '520px', display: 'block' }}
    />
  )
}
