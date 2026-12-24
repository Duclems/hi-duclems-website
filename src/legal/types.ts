export const legalIds = ['legal', 'privacy', 'cookies', 'terms'] as const

export type LegalId = (typeof legalIds)[number]

export type LegalSection = {
  title: string
  paragraphs?: string[]
  items?: string[]
  after?: string[]
}

export type LegalDoc = {
  kicker: string
  title: string
  intro: string
  updated: string
  sections: LegalSection[]
}

export type LegalBundle = Record<LegalId, LegalDoc>
