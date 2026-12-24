import { useState } from 'react'
import { DevCarousel, type DevProjectId } from '../components/DevCarousel'
import { PageBanner } from '../components/PageBanner'
import { MicrosoftStoreButton } from '../components/MicrosoftStoreButton'
import { TwitchButton } from '../components/TwitchButton'
import { VgenButton } from '../components/VgenButton'
import { links } from '../data'
import { useI18n } from '../i18n/useI18n'

const projectLinks: Partial<Record<DevProjectId, string>> = {
  keoblabla: links.keoblabla,
  nejda: links.nejda,
  mnzucchini: links.mnzucchini,
  duclems: links.twitch,
}

export function DevelopmentPage() {
  const { t } = useI18n()
  const copy = t.development
  const [projectId, setProjectId] = useState<DevProjectId>('keoblabla')
  const twitchHref = projectLinks[projectId]

  return (
    <section className="page">
      <PageBanner />
      <div className="page-hero">
        <p className="kicker">{copy.kicker}</p>
        <h1>{copy.title}</h1>
      </div>

      <DevCarousel onProjectChange={setProjectId} />

      <div className="dev-cta">
        {twitchHref ? <TwitchButton href={twitchHref} label={copy.open} /> : null}
        {projectId === 'hichat' ? <MicrosoftStoreButton /> : null}
        <VgenButton />
      </div>
    </section>
  )
}
