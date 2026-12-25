import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { site } from '../site'
import { Mark } from './ui'

const links = [
  ['Leistungen', '#leistungen'],
  ['Ablauf', '#ablauf'],
  ['Kontakt', '#kontakt'],
]

export function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.4 }}
    >
      <nav
        aria-label="Hauptnavigation"
        className="mx-auto max-w-5xl rounded-[1.75rem] border border-white/10 bg-ink/90 px-5 py-2 text-white backdrop-blur-md"
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="flex min-h-11 items-center gap-2.5 font-bold">
            <Mark className="size-6 text-sky" /> {site.name}
          </a>
          <ul className="hidden items-center gap-8 text-sm font-semibold md:flex">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-slate-200 transition-colors duration-200 hover:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.phone.href}
            className="hidden min-h-11 items-center rounded-full bg-sky px-5 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-white md:inline-flex"
          >
            {site.phone.label}
          </a>
          <button
            type="button"
            className="flex size-11 cursor-pointer items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <ul id="mobile-menu" hidden={!open} className="border-t border-white/10 py-3 md:hidden">
          {[...links, [site.phone.label, site.phone.href]].map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="flex min-h-12 items-center font-semibold"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  )
}
