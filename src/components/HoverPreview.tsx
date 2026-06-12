import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export type PreviewPosition = {
  top: string
  left: string
}

export type Project = {
  seriesTitle: string
  titleLine1: string
  titleLine2: string
  quote: string
  images: string[]
  previewPosition: PreviewPosition
}

type HoverPreviewProps = {
  project: Project | null
}

const MOBILE_PREVIEW = { top: '44%', left: '50%' }

function getPreviewPosition(project: Project | null) {
  if (!project) return MOBILE_PREVIEW

  const isMobile = window.matchMedia('(max-width: 767px)').matches
  return isMobile ? MOBILE_PREVIEW : project.previewPosition
}

export function HoverPreview({ project }: HoverPreviewProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const imagesRef = useRef<HTMLDivElement>(null)
  const prevProjectRef = useRef<Project | null>(null)

  const isStacked = (project?.images.length ?? 0) > 1

  useEffect(() => {
    const frame = frameRef.current
    const inner = innerRef.current
    const images = imagesRef.current
    if (!frame || !inner || !images) return

    gsap.set(frame, { xPercent: -50, yPercent: -50 })

    if (project) {
      const isSwitch = prevProjectRef.current !== null
      const position = getPreviewPosition(project)

      gsap.to(frame, {
        top: position.top,
        left: position.left,
        duration: isSwitch ? 0.7 : 0,
        ease: 'power3.out',
      })

      if (isSwitch) {
        gsap.fromTo(
          images,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' },
        )
        gsap.fromTo(
          inner,
          { scale: 0.96 },
          { scale: 1, duration: 0.5, ease: 'power3.out' },
        )
      } else {
        gsap.fromTo(
          inner,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out' },
        )
      }
    } else if (prevProjectRef.current) {
      gsap.to(inner, {
        opacity: 0,
        scale: 0.92,
        duration: 0.35,
        ease: 'power2.in',
      })
    }

    prevProjectRef.current = project
  }, [project])

  useEffect(() => {
    const frame = frameRef.current
    if (!frame || !project) return

    const onResize = () => {
      const position = getPreviewPosition(project)
      gsap.set(frame, { top: position.top, left: position.left })
    }

    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [project])

  const position = project ? getPreviewPosition(project) : MOBILE_PREVIEW

  return (
    <div
      ref={frameRef}
      className="pointer-events-none fixed z-30 max-md:z-50"
      style={{
        top: position.top,
        left: position.left,
      }}
      aria-hidden={!project}
    >
      <div ref={innerRef} className="opacity-0">
        <div className="border border-ink bg-paper p-2 max-md:p-1.5 md:p-2.5">
          <div
            key={project?.titleLine1 ?? 'idle'}
            ref={imagesRef}
            className={`flex flex-col ${
              isStacked
                ? 'w-[min(42vw,160px)] gap-1.5 sm:w-[200px] sm:gap-2 md:w-[228px]'
                : 'w-[min(42vw,160px)] sm:w-[200px] md:w-[228px]'
            }`}
          >
            {(project?.images ?? []).map((src) =>
              isStacked ? (
                <div
                  key={src}
                  className="overflow-hidden rounded-[3px] border border-white bg-white p-[2px] md:p-[3px]"
                >
                  <img
                    src={src}
                    alt=""
                    className="aspect-4/3 w-full rounded-[2px] object-cover"
                  />
                </div>
              ) : (
                <img
                  key={src}
                  src={src}
                  alt=""
                  className="aspect-[3/4] w-full object-cover"
                />
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
