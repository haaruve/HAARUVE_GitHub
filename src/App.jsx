import { useCallback, useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Home from './Home.jsx'
import useViewportVideo from './useOffscreenPause.js'
import { REDUCED, SKIP } from './ui.js'

// The owner's 8-second brand reveal: 1080p, no sound, about 4 MB. It ends on the HAARUVE wordmark and loops.
const VIDEO_URL = 'assets/hero.mp4'

// The HAARUVE wordmark is the way home, so there is no Home link. Our work lands on the reel (#reel, in Previous work).
const NAV_LINKS = [['Our work', '#reel'], ['Team', '#team'], ['Services', '#horizon'], ['Contact', '#contact']]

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
        <h1 translate="no" className="text-lg font-semibold tracking-tight text-white sm:text-xl">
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
        <div className={`flex h-full flex-col justify-center px-6 transition-[transform,opacity] delay-100 duration-500 ${mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map(([link, href]) => (
              <a key={link} href={href} onClick={() => setMobileMenuOpen(false)} className="py-1 text-title text-white/90 transition-colors hover:text-white">
                {link}
              </a>
            ))}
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
