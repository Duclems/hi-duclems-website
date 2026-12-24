import { PageBanner } from '../components/PageBanner'
import { RichText } from '../components/RichText'
import { legalDocuments, type LegalId } from '../legal'
import { useI18n } from '../i18n/useI18n'

export function LegalPage({ doc }: { doc: LegalId }) {
  const { lang } = useI18n()
  const copy = legalDocuments[lang][doc]

  return (
    <section className="page">
      <PageBanner />
      <div className="page-hero">
        <p className="kicker">{copy.kicker}</p>
        <h1>{copy.title}</h1>
        <p>{copy.intro}</p>
        <p className="legal-updated">{copy.updated}</p>
      </div>
      <div className="legal-body">
        {copy.sections.map((section) => (
          <article key={section.title} className="legal-section">
            <h2>{section.title}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} lang={lang} />
              </p>
            ))}
            {section.items ? (
              <ul>
                {section.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} lang={lang} />
                  </li>
                ))}
              </ul>
            ) : null}
            {section.after?.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} lang={lang} />
              </p>
            ))}
          </article>
        ))}
      </div>
    </section>
  )
}
