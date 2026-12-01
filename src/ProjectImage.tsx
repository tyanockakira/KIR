import { animate } from 'motion/mini'
import { useReducedMotion } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Project } from './content'

export type ProjectPreview = Pick<DOMRectReadOnly, 'x' | 'y' | 'width' | 'height'> & {
  desktopSource?: string
}

export function ProjectDesktop({ project, fromPreview, eager }: {
  project: Project
  fromPreview?: ProjectPreview
  eager: boolean
}) {
  const { t } = useTranslation()
  const reduced = useReducedMotion()
  const desktop = useRef<HTMLDivElement>(null)
  const [desktopReady, setDesktopReady] = useState(false)
  const cached = reduced || desktopReady ? undefined : fromPreview?.desktopSource

  useLayoutEffect(() => {
    const element = desktop.current
    if (!element || !fromPreview || reduced) return

    const target = element.getBoundingClientRect()
    // The case opens at the top of the document after navigation.
    const x = fromPreview.x - target.x - window.scrollX
    const y = fromPreview.y - target.y - window.scrollY
    const scaleX = fromPreview.width / target.width
    const scaleY = fromPreview.height / target.height
    const playback = animate(element, {
      transform: [`translate(${x}px, ${y}px) scale(${scaleX}, ${scaleY})`, 'none'],
    }, { duration: .52, ease: [.22, 1, .36, 1] })

    return () => playback.cancel()
  }, [fromPreview, reduced])

  return (
    <figure className="case-desktop">
      <figcaption className="mono">{t(`cases.${project.slug}.desktop`)}</figcaption>
      <div className="case-screen" ref={desktop} data-case-screen>
        <img
          src={project.image.small}
          srcSet={`${project.image.small} 800w, ${project.image.large} 1600w`}
          sizes={project.slug === 'black-bean' ? '(min-width: 900px) 58vw, 90vw' : '(min-width: 1650px) 1456px, 90vw'}
          width={1600}
          height={960}
          alt={t('work.screenshot', { name: project.name })}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          onLoad={cached ? (event) => {
            void event.currentTarget.decode().then(() => setDesktopReady(true), () => {})
          } : undefined}
        />
        {cached && <img className="case-cache" src={cached} width={1600} height={960} alt="" />}
      </div>
    </figure>
  )
}

export function ProjectMobile({ project, eager }: { project: Project; eager: boolean }) {
  const { t } = useTranslation()

  return (
    <figure className="case-phone">
      <figcaption className="mono">{t(`cases.${project.slug}.mobile`)}</figcaption>
      <img src={project.image.mobile} width={390} height={844} decoding="async"
        loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'}
        alt={t('work.mobileScreenshot', { name: project.name })} />
    </figure>
  )
}
