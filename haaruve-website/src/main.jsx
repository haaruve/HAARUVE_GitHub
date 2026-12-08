import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Sections from './Sections.jsx'
import WhatsApp from './WhatsApp.jsx'

// The site always opens on the landing video: a reload must not return to where the visitor was, and a leftover
// #section in the address is dropped. A shared #explore-<key> link still opens its picture.
history.scrollRestoration = 'manual'
if (location.hash && !location.hash.startsWith('#explore-')) {
  history.replaceState(null, '', location.pathname + location.search)
  // Firefox still jumps to the old #section once React has drawn it, so go back to the top after loading too.
  addEventListener('load', () => requestAnimationFrame(() => scrollTo({ top: 0, behavior: 'instant' })), { once: true })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Sections />
    <WhatsApp />
  </StrictMode>,
)
