import { useCallback, useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Home from './Home.jsx'
import useViewportVideo from './useOffscreenPause.js'
import { REDUCED, SKIP } from './ui.js'
import { CONTACT } from './content.js'

// The owner's 8-second brand reveal: 1080p, no sound, about 4 MB. It ends on the HAARUVE wordmark and loops.
const VIDEO_URL = 'assets/hero.mp4'

// The HAARUVE wordmark is the way home, so there is no Home link. Each link lands on the start of its section.
export const NAV_LINKS = [['Services', '#horizon'], ['Our work', '#reel'], ['Team', '#team'], ['Contact', '#contact']]

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const video = useRef(null)
  const [paused, setPaused] = useState(REDUCED)
  const [refused, setRefused] = useState(false)
  const refuse = useCallback(() => setRefused(true), [])
  const toggleVideo = useViewportVideo(video, refuse)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The open menu: Escape closes it and returns focus to its button, the page under it stays still, and it never
  // stays open when the screen turns wide enough for the desktop links.
  const menuButton = useRef(null)
  useEffect(() => {
    if (!mobileMenuOpen) return
    const wide = matchMedia('(min-width: 768px)')
    const close = () => setMobileMenuOpen(false)
    const onKey = (e) => e.key === 'Escape' && (close(), menuButton.current?.focus())
    document.documentElement.style.overflow = 'hidden'
    document.documentElement.dataset.menu = ''
    addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => {
      document.documentElement.style.overflow = ''
      delete document.documentElement.dataset.menu
      removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [mobileMenuOpen])

  const solid = scrolled && !mobileMenuOpen

  return (
    <header id="home" className="relative h-[100svh] w-full overflow-hidden bg-black font-albert">
      <video
        aria-hidden="true"
        tabIndex={-1} /* Firefox otherwise makes the video a Tab stop */
        ref={video}
        className="hero-film absolute inset-0 h-full w-full object-cover object-center" /* tall screens: see index.css */
        src={VIDEO_URL}
        autoPlay={!REDUCED}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        onPlaying={() => setRefused(false)}
        poster="assets/hero-poster.jpg"
        muted
        loop
        playsInline
      />
      {/* Autoplay refused (iPhone Low Power Mode, data savers): the same film as a moving picture, which needs no tap. */}
      {refused && (
        <picture>
          <source media="(max-aspect-ratio: 4/5)" srcSet="assets/hero-loop-tall.webp" />
          <img src="assets/hero-loop-wide.webp" alt="" className="hero-film absolute inset-0 h-full w-full object-cover object-center" />
        </picture>
      )}
      {/* Eased shading: a little at the top for the nav, and a short fade at the bottom into the black page below. */}
      <div aria-hidden="true" className="scrim pointer-events-none absolute inset-x-0 top-0 h-[22%] [--a:.45] [--dir:to_top]" />
      <div aria-hidden="true" className="scrim pointer-events-none absolute inset-x-0 bottom-0 h-[22%]" />

      <nav
        className={`fixed inset-x-0 top-0 z-30 flex h-[72px] items-center justify-between px-6 transition-[background-color,backdrop-filter] duration-500 md:px-12 lg:px-16 ${
          mobileMenuOpen ? 'bg-transparent' : solid ? 'bg-black/55 backdrop-blur-2xl backdrop-saturate-150' : 'bg-white/[0.04] backdrop-blur-md'
        }`}
      >
        <a href="#about" className={`${SKIP} focus:left-6 focus:top-4 focus:z-10`}>
          Skip to content
        </a>
        <h1 translate="no" onClick={() => setMobileMenuOpen(false)} className="text-lg font-semibold tracking-tight text-white sm:text-xl">
          <Home mark={scrolled && !mobileMenuOpen} />
        </h1>
        <div className="-mr-4 hidden items-center gap-1 md:flex lg:gap-2">
          {NAV_LINKS.map(([link, href]) => (
            <a key={link} href={href} className="rounded-full px-4 py-2 text-sm text-white/80 ring-1 ring-inset ring-transparent transition-colors duration-300 hover:bg-white/10 hover:text-white hover:ring-white/10 focus-visible:bg-white/10 focus-visible:text-white [@media(pointer:coarse)]:py-3">
              {link}
            </a>
          ))}
        </div>

        <button
          ref={menuButton}
          type="button"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="relative z-50 -mr-2 flex h-11 w-11 items-center justify-center text-white transition-transform active:scale-90 md:hidden"
        >
          <Menu className={`absolute transition-[transform,opacity] duration-300 ${mobileMenuOpen ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
          <X className={`absolute transition-[transform,opacity] duration-300 ${mobileMenuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`} />
        </button>
      </nav>

      {/* Slides in from the right, the side the menu button is on. */}
      <div
        inert={!mobileMenuOpen}
        className={`fixed inset-y-0 right-0 z-20 h-[100svh] w-full bg-black/[0.98] backdrop-blur-xl transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:hidden ${
          mobileMenuOpen ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-full opacity-0'
        }`}
      >
        {/* Like end titles: each word rises out of its own line, one after another, the contact line last. */}
        <div className="flex h-full flex-col justify-center px-6">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map(([link, href], i) => (
              <span key={link} className="overflow-hidden py-1">
                <a
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ transitionDelay: mobileMenuOpen ? `${120 + i * 70}ms` : '0ms' }}
                  className={`block text-title text-white/90 transition-[transform,color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-white motion-reduce:transition-none ${mobileMenuOpen ? 'translate-y-0' : 'translate-y-full'}`}
                >
                  {link}
                </a>
              </span>
            ))}
          </div>
          <div
            style={{ transitionDelay: mobileMenuOpen ? '480ms' : '0ms' }}
            className={`mt-10 flex flex-col gap-1 border-t border-white/15 pt-6 text-sm text-white/60 transition-opacity duration-700 motion-reduce:transition-none ${mobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          >
            <a href={`mailto:${CONTACT.email}`} className="py-2 hover:text-white">{CONTACT.email}</a>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="py-2 hover:text-white">{CONTACT.phone}</a>
          </div>
        </div>
      </div>

      {/* A click or tap on the picture pauses it and starts it again; no words or symbols sit on the film. */}
      <div onClick={toggleVideo} className="relative z-10 h-full" />

      {/* Seen only when focused with the keyboard (WCAG 2.2.2: the looping film can be paused). */}
      <button
        type="button"
        onClick={toggleVideo}
        className={`${SKIP} focus:left-1/2 focus:top-24 focus:z-20 focus:-translate-x-1/2 focus:whitespace-nowrap`}
      >
        {paused ? 'Play the background video' : 'Pause the background video'}
      </button>
    </header>
  )
}
