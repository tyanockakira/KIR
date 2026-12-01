import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ProjectGallery } from './ProjectGallery'

const arrivalEase = [.22, 1, .36, 1] as const

function SignatureHero() {
  const { t } = useTranslation()
  const reduced = useReducedMotion()

  return (
    <section className="signature-hero" aria-labelledby="hero-title">
      <div className="frame signature-layout">
        <div className="signature-identity">
          <p className="eyebrow"><span className="slant-mark" aria-hidden="true" />{t('hero.label')}</p>
          <div className="monogram" aria-hidden="true">
            <m.svg className="signature-orbit" viewBox="0 0 640 410" fill="none"
              initial={reduced ? false : { rotate: -4 }} animate={{ rotate: 0 }}
              transition={{ duration: 1.15, ease: arrivalEase }}>
              <ellipse cx="317" cy="208" rx="334" ry="106" transform="rotate(-30 317 208)" />
            </m.svg>
            <m.svg className="monogram-type" viewBox="0 0 540 264"
              initial={reduced ? false : { y: 12, opacity: .35 }} animate={{ y: 0, opacity: 1 }}
              transition={{ duration: .68, ease: arrivalEase }}>
              <path fill="currentColor" d="M0 0h57v126L140 0h64l-86 131 85 133h-69l-55-88-22 32v56H0zM213 0h61v264h-61z" />
              <path fill="currentColor" fillRule="evenodd" d="M290 0h88c64 0 105 38 105 89 0 43-25 73-68 85l61 90h-70l-55-83h-2v83h-59zm59 52v75h23c30 0 48-14 48-38 0-23-18-37-48-37z" />
              <circle className="monogram-dot" cx="507" cy="231" r="33" />
            </m.svg>
          </div>
        </div>
        <div className="signature-copy">
          <h1 id="hero-title">
            <span>{t('hero.first')}</span>{' '}
            <span>{t('hero.second')}</span>{' '}
            <span className="brush-word">
              <m.svg className="brush-mark" viewBox="0 0 360 78" preserveAspectRatio="none" aria-hidden="true"
                initial={reduced ? false : { scaleX: .04, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: .59, ease: arrivalEase }}>
                <path d="M10 12 48 9 42 7 303 2 330 3 338 6 349 7 344 10 354 12 349 16 357 17 352 28 355 27 348 51 344 60 331 64 336 67 320 72 17 76 19 73 6 72 11 68 2 66 8 43 7 44 12 27 7 26 13 20 4 21 8 17 18 15Z" />
              </m.svg>
              {t('hero.accent')}
            </span>
          </h1>
          <p>{t('hero.intro')}</p>
          <div className="hero-actions">
            <Link className="action-link" to="/contact">{t('ui.discuss')} <ArrowUpRight aria-hidden="true" /></Link>
            <Link className="hero-work-link" to="/#work">
              {t('ui.viewWork')} <span className="round-arrow"><ArrowDown aria-hidden="true" /></span>
            </Link>
          </div>
        </div>
      </div>
      <div className="frame signature-bottom">
        <div className="signature-index" aria-hidden="true">
          <span>01 — 03</span>
          <div><i /><i /><i /></div>
        </div>
        <Link to="/#work" className="round-arrow scroll-arrow" aria-label={t('ui.scrollToWork')}>
          <ArrowDown aria-hidden="true" />
        </Link>
      </div>
      <span className="signature-cross signature-cross--center" aria-hidden="true" />
      <span className="signature-cross signature-cross--right" aria-hidden="true" />
      <span className="signature-corner" aria-hidden="true" />
    </section>
  )
}

export function Home() {
  return <><SignatureHero /><ProjectGallery preview /></>
}
