import { useEffect, useRef } from 'react'
import { REDUCED } from './ui.js'


// A background video plays while it is in view and rests while it is not. With reduced motion it waits to be asked.
// Returns a toggle for the visitor; their pause sticks. A browser that refuses autoplay (a phone saving power or data)
// leaves the poster up, and onRefused lets the page show something else.
export default function useViewportVideo(ref, onRefused) {
  const wanted = useRef(!REDUCED)
  useEffect(() => {
    const v = ref.current
    const seen = new IntersectionObserver((entries) => {
      if (!entries.at(-1).isIntersecting) v.pause()
      else if (wanted.current) v.play().catch((e) => { if (e.name === 'NotAllowedError') onRefused?.() })
    }, { threshold: 0.2 })
    seen.observe(v)
    return () => seen.disconnect()
  }, [ref, onRefused])
  return () => {
    const v = ref.current
    wanted.current = v.paused
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }
}
