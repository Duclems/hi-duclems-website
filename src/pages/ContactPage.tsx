import { PageBanner } from '../components/PageBanner'
import { TwitchButton } from '../components/TwitchButton'
import { VgenButton } from '../components/VgenButton'
import { useI18n } from '../i18n/useI18n'

export function ContactPage() {
  const { t } = useI18n()
  const copy = t.contact

  return (
    <section className="page">
      <PageBanner />
      <div className="page-hero">
        <p className="kicker">{copy.kicker}</p>
        <h1>{copy.title}</h1>
        <p>{copy.intro}</p>
      </div>
      <div className="contact-cta">
        <TwitchButton />
        <VgenButton />
      </div>
    </section>
  )
}
