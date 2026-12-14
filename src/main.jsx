import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

function mount({ default: Page }) {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Page />
    </StrictMode>,
  )
}

// Keep each import with its own render call so the build preloads the matching CSS.
if (/^\/studio\/?$/.test(window.location.pathname)) {
  document.title = 'WebMockup Studio — Device mockup editor'
  import('./App.jsx').then(mount)
} else {
  import('./Home.jsx').then(mount)
}
