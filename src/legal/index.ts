import type { Lang } from '../i18n/messages'
import { deLegal } from './de'
import { enLegal } from './en'
import { esLegal } from './es'
import { frLegal } from './fr'
import type { LegalBundle, LegalId } from './types'

export type { LegalDoc, LegalId, LegalSection } from './types'
export { legalIds } from './types'

export const legalDocuments: Record<Lang, LegalBundle> = {
  en: enLegal,
  fr: frLegal,
  es: esLegal,
  de: deLegal,
}

export function isLegalId(value: string): value is LegalId {
  return value === 'legal' || value === 'privacy' || value === 'cookies' || value === 'terms'
}
