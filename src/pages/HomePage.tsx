import { Link } from 'react-router-dom'
import { MicrosoftStoreButton } from '../components/MicrosoftStoreButton'
import { TwitchButton } from '../components/TwitchButton'
import { VgenButton } from '../components/VgenButton'
import { links } from '../data'
import { localizedPath } from '../i18n/locale'
import { useI18n } from '../i18n/useI18n'

const base = import.meta.env.BASE_URL

export function HomePage() {
  const { lang, t } = useI18n()

  return (
    <>
      <section className="hero">
        <div className="hero-stage">
          <picture>
            <source
              type="image/webp"
              srcSet={`${base}background-1280.webp 1280w, ${base}background-1920.webp 1920w`}
              sizes="100vw"
            />
            <img
              className="hero-art"
              src={`${base}background-1920.jpg`}
              srcSet={`${base}background-1280.jpg 1280w, ${base}background-1920.jpg 1920w`}
              sizes="100vw"
              width={1920}
              height={1080}
              alt={t.home.heroAlt}
              decoding="async"
              fetchPriority="high"
            />
          </picture>
          <div className="hero-copy">
            <h1>
              {t.home.titleLine1}
              <br />
              {t.home.titleLine2}
            </h1>
            <Link className="cta" to={localizedPath(lang, '/illustrations')}>
              {t.home.cta}
            </Link>
          </div>
        </div>
        <div className="hero-foot">
          <span className="rule" />
          <p>{t.home.featured}</p>
          <span className="rule" />
        </div>
      </section>

      <section className="featured">
        <div className="home-cta">
          <div className="home-cta-row">
            <TwitchButton />
            <VgenButton />
          </div>
          <MicrosoftStoreButton href={links.duclemsStore} label="Duclems" />
        </div>
      </section>
    </>
  )
}
