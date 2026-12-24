import { links } from '../data'
import { useI18n } from '../i18n/useI18n'

const base = import.meta.env.BASE_URL

export function VgenButton() {
  const { t } = useI18n()

  return (
    <a
      className="cta cta-vgen"
      href={links.vgen}
      target="_blank"
      rel="noreferrer"
      aria-label={t.illustrations.openVgen}
    >
      <img src={`${base}vgen-icon.svg`} alt="" width={32} height={32} />
      VGen
    </a>
  )
}
