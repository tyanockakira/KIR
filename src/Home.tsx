import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { contacts, projects } from './content'
import type { Project } from './content'
import './home.css'

function HomeProject({ project }: { project: Project }) {
  const { t } = useTranslation()
  const featured = project.slug === 'premiumwash'
  const name = featured ? 'PremiumWash' : project.name
  const copy = `home.projects.${project.slug}`
  const demoUrl = 'demoPath' in project ? new URL(project.demoPath, project.url).href : project.url
  const viewLabel = t('home.viewWebsiteLink', { name })
  const desktopSizes = featured
    ? '(min-width: 1096px) 690px, (min-width: 720px) calc(69vw - 66px), 80vw'
    : '(min-width: 1096px) 400px, (min-width: 720px) calc(41vw - 49px), 82vw'

  return (
    <article className={`home-project home-project--${project.slug}`}>
      <a className="home-project-art" href={demoUrl} target="_blank" rel="noopener noreferrer" aria-label={viewLabel}>
        <img className="home-project-desktop" src={project.image.small}
          srcSet={`${project.image.small} 800w, ${project.image.large} 1600w`} sizes={desktopSizes}
          width={1600} height={960} alt="" decoding="async"
          loading={featured ? 'eager' : 'lazy'} fetchPriority={featured ? 'high' : undefined} />
        <img className="home-project-phone" src={project.image.mobile} width={390} height={844}
          alt="" decoding="async" loading={featured ? 'eager' : 'lazy'} />
      </a>
      <div className="home-project-details">
        <div>
          <h3>{name}</h3>
          <p className="home-project-use">{t(`${copy}.use`)}</p>
          <p className="home-project-description">{t(`${copy}.description`)}</p>
        </div>
        <div className="home-project-links">
          <a href={demoUrl} target="_blank" rel="noopener noreferrer" aria-label={viewLabel}>
            {t('home.viewWebsite')} <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}

export function Home() {
  const { t } = useTranslation()

  return (
    <div className="home-frame">
      <section className="home-intro" aria-labelledby="home-title">
        <h1 id="home-title">{t('home.title')}</h1>
        <p>{t('home.intro')}</p>
      </section>
      <section id="work" tabIndex={-1} aria-labelledby="home-work-title">
        <div className="home-work-heading">
          <h2 id="home-work-title">{t('work.selected')}</h2>
          <p>{t('home.demoProjects')}</p>
        </div>
        <div className="home-projects">
          {projects.map((project) => <HomeProject key={project.slug} project={project} />)}
        </div>
      </section>
    </div>
  )
}

export function HomeFooter() {
  const { t } = useTranslation()

  if (!contacts.telegram) return null

  return (
    <footer className="home-frame home-footer">
      <h2>{t('home.contact')}</h2>
      <a href={contacts.telegram} target="_blank" rel="noreferrer">{t('ui.writeTelegram')}</a>
    </footer>
  )
}
