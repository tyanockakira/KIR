import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigationType } from 'react-router-dom'
import { numberLabel, projects } from './content'
import type { Project } from './content'
import type { CaseFeature } from './i18n'
import { ProjectDesktop, ProjectMobile } from './ProjectImage'
import type { ProjectPreview } from './ProjectImage'
import './cases.css'

export function Case({ project }: { project: Project }) {
  const { t } = useTranslation()
  const reduced = useReducedMotion()
  const { state } = useLocation()
  const preview: ProjectPreview | undefined = useNavigationType() === 'PUSH' ? state?.preview : undefined
  const backTo = state?.backTo === '/#work' ? '/#work' : '/work'
  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  const copy = `cases.${project.slug}` as const
  const category = t(`work.projects.${project.slug}.category`)
  const isCoffee = project.slug === 'black-bean'
  const featureItems = t(`${copy}.features`, { returnObjects: true }) as CaseFeature[]

  const heading = (
    <m.header className="case-heading"
      initial={reduced ? false : { opacity: .65, y: 8 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .36, ease: [.22, 1, .36, 1] }}
    >
      <p className="mono case-category"><span>{numberLabel(index)}</span> {category}</p>
      <h1>{project.slug === 'premiumwash' ? <><span className="case-name-lock">PremiumWash</span>{' '}2.0</> : project.name}</h1>
      <p className="case-lead">{t(`${copy}.lead`)}</p>
      <a className="action-link case-live" href={project.url}>{t('ui.liveSite')}<ArrowUpRight aria-hidden="true" /></a>
    </m.header>
  )
  const desktop = <ProjectDesktop project={project} fromPreview={isCoffee ? undefined : preview} eager={!isCoffee} />
  const mobile = <ProjectMobile project={project} eager={isCoffee} />
  const story = (
    <div className="case-story">
      <section>
        <h2 className="mono">{t('work.task')}</h2>
        <p>{t(`${copy}.brief`)}</p>
      </section>
      <section>
        <h2 className="mono">{t('cases.solution')}</h2>
        <p>{t(`${copy}.solution`)}</p>
      </section>
    </div>
  )
  const features = (
    <section className="case-features">
      <h2 className="mono">{t('work.features')}</h2>
      <ol role="list">
        {featureItems.map(({ title, detail }, featureIndex) => (
          <li key={title}>
            <span className="mono" aria-hidden="true">{numberLabel(featureIndex)}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  )
  const technology = (
    <section className="case-stack">
      <h2 className="mono">{t('work.technology')}</h2>
      <ul role="list">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>
  )

  let layout
  switch (project.slug) {
    case 'premiumwash':
      layout = (
        <>
          <div className="wash-cover">{heading}{desktop}</div>
          <div className="wash-spread">
            {story}
            {mobile}
            <div className="wash-details">{features}{technology}</div>
          </div>
        </>
      )
      break
    case 'black-bean':
      layout = (
        <>
          <div className="bean-cover">{heading}{mobile}</div>
          <div className="bean-spread">{story}{desktop}</div>
          <div className="bean-details">{features}{technology}</div>
        </>
      )
      break
    case 'axis':
      layout = (
        <>
          <div className="axis-cover">
            <div className="axis-intro">{heading}{technology}</div>
            {desktop}
          </div>
          <div className="axis-spread">
            <div>{story}{features}</div>
            {mobile}
          </div>
        </>
      )
      break
  }

  return (
    <article className={`case-section case-section--${project.slug}`}>
      <div className="frame case-frame">
        <div className="case-navigation">
          <Link to={backTo} className="inline-link"><ArrowLeft aria-hidden="true" />{t('ui.backToWork')}</Link>
          <span className="mono">{t('work.demo')}</span>
        </div>
        {layout}
        <Link to={`/work/${next.slug}`} state={{ backTo }} className="case-next">
          <span><span className="mono">{t('ui.next')}</span><strong>{next.name}</strong></span>
          <span className="round-arrow"><ArrowRight aria-hidden="true" /></span>
        </Link>
      </div>
    </article>
  )
}

export function NotFound() {
  const { t } = useTranslation()
  return (
    <section className="frame missing-page">
      <h1>{t('missing.title')}</h1>
      <Link to="/" className="action-link"><ArrowLeft aria-hidden="true" />{t('missing.home')}</Link>
    </section>
  )
}
