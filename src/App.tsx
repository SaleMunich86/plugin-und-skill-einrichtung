import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import { Chapters } from './components/Chapters'
import { About, AppSection, Contact, Footer } from './components/Closing'
import { Datenschutz } from './components/Datenschutz'
import { Marquee } from './components/Marquee'
import { Nav } from './components/Nav'
import { Opening } from './components/Opening'
import { Promises } from './components/Promises'

export default function App() {
  // Sprungmarken aus der Adresse (z. B. …/#datenschutz) greifen erst, wenn die Seite aufgebaut ist
  useEffect(() => {
    if (location.hash) location.replace(location.hash)
  }, [])
  return (
    // reducedMotion="user": wer im System "Bewegung reduzieren" einstellt, bekommt ruhige Übergänge
    <MotionConfig reducedMotion="user">
      <a
        href="#leistungen"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
      >
        Zum Inhalt springen
      </a>
      <Nav />
      <main>
        <Opening />
        <Marquee />
        <Chapters />
        <About />
        <Promises />
        <AppSection />
        <Contact />
        <Datenschutz />
      </main>
      <Footer />
    </MotionConfig>
  )
}
