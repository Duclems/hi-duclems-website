import { links } from '../data'
import { useI18n } from '../i18n/useI18n'

const base = import.meta.env.BASE_URL

type MicrosoftStoreButtonProps = {
  href?: string
  label?: string
}

export function MicrosoftStoreButton({
  href = links.hichatStore,
  label,
}: MicrosoftStoreButtonProps) {
  const { t } = useI18n()

  return (
    <a className="cta cta-store" href={href} target="_blank" rel="noreferrer">
      <img src={`${base}microsoft-store.svg`} alt="" width={32} height={32} />
      {label ?? t.development.openStore}
    </a>
  )
}
