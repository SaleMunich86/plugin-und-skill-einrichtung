import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { site } from '../site'
import { button } from './style'
import { Logo } from './ui'

const links = [
  ['Leistungen', '#leistungen'],
  ['Über uns', '#ueber-uns'],
  ['Kontakt', '#kontakt'],
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })
  return (
    <>
      {/* Leiste im Logo-Verlauf: zeigt, wie weit die Seite schon durchgescrollt ist */}
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[55] h-1 origin-left bg-(image:--brand)"
        style={{ scaleX: progress }}
      />
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
      >
        <nav
          aria-label="Hauptnavigation"
          className="mx-auto max-w-5xl rounded-[1.75rem] border border-ink/10 bg-white px-5 py-2 text-ink shadow-[0_12px_40px_-14px_rgb(10_10_10/0.3)]"
        >
          <div className="flex items-center justify-between gap-4">
            <a href="#top" className="flex min-h-11 items-center">
              <Logo className="h-7 w-auto sm:h-8" />
            </a>
            <ul className="hidden items-center gap-8 text-sm font-semibold md:flex">
              {links.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="text-slate-700 transition-colors duration-200 hover:text-deep">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={site.phone.href}
              className={`${button} shine min-h-11 bg-deep px-5 text-sm text-white hover:bg-ink max-md:hidden`}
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
          <ul id="mobile-menu" hidden={!open} className="border-t border-ink/10 py-3 md:hidden">
            {[...links, [site.phone.label, site.phone.href]].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="flex min-h-12 items-center font-semibold" onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </motion.header>
    </>
  )
}
