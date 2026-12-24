import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import { AppRoutes } from './App.tsx'
import { LanguageProvider } from './i18n/LanguageContext'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'
const root = document.getElementById('root')!
const tree = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <LanguageProvider>
        <AppRoutes />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>
)

if (root.hasChildNodes()) {
  hydrateRoot(root, tree)
} else {
  createRoot(root).render(tree)
}
