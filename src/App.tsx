import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import { Chapters } from './components/Chapters'
import { Contact, Footer, Process } from './components/Closing'
import { Datenschutz } from './components/Datenschutz'
import { Nav } from './components/Nav'
import { Opening } from './components/Opening'
import { Voices } from './components/Voices'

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
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-ink"
      >
        Zum Inhalt springen
      </a>
      <Nav />
      <main>
        <Opening />
        <Chapters />
        <Process />
        <Voices />
        <Contact />
        <Datenschutz />
      </main>
      <Footer />
    </MotionConfig>
  )
}
