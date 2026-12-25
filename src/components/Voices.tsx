import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { useId } from 'react'
import { voices } from '../site'
import { SectionHead } from './ui'

// Aufbau und Einblenden nach „Testimonials Section“ von Efferd
// (https://21st.dev/@shaban/components/testimonials-section), mit den Farben und Schriften dieser Seite.
// Die Kundenfotos der Vorlage fehlen bewusst: Die Seite lädt nichts von fremden Servern.

// Gestricheltes Raster, das oben in jeder Karte ausläuft
function GridPattern() {
  const id = useId()
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full stroke-white/20">
      <defs>
        <pattern id={id} width="25" height="25" patternUnits="userSpaceOnUse" x="-12" y="4">
          <path d="M.5 25V.5H25" fill="none" strokeDasharray="3" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth="0" fill={`url(#${id})`} />
    </svg>
  )
}

export function Voices() {
  // Leere Liste in src/site.ts blendet den ganzen Abschnitt aus
  if (!voices.length) return null
  return (
    <section id="stimmen" className="grain relative bg-navy">
      <div className="mx-auto max-w-6xl px-6 py-28 md:py-36">
        <SectionHead eyebrow="Kundenstimmen" title="Was unsere Kunden sagen." />
        <ul className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {voices.map(({ quote, name, role }, i) => (
            <motion.li
              key={quote}
              initial={{ filter: 'blur(4px)', y: -8, opacity: 0 }}
              whileInView={{ filter: 'blur(0px)', y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i + 0.1, duration: 0.8 }}
              className="relative grid grid-cols-[auto_1fr] gap-x-4 overflow-hidden border border-dashed border-white/25 p-6"
            >
              <div className="pointer-events-none absolute top-0 left-1/2 -mt-2 -ml-20 size-full [mask-image:linear-gradient(white,transparent)]">
                <div className="absolute inset-0 bg-linear-to-r from-white/5 to-white/2 [mask-image:radial-gradient(farthest-side_at_top,white,transparent)]">
                  <GridPattern />
                </div>
              </div>
              <span className="flex size-9 items-center justify-center rounded-full bg-white/5 text-sky">
                <Quote className="size-4" aria-hidden="true" />
              </span>
              <figure className="relative">
                <figcaption>
                  <p className="font-semibold text-white">{name}</p>
                  <p className="text-sm text-slate-400">{role}</p>
                </figcaption>
                <blockquote className="mt-4 leading-relaxed text-slate-200">{quote}</blockquote>
              </figure>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
