import { useCallback, useEffect, useMemo, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { LanguageContext, type LanguageContextValue } from './context'
import { resolveInitialLanguage, storeLanguage } from './language'
import { parseLocalePath, switchLangPath } from './locale'
import { messages, type Lang } from './messages'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const navigate = useNavigate()
  const parsed = parseLocalePath(location.pathname)
  const lang = parsed.lang ?? resolveInitialLanguage()

  const setLang = useCallback(
    (next: Lang) => {
      storeLanguage(next)
      navigate(
        `${switchLangPath(location.pathname, next)}${location.search}${location.hash}`,
      )
    },
    [location.hash, location.pathname, location.search, navigate],
  )

  useEffect(() => {
    if (parsed.lang) storeLanguage(parsed.lang)
    document.documentElement.lang = lang
  }, [lang, parsed.lang])

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      t: messages[lang],
      setLang,
    }),
    [lang, setLang],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}
