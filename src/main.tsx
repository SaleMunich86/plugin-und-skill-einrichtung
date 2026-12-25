import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Schriften liegen im Projekt: keine Abrufe bei Google Fonts (DSGVO)
import '@fontsource-variable/manrope'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
