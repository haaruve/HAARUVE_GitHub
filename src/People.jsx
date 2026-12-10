import { ASSOCIATES, TEAM, src } from './content.js'
import { BODY, SECTION } from './ui.js'

// Founders and associates. Founders are name, craft, one paragraph (the owner's brief, 8 December).
// All the words are in content.js; this file is only the two layouts and the one portrait they share.

// Every portrait is the same 4:5 frame, black and white. Where the original is in colour (`colour`), a mouse brings the
// colour back; touch screens keep the approved black and white.
function Portrait({ person, sizes, colour }) {
  const frame = 'aspect-[4/5] w-full rounded-lg sm:rounded-2xl'
  if (!person.img)
    // No photograph supplied yet: initials on a plain tile, never a stand-in face.
    return (
      <div aria-hidden="true" className={`${frame} grid place-items-center bg-white/[0.05] text-title font-light text-white/40 ring-1 ring-inset ring-white/10`}>
        {person.name.split(' ').map((w) => w[0]).join('')}
      </div>
    )
  return (
    <img
      src={src(person.img)}
      srcSet={person.width > 480 ? `${src(`${person.img}-480`)} 480w, ${src(person.img)} ${person.width}w` : undefined}
      sizes={sizes}
      width="800"
      height="1000"
      alt={`Portrait of ${person.name}`}
      loading="lazy"
      className={`${frame} object-cover grayscale ${person.pos ?? 'object-top'} ${colour ? 'motion-safe:transition-[filter] motion-safe:duration-700 [@media(hover:hover)]:group-hover:grayscale-0' : ''}`}
    />
  )
}

// Three across on every screen, phones included, with name, craft and paragraph level across all three. On phones the
// paragraph opens under "About"; from 640px it is shown.
function Founders() {
  return (
    <ul className="mx-auto mt-12 grid max-w-6xl grid-cols-3 gap-x-2 sm:mt-16 sm:gap-x-6 lg:mt-[4.5rem] lg:gap-x-12">
      {TEAM.map((p) => (
        <li key={p.name} className="group row-span-4 grid min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-subgrid">
          <Portrait person={p} colour sizes="(min-width: 1024px) 360px, (min-width: 640px) 220px, 120px" />
          <h3 className="mt-3 text-[15px] font-normal leading-tight sm:mt-5 sm:text-heading lg:mt-6">{p.name}</h3>
          <p className="mt-1.5 [overflow-wrap:anywhere] text-xs leading-snug text-white/55 sm:mt-2 sm:text-[13px] sm:leading-relaxed">
            {p.craft.map((c, i) => (
              <span key={c} className="block sm:inline">
                {i > 0 && <span className="hidden sm:inline"> · </span>}
                {c}
              </span>
            ))}
          </p>
          <div className="mt-2 sm:mt-4">
            {/* Phone columns are too narrow to show the paragraph open, so it is one tap away. */}
            <details className="sm:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center text-xs text-white/70 underline underline-offset-4 [&::-webkit-details-marker]:hidden">About</summary>
              <p className="text-pretty text-xs leading-snug text-white/80">{p.bio}</p>
            </details>
            <p className="hidden text-pretty text-[15px] leading-relaxed text-white/80 sm:block">{p.bio}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

// Smaller than the founders: two across on phones, tablets and narrow windows; four in one row from 1024px. Portrait, name, role, one line, then the credits.
function Associates() {
  return (
    <div className="mx-auto mt-20 max-w-5xl border-t border-white/10 pt-16 sm:mt-28 sm:pt-20 lg:mt-32">
      <header className="story-rise text-center">
        <h2 className="text-balance text-title">Our associates</h2>
        <p className={`mx-auto mt-4 max-w-md ${BODY} text-white/60`}>People whose work we admire, and always look forward to creating with.</p>
      </header>
      <ul className="mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-x-4 gap-y-12 sm:mt-14 sm:gap-x-10 sm:gap-y-16 lg:max-w-none lg:grid-cols-4 lg:gap-x-8">
        {ASSOCIATES.map((a) => (
          <li key={a.name} className="min-w-0">
            <Portrait person={a} sizes="(min-width: 1024px) 230px, (min-width: 640px) 300px, 180px" />
            <h3 className="mt-4 text-[15px] font-normal leading-tight sm:mt-5 sm:text-heading">{a.name}</h3>
            <p className="mt-1 text-[13px] text-white/60 sm:text-sm">{a.role}</p>
            <p className="mt-3 text-[13px] leading-snug text-white/85 sm:text-[15px] sm:leading-relaxed">{a.line}</p>
            <p className="mt-3 text-xs leading-snug text-white/55 sm:text-[13px]">{a.work}</p>
            {a.award && <p className="mt-1.5 text-xs leading-snug text-white/55 sm:text-[13px]">{a.award}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function People() {
  return (
    <section id="team" aria-labelledby="team-title" className={`${SECTION} md:pb-28 [@media(orientation:portrait)_and_(max-width:1100px)]:pt-12 [@media(orientation:portrait)_and_(max-width:1100px)]:scroll-mt-8`}>
      <header className="story-rise mx-auto max-w-5xl text-center">
        <h2 id="team-title" className="text-balance text-title">Who we are</h2>
      </header>
      <Founders />
      <Associates />
    </section>
  )
}
