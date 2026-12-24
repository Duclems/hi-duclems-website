import { Link } from 'react-router-dom'
import { PageBanner } from '../components/PageBanner'
import { localizedPath } from '../i18n/locale'
import { useI18n } from '../i18n/useI18n'

export function NotFoundPage() {
  const { lang, t } = useI18n()
  const copy = t.notFound

  return (
    <section className="page page-not-found">
      <PageBanner />
      <div className="page-hero">
        <p className="kicker">{copy.kicker}</p>
        <h1>{copy.title}</h1>
        <p>{copy.text}</p>
        <p className="not-found-cta">
          <Link className="cta cta-dark" to={localizedPath(lang, '/')}>
            {copy.home}
          </Link>
        </p>
      </div>
    </section>
  )
}
