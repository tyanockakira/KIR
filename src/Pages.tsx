import { ArrowUpRight, Plus } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { contacts, numberLabel, services, steps } from './content'

const ease = [.22, 1, .36, 1] as const
const technologies = ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Motion']

function ServiceList() {
  const { t } = useTranslation()
  const reduced = useReducedMotion()
  const [activeService, setActiveService] = useState<(typeof services)[number] | null>(services[0])

  return (
    <ol className="identity-services" role="list">
      {services.map((service, index) => {
        const open = activeService === service
        const panel = `service-${service}`

        return (
          <li key={service}>
            <h3>
              <button type="button" aria-controls={panel} aria-expanded={open}
                onClick={() => setActiveService(open ? null : service)}>
                <span className="mono" aria-hidden="true">{numberLabel(index)}</span>
                <span>{t(`services.${service}.title`)}</span>
                <span className="round-arrow"><Plus aria-hidden="true" /></span>
              </button>
            </h3>
            <m.div id={panel} className="identity-service-panel" aria-hidden={!open}
              initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : .32, ease }}>
              <p>{t(`services.${service}.description`)}</p>
            </m.div>
          </li>
        )
      })}
    </ol>
  )
}

export function AboutPage() {
  const { t } = useTranslation()
  const reduced = useReducedMotion()

  return (
    <article className="frame identity-page">
      <header className="identity-intro">
        <div className="identity-heading">
          <p className="eyebrow"><span className="slant-mark" aria-hidden="true" />{t('about.label')}</p>
          <h1>{t('about.title')}{' '}<span>{t('about.accent')}<span className="accent-dot">.</span></span></h1>
        </div>
        <div className="identity-mark" aria-hidden="true">
          <m.svg viewBox="0 0 540 264" initial={reduced ? false : { y: 10, opacity: .5 }}
            animate={{ y: 0, opacity: 1 }} transition={{ duration: .55, ease }}>
            <path fill="currentColor" d="M0 0h57v126L140 0h64l-86 131 85 133h-69l-55-88-22 32v56H0zM213 0h61v264h-61z" />
            <path fill="currentColor" fillRule="evenodd" d="M290 0h88c64 0 105 38 105 89 0 43-25 73-68 85l61 90h-70l-55-83h-2v83h-59zm59 52v75h23c30 0 48-14 48-38 0-23-18-37-48-37z" />
            <circle fill="var(--acid)" cx="507" cy="231" r="33" />
          </m.svg>
        </div>
        <div className="identity-bio">
          <p>{t('about.first')}</p>
          <p>{t('about.second')}</p>
        </div>
      </header>

      <section className="identity-offer" aria-labelledby="services-title">
        <h2 id="services-title">{t('nav.services')}<span className="accent-dot">.</span></h2>
        <ServiceList />
        <div className="identity-technology">
          <h3 className="mono">{t('about.technology')}</h3>
          <ul role="list">{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </div>
      </section>

      <section className="identity-process" aria-labelledby="process-title">
        <h2 id="process-title">{t('process.title')}<span className="accent-dot">.</span></h2>
        <ol role="list">
          {steps.map((step, index) => (
            <li key={step}>
              <span className="mono" aria-hidden="true">{numberLabel(index)}</span>
              <h3>{t(`process.${step}.title`)}</h3>
              <p>{t(`process.${step}.description`)}</p>
            </li>
          ))}
        </ol>
      </section>

      <Link to="/contact" className="identity-contact">
        <span>{t('contact.title')} {t('contact.accent')}</span>
        <span className="round-arrow"><ArrowUpRight aria-hidden="true" /></span>
      </Link>
    </article>
  )
}

function ContactChannels() {
  const { t } = useTranslation()
  const { telegram, github } = contacts

  return (
    <section className="contact-channels" aria-labelledby="contact-channels-title">
      <h2 id="contact-channels-title" className="mono">{t('contact.channels')}</h2>
      {telegram || github ? (
        <ul role="list">
          {telegram && <li><a className="contact-channel contact-channel--primary" href={telegram} target="_blank" rel="noreferrer"><span>{t('contact.telegram')}<small>@kirilodev</small></span><span className="contact-channel-action">{t('ui.writeTelegram')} <ArrowUpRight aria-hidden="true" /></span></a></li>}
          {github && <li><a className="contact-channel" href={github}>GitHub <ArrowUpRight aria-hidden="true" /></a></li>}
        </ul>
      ) : <p>{t('contact.unavailable')}</p>}
    </section>
  )
}

export function ContactPage() {
  const { t } = useTranslation()
  const reduced = useReducedMotion()

  return (
    <article className="frame contact-stage">
      <div className="contact-stage-panel">
        <div className="contact-stage-title">
          <p className="eyebrow"><span className="slant-mark" aria-hidden="true" />{t('nav.contact')}</p>
          <h1>{t('contact.title')}{' '}<span>{t('contact.accent')}</span></h1>
        </div>
        <m.svg className="contact-signal" viewBox="0 0 340 250" fill="none" aria-hidden="true"
          initial={reduced ? false : { rotate: -7, opacity: .65 }} animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: .62, ease }}>
          <ellipse cx="170" cy="125" rx="168" ry="77" transform="rotate(-28 170 125)" stroke="currentColor" />
          <circle cx="170" cy="125" r="92" stroke="currentColor" />
          <path fill="currentColor" d="M128 72h96v96h-22v-58l-72 72-16-16 72-72h-58z" />
          <circle cx="299" cy="52" r="9" fill="currentColor" />
        </m.svg>
        <div className="contact-stage-bottom">
          <p>{t('contact.intro')}</p>
          <ContactChannels />
        </div>
      </div>
    </article>
  )
}
