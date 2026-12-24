import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { Layout } from './components/Layout'
import { resolveInitialLanguage } from './i18n/language'
import { directoryPath, isLang } from './i18n/locale'
import { ArtworkPage } from './pages/ArtworkPage'
import { ContactPage } from './pages/ContactPage'
import { DevelopmentPage } from './pages/DevelopmentPage'
import { HomePage } from './pages/HomePage'
import { IllustrationsPage } from './pages/IllustrationsPage'
import { LegalPage } from './pages/LegalPage'
import { NotFoundPage } from './pages/NotFoundPage'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

function LocaleRedirect() {
  const location = useLocation()
  const lang = resolveInitialLanguage()
  return (
    <Navigate
      to={`${directoryPath(lang, location.pathname)}${location.search}${location.hash}`}
      replace
    />
  )
}

function ValidLang() {
  const { lang } = useParams()
  if (!isLang(lang)) return <NotFoundPage />
  return <Outlet />
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LocaleRedirect />} />
        <Route path="/illustrations" element={<LocaleRedirect />} />
        <Route path="/illustrations/:slug" element={<LocaleRedirect />} />
        <Route path="/development" element={<LocaleRedirect />} />
        <Route path="/contact" element={<LocaleRedirect />} />
        <Route path="/legal" element={<LocaleRedirect />} />
        <Route path="/privacy" element={<LocaleRedirect />} />
        <Route path="/cookies" element={<LocaleRedirect />} />
        <Route path="/terms" element={<LocaleRedirect />} />
        <Route path="/:lang" element={<ValidLang />}>
          <Route index element={<HomePage />} />
          <Route path="illustrations" element={<IllustrationsPage />} />
          <Route path="illustrations/:slug" element={<ArtworkPage />} />
          <Route path="development" element={<DevelopmentPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="legal" element={<LegalPage doc="legal" />} />
          <Route path="privacy" element={<LegalPage doc="privacy" />} />
          <Route path="cookies" element={<LegalPage doc="cookies" />} />
          <Route path="terms" element={<LegalPage doc="terms" />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <AppRoutes />
    </BrowserRouter>
  )
}
