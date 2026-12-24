import { createContext } from 'react'
import type { Lang, Messages } from './messages'

export type LanguageContextValue = {
  lang: Lang
  t: Messages
  setLang: (lang: Lang) => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
