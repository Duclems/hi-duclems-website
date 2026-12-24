import { links } from '../data'

type TwitchButtonProps = {
  href?: string
  label?: string
}

export function TwitchButton({
  href = links.twitch,
  label = 'Twitch',
}: TwitchButtonProps) {
  return (
    <a className="cta cta-twitch" href={href} target="_blank" rel="noreferrer">
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
        <path
          fill="currentColor"
          d="M4.3 2 2 5.4v14.2h5.1V22l3.4-2.4h3.4L21.9 13V2H4.3zm15.4 10.1-2.6 2.6h-3.4l-2.6 2.6v-2.6H7.7V4.1h12v8z"
        />
        <path fill="currentColor" d="M16.1 7.1h1.7v4.6h-1.7zm-4.3 0H13.5v4.6h-1.7z" />
      </svg>
      {label}
    </a>
  )
}
