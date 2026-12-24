import { languages, type Lang } from './messages'

const storageKey = 'duclems-lang'

function isLang(value: string | null): value is Lang {
  return languages.includes(value as Lang)
}

export function detectBrowserLanguage(): Lang {
  const candidates =
    typeof navigator === 'undefined'
      ? []
      : [...(navigator.languages ?? []), navigator.language]

  for (const value of candidates) {
    const lower = value.toLowerCase()
    if (lower.startsWith('fr')) return 'fr'
    if (lower.startsWith('es')) return 'es'
    if (lower.startsWith('de')) return 'de'
    if (lower.startsWith('en')) return 'en'
  }

  return 'en'
}

export function readStoredLanguage(): Lang | null {
  try {
    const stored = localStorage.getItem(storageKey)
    return isLang(stored) ? stored : null
  } catch {
    return null
  }
}

export function storeLanguage(lang: Lang) {
  try {
    localStorage.setItem(storageKey, lang)
  } catch {
    // Ignore private-mode storage failures.
  }
}

export function resolveInitialLanguage(): Lang {
  return readStoredLanguage() ?? detectBrowserLanguage()
}
