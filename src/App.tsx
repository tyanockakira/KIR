import { ArrowUp } from 'lucide-react'
import { LazyMotion, domAnimation, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { useLayoutEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import type { Location } from 'react-router-dom'
import { Case, NotFound } from './Case'
import { contacts, projects, sections, siteUrl } from './content'
import { Home, HomeFooter } from './Home'
import { selectLanguage } from './i18n'
import { AboutPage, ContactPage } from './Pages'
import { WorkPage } from './ProjectGallery'

function setMeta(selector: string, content: string) {
  document.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', content)
}

function setOptionalMeta(selector: string, content: string) {
  const element = document.querySelector(selector)
  if (!element) return
  const attribute = selector.startsWith('link') ? 'href' : 'content'
  if (content) element.setAttribute(attribute, content)
  else element.removeAttribute(attribute)
}

function SiteHeader({ home }: { home: boolean }) {
  const { t, i18n } = useTranslation()

  return (
    <header id="top" tabIndex={-1} className="site-header">
      <div className={`${home ? 'home-frame' : 'frame'} header-layout`}>
        <Link to="/" className="brand" aria-label={t('ui.home')}>KIR<span aria-hidden="true">{home ? null : '.'}</span></Link>
        <nav aria-label={t('ui.mainNav')}>
          {home ? (
            <>
              <Link to="/#work">{t('nav.work')}</Link>
              {contacts.telegram && <a href={contacts.telegram} target="_blank" rel="noreferrer">Telegram</a>}
            </>
          ) : (
            <>
              <NavLink to="/" end>{t('nav.home')}</NavLink>
              {sections.map((section) => (
                <NavLink key={section} to={`/${section}`}>{t(`nav.${section}`)}</NavLink>
              ))}
            </>
          )}
        </nav>
        <div role="group" className="language-switch" aria-label={t('ui.language')}>
          {([
            { language: 'uk', label: 'UA', name: 'Українська' },
            { language: 'en', label: 'EN', name: 'English' },
          ] as const).map(({ language, label, name }) => (
            <button key={language} type="button" lang={language} aria-label={name}
              aria-pressed={i18n.resolvedLanguage === language} onClick={() => selectLanguage(language)}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}

function Portfolio() {
  const location = useLocation()
  const { pathname, hash } = location
  const { t, i18n } = useTranslation()
  const reduced = useReducedMotion()
  const previousLocation = useRef<Location | null>(null)
  const main = useRef<HTMLElement>(null)
  const path = pathname.replace(/\/$/, '') || '/'
  const home = path === '/'
  const project = projects.find((item) => path === `/work/${item.slug}`)
  const section = sections.find((item) => path === `/${item}`)

  useLayoutEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage ?? 'uk'
    const metaKey = project ? `meta.projects.${project.slug}` : path === '/' ? 'meta.pages.home' : section ? `meta.pages.${section}` : 'meta.pages.home'
    const title = t(`${metaKey}.title`)
    const description = t(`${metaKey}.description`)
    const canonical = siteUrl ? `${siteUrl}${path === '/' ? '/' : path}` : ''
    document.title = title
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[property="og:image"]', siteUrl ? `${siteUrl}/og-image.png` : '/og-image.png')
    setMeta('meta[name="twitter:title"]', title)
    setMeta('meta[name="twitter:description"]', description)
    setMeta('meta[name="twitter:image"]', siteUrl ? `${siteUrl}/og-image.png` : '/og-image.png')
    setOptionalMeta('meta[property="og:url"]', canonical)
    setOptionalMeta('meta[name="twitter:url"]', canonical)
    setOptionalMeta('link[rel="canonical"]', canonical)
  }, [i18n.resolvedLanguage, path, project, section, t])

  useLayoutEffect(() => {
    const from = previousLocation.current
    if (from === location) return
    previousLocation.current = location
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ behavior: from?.pathname === pathname && !home && !reduced ? 'smooth' : 'instant' })
    } else if (!hash || from?.pathname !== pathname) {
      window.scrollTo(0, 0)
      if (from !== null) main.current?.focus({ preventScroll: true })
    }
  }, [location, pathname, hash, home, reduced])

  return (
    <div className={home ? 'home-page' : undefined}>
      <a href="#main-content" className="skip-link">{t('ui.skip')}</a>
      <SiteHeader home={home} />
      <LazyMotion features={domAnimation} strict>
        <m.main
          key={path}
          id="main-content"
          ref={main}
          tabIndex={-1}
          initial={reduced || home || (project && location.state?.preview) ? false : { opacity: .76 }}
          animate={{ opacity: 1 }}
          transition={{ duration: .27, ease: [.22, 1, .36, 1] }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {projects.map((item) => (
              <Route key={item.slug} path={`/work/${item.slug}`} element={<Case project={item} />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </m.main>
      </LazyMotion>
      {home ? <HomeFooter /> : (
        <footer className="frame footer-rail">
          <Link to="/" className="brand" aria-label={t('ui.home')}>KIR<span>.</span></Link>
          <Link to={`${pathname}#top`} className="inline-link">{t('ui.backToTop')} <ArrowUp aria-hidden="true" /></Link>
        </footer>
      )}
    </div>
  )
}

export default function App() {
  return <BrowserRouter><Portfolio /></BrowserRouter>
}
