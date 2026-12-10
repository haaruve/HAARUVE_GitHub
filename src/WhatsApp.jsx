import { useEffect, useState } from 'react'
import { siWhatsapp } from 'simple-icons'
import { CONTACT } from './content.js'

export default function WhatsApp() {
  // Steps aside while the visitor scrolls down through the page, so it never sits over words being read; back on the
  // first scroll up, near the top and at the end.
  const [away, setAway] = useState(false)
  useEffect(() => {
    let last = scrollY
    const onScroll = () => {
      const y = scrollY
      const end = y + innerHeight >= document.documentElement.scrollHeight - 80
      if (Math.abs(y - last) > 8) setAway(y > last && y > innerHeight && !end)
      if (end) setAway(false)
      last = y
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <aside aria-label="Quick contact">
    <a
      href={CONTACT.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      // Same bottom inset and 44px row as the hero's tagline (App.jsx), so the two sit on one line.
      // Phones get the icon alone, so it covers less of the page.
      tabIndex={away ? -1 : undefined}
      className={`whatsapp ${away ? 'pointer-events-none translate-y-24 opacity-0' : ''} fixed bottom-10 right-6 z-40 inline-flex h-11 w-11 items-center justify-center gap-2 rounded-full bg-[#25D366] font-albert text-sm font-medium text-black transition duration-300 hover:scale-105 motion-reduce:transition-none sm:bottom-12 sm:w-auto sm:px-5 md:bottom-16 md:right-12 lg:right-16`}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d={siWhatsapp.path} />
      </svg>
      <span className="hidden sm:inline">Contact us</span>
    </a>
    </aside>
  )
}
