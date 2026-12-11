import { ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { numberLabel, projects } from './content'
import type { Project } from './content'

function EditorialProject({ project, index }: { project: Project; index: number }) {
  const { t } = useTranslation()
  const reduced = useReducedMotion()
  const copy = `work.projects.${project.slug}`
  const reverse = index % 2 === 1

  return (
    <m.article
      className={`editorial-project editorial-project--${project.slug} ${reverse ? 'editorial-project--reverse' : ''}`}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: .16 }}
      transition={{ duration: .55, ease: [.22, 1, .36, 1] }}
    >
      <div className="editorial-project-visual">
        <div className="editorial-project-index mono">{numberLabel(index)} / 03</div>
        <div className="editorial-desktop-frame">
          <img src={project.image.large} width={1600} height={960}
            alt={t('work.screenshot', { name: project.name })} loading="lazy" decoding="async" />
        </div>
        <div className="editorial-mobile-frame">
          <img src={project.image.mobile} width={390} height={844}
            alt={t('work.mobileScreenshot', { name: project.name })} loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="editorial-project-copy">
        <p className="eyebrow"><span className="slant-mark" aria-hidden="true" />{t(`${copy}.category`)}</p>
        <h2>{project.slug === 'premiumwash' ? <><span className="project-name-lock">PremiumWash</span>{' '}2.0</> : project.name}<span className="accent-dot">.</span></h2>
        <p className="editorial-description">{t(`${copy}.description`)}</p>
        <div className="editorial-meta">
          <div>
            <h3 className="mono">{t('work.features')}</h3>
            <ul role="list">
              {(['first', 'second', 'third'] as const).map((feature) => <li key={feature}>{t(`${copy}.features.${feature}`)}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="mono">{t('work.technology')}</h3>
            <p>{t(`${copy}.technology`)}</p>
          </div>
        </div>
        <div className="editorial-actions">
          <Link className="action-link" to={`/work/${project.slug}`}>{t('ui.viewCase')} <ArrowUpRight aria-hidden="true" /></Link>
          <a className="inline-link" href={project.url} target="_blank" rel="noreferrer">{t('ui.liveSite')} <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </m.article>
  )
}

export function WorkPage() {
  const { t } = useTranslation()

  return (
    <section className="work-editorial" aria-labelledby="work-editorial-title">
      <div className="frame">
        <header className="work-editorial-header">
          <p className="eyebrow"><span className="slant-mark" aria-hidden="true" />{t('work.demoList')}</p>
          <h1 id="work-editorial-title">{t('work.title')}<span className="accent-dot">.</span></h1>
          <p>{t('work.editorialIntro')}</p>
        </header>
        <div className="editorial-list">
          {projects.map((project, index) => <EditorialProject key={project.slug} project={project} index={index} />)}
        </div>
      </div>
    </section>
  )
}
