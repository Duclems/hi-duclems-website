import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navItems } from '../data'
import { storeLanguage } from '../i18n/language'
import { localizedPath, switchLangPath } from '../i18n/locale'
import { languageNames, languages } from '../i18n/messages'
import { useI18n } from '../i18n/useI18n'

export function Header() {
  const [open, setOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const { lang, t } = useI18n()

  useEffect(() => {
    if (!langOpen) return

    const onPointerDown = (event: PointerEvent) => {
      if (!langRef.current?.contains(event.target as Node)) {
        setLangOpen(false)
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [langOpen])

  return (
    <header className="site-header">
      <NavLink
        to={localizedPath(lang, '/')}
        end
        className="brand"
        onClick={() => setOpen(false)}
      >
        <img
          src={`${import.meta.env.BASE_URL}logo.png`}
          alt="Duclems"
          className="brand-logo"
          width={256}
          height={149}
        />
      </NavLink>

      <div className="header-end">
        <nav id="site-nav" className={open ? 'site-nav is-open' : 'site-nav'}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={localizedPath(lang, item.to)}
              end={item.to === '/'}
              className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
              onClick={() => setOpen(false)}
            >
              {t.nav[item.key]}
            </NavLink>
          ))}
        </nav>

        <div className="lang-switch" ref={langRef}>
          <button
            className="lang-toggle"
            type="button"
            aria-expanded={langOpen}
            aria-haspopup="listbox"
            aria-label={t.language}
            onClick={() => {
              setLangOpen((value) => !value)
              setOpen(false)
            }}
          >
            {lang.toUpperCase()}
          </button>
          {langOpen ? (
            <ul className="lang-menu" role="listbox" aria-label={t.language}>
              {languages.map((code) => (
                <li key={code}>
                  <Link
                    to={`${switchLangPath(location.pathname, code)}${location.search}${location.hash}`}
                    hrefLang={code}
                    role="option"
                    aria-selected={code === lang}
                    className={code === lang ? 'lang-option is-active' : 'lang-option'}
                    onClick={() => {
                      storeLanguage(code)
                      setLangOpen(false)
                    }}
                  >
                    <span>{code.toUpperCase()}</span>
                    <span>{languageNames[code]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => {
            setOpen((value) => !value)
            setLangOpen(false)
          }}
        >
          <span className="sr-only">{t.menu}</span>
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
