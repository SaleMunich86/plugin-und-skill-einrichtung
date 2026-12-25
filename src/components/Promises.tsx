import { motion } from 'framer-motion'
import { Check, Star } from 'lucide-react'
import { useId } from 'react'
import { promises, rating } from '../site'
import { Reveal, SectionHead } from './ui'

// Karten: Aufbau und Einblenden nach „Testimonials Section“ von Efferd
// (https://21st.dev/@shaban/components/testimonials-section), mit den Farben und Schriften dieser Seite.

// Gestricheltes Raster, das oben in jeder Karte ausläuft
function GridPattern() {
  const id = useId()
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full stroke-ink/15">
      <defs>
        <pattern id={id} width="25" height="25" patternUnits="userSpaceOnUse" x="-12" y="4">
          <path d="M.5 25V.5H25" fill="none" strokeDasharray="3" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth="0" fill={`url(#${id})`} />
    </svg>
  )
}

export function Promises() {
  return (
    <section id="anspruch" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <SectionHead eyebrow="Unser Anspruch" title={promises.title} text={promises.text} />
        <Reveal delay={0.2}>
          <a
            href={rating.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-ink/15 bg-white px-5 py-3 transition-colors duration-200 hover:border-ink"
          >
            <span className="flex gap-0.5 text-deep" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </span>
            <span className="font-bold text-ink">{rating.score}</span>
            <span className="text-sm text-slate-600">{rating.note}</span>
            <span className="text-sm font-semibold text-deep">Auf Google ansehen ↗</span>
          </a>
        </Reveal>
        <ul className="mt-10 grid gap-3 md:grid-cols-3">
          {promises.items.map(({ tag, title, text }, i) => (
            <motion.li
              key={title}
              initial={{ filter: 'blur(4px)', y: -8, opacity: 0 }}
              whileInView={{ filter: 'blur(0px)', y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i + 0.1, duration: 0.8 }}
              className="relative overflow-hidden border border-dashed border-ink/25 bg-white p-7 transition-[translate,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgb(12_47_120/0.5)]"
            >
              <div className="pointer-events-none absolute top-0 left-1/2 -mt-2 -ml-20 size-full [mask-image:linear-gradient(white,transparent)]">
                <div className="absolute inset-0 bg-linear-to-r from-azure/15 to-mint/15 [mask-image:radial-gradient(farthest-side_at_top,white,transparent)]">
                  <GridPattern />
                </div>
              </div>
              <span className="relative flex size-10 items-center justify-center rounded-full bg-(image:--brand) text-ink">
                <Check className="size-5" strokeWidth={3} aria-hidden="true" />
              </span>
              <p className="relative mt-7 text-xs font-bold tracking-[0.2em] text-deep uppercase">{tag}</p>
              <h3 className="relative mt-2 text-2xl font-extrabold tracking-tight text-ink">{title}</h3>
              <p className="relative mt-3 leading-relaxed text-slate-700">{text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
