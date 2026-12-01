import { ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import type { MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { numberLabel, projects } from './content'
import type { Project } from './content'
import type { ProjectPreview } from './ProjectImage'

function ProjectCard({ project, index, backTo }: { project: Project; index: number; backTo: '/#work' | '/work' }) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const reduced = useReducedMotion()
  const visual = useRef<HTMLDivElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const to = `/work/${project.slug}`

  function openCase(event: MouseEvent<HTMLAnchorElement>) {
    if (reduced || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    const bounds = visual.current?.getBoundingClientRect()
    if (!bounds?.width || !bounds.height) return

    const { x, y, width, height } = bounds
    const preview: ProjectPreview = {
      x, y, width, height,
      desktopSource: image.current?.naturalWidth ? image.current.currentSrc : undefined,
    }
    event.preventDefault()
    void navigate(to, { state: { backTo, preview } })
  }

  return (
    <article className={`portfolio-project portfolio-project--${project.slug}`}>
      <Link to={to} state={{ backTo }} className="portfolio-card" onClick={openCase}>
        <div className="portfolio-screen" ref={visual}>
          <img ref={image} src={project.image.small}
            srcSet={`${project.image.small} 800w, ${project.image.large} 1600w`}
            sizes="(min-width: 900px) 31vw, 90vw"
            width={1600} height={960} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="portfolio-card-caption">
          <div>
            <h3><span className="project-number">{numberLabel(index)} <span>/</span></span> {project.name}</h3>
            <p>{t(`work.projects.${project.slug}.category`)}</p>
          </div>
          <span className="round-arrow"><ArrowUpRight aria-hidden="true" /></span>
        </div>
      </Link>
    </article>
  )
}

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

export function ProjectGallery({ preview = false }: { preview?: boolean }) {
  const { t } = useTranslation()
  const Heading = preview ? 'h2' : 'h1'
  const id = preview ? 'work' : undefined

  return (
    <section id={id} tabIndex={preview ? -1 : undefined}
      className={`projects-section ${preview ? 'projects-preview' : 'work-page'}`} aria-labelledby="projects-title">
      <div className="frame">
        <div className="projects-header">
          <div>
            <p className="eyebrow"><span className="slant-mark" aria-hidden="true" />{t(preview ? 'work.selected' : 'work.demoList')}</p>
            <Heading id="projects-title">{t('work.title')}<span className="accent-dot">.</span></Heading>
          </div>
          {preview && <Link to="/work" className="inline-link all-work">{t('ui.allWork')} <ArrowUpRight aria-hidden="true" /></Link>}
        </div>
        <svg width="0" height="0" className="project-cut" aria-hidden="true">
          <defs>
            <clipPath id="signature-card" clipPathUnits="objectBoundingBox">
              <path d="M.047 .199Q.057 .097 .163 .082L.882 .006Q1.008 -.006 .995 .109L.937 .879Q.928 1 .814 1H.103Q-.008 1 .006 .899Z" />
            </clipPath>
          </defs>
        </svg>
        <div className="portfolio-grid">
          {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} backTo={preview ? '/#work' : '/work'} />)}
        </div>
      </div>
    </section>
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
