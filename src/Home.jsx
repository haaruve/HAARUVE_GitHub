// The way home, top left on every page: the wordmark at the top, which turns into the bird once you scroll.
export default function Home({ mark }) {
  const fade = 'transition duration-300 ease-out motion-reduce:transition-none'
  return (
    <a href="#home" aria-label="HAARUVE, home" className="relative flex h-11 min-w-11 items-center tracking-tight text-white">
      <span aria-hidden="true" className={`${fade} ${mark ? '-translate-y-2 opacity-0' : ''}`}>HAARUVE</span>
      <img src="assets/logo-bird.png" alt="" width="107" height="160" className={`absolute left-0 h-[40px] w-auto ${fade} ${mark ? '' : 'translate-y-2 scale-75 opacity-0'}`} />
    </a>
  )
}
