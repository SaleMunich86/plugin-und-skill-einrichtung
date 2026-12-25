import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useState } from 'react'
import { chapters, type Mood } from '../site'
import { Facade } from './Facade'
import { Reveal, SectionHead } from './ui'

type Chapter = (typeof chapters)[number]

// Himmel und Lichtquelle je Tageszeit
const skies: Record<Mood, { sky: string; glow: string }> = {
  dawn: {
    sky: 'linear-gradient(180deg, #223a63 0%, #b97f6c 68%, #f3c998 100%)',
    glow: 'radial-gradient(circle at 20% 72%, rgb(255 226 180 / .9), transparent 26%)',
  },
  noon: {
    sky: 'linear-gradient(180deg, #2f86cc 0%, #a8d8f5 100%)',
    glow: 'radial-gradient(circle at 78% 14%, rgb(255 255 255 / .95), transparent 22%)',
  },
  dusk: {
    sky: 'linear-gradient(180deg, #131b38 0%, #70455a 64%, #e59a5c 100%)',
    glow: 'radial-gradient(circle at 82% 76%, rgb(255 190 120 / .85), transparent 26%)',
  },
  night: {
    sky: 'linear-gradient(180deg, #03060d 0%, #0b1930 100%)',
    glow: 'radial-gradient(circle at 24% 16%, rgb(226 240 255 / .9), transparent 7%)',
  },
}

// Szenenbild: dasselbe Gebäude, jedes Mal in anderem Licht
function Scene({ chapter, index }: { chapter: Chapter; index: number }) {
  const s = skies[chapter.mood]
  return (
    <div className="absolute inset-0" style={{ background: s.sky }} aria-hidden="true">
      <div className="absolute inset-0" style={{ background: s.glow }} />
      {chapter.mood === 'night' && <div className="snow absolute inset-0" />}
      <Facade
        mood={chapter.mood}
        pane={[2.4, 3.5]}
        count={120}
        className="absolute right-[9%] bottom-0 h-[66%] w-[54%] rounded-t-md"
      />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(4_7_13/.7),transparent_40%)]" />
      <p className="absolute top-6 left-7 text-sm font-semibold tracking-[0.2em] text-white tabular-nums">
        {chapter.time} Uhr
      </p>
      <p className="font-display absolute bottom-2 left-7 text-[7.5rem] leading-none text-white/90">
        {String(index + 1).padStart(2, '0')}
      </p>
    </div>
  )
}

export function Chapters() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  return (
    <section id="leistungen" className="grain relative bg-ink">
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-28 md:py-36">
        <SectionHead
          eyebrow="Leistungen"
          title="Ein Tag in Ihrem Gebäude."
          text="Vier Szenen, ein Team: So begleiten wir Ihr Objekt vom frühen Morgen bis in die Nacht."
        />

        <div className="mt-16 lg:mt-8 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          {/* Großes Szenenfenster bleibt stehen, während die Kapitel vorbeiziehen */}
          <div className="hidden lg:block">
            <div className="sticky top-[calc(50svh-17.5rem)] aspect-4/5 max-h-[35rem] overflow-hidden rounded-[2rem] border border-white/10">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ clipPath: 'inset(0 0% 0 0)' }}
                  // die alte Szene bleibt liegen, bis die neue darübergewischt ist
                  exit={{ opacity: 0.99 }}
                  transition={{ duration: reduce ? 0 : 0.9, ease: [0.65, 0, 0.35, 1] }}
                >
                  <Scene chapter={chapters[active]} index={active} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div>
            {chapters.map((chapter, i) => (
              <article
                key={chapter.service}
                className="border-t border-white/10 py-14 first:border-t-0 lg:flex lg:min-h-[82svh] lg:flex-col lg:justify-center lg:border-t-0 lg:py-10"
              >
                <div className="relative mb-9 aspect-16/10 overflow-hidden rounded-3xl border border-white/10 lg:hidden">
                  <Scene chapter={chapter} index={i} />
                </div>
                {/* Gezeigt wird die Szene des letzten Kapiteltexts oberhalb der Bildmitte – so stimmt sie auch nach einem Sprung oder Neuladen */}
                <motion.div
                  onViewportEnter={() => setActive(i)}
                  onViewportLeave={() => setActive(Math.max(0, i - 1))}
                  viewport={{ margin: '100000px 0px -50% 0px' }}
                >
                <Reveal>
                  <p className="text-xs font-semibold tracking-[0.24em] text-sky uppercase">
                    <span className="tabular-nums lg:hidden">{chapter.time} Uhr · </span>
                    {chapter.service}
                  </p>
                  <h3 className="font-display mt-4 text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] text-white">
                    {chapter.title}
                  </h3>
                  <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-300">{chapter.text}</p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {chapter.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-slate-200">
                        <Check className="mt-1 size-4 shrink-0 text-sky" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                </motion.div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
