import { useCallback, useState } from 'react'
import { PROJECTS, formatSeriesLabel } from './data/projects'
import { DashLine } from './components/DashLine'
import { HamburgerIcon } from './components/HamburgerIcon'
import { HoverPreview } from './components/HoverPreview'
import { PageLoader } from './components/PageLoader'
import { SeriesLabel } from './components/SeriesLabel'
import { SmoothScroll } from './components/SmoothScroll'

function canHover() {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const isPreviewing = hoveredIndex !== null
  const activeIndex = hoveredIndex ?? 0
  const activeProject = isPreviewing ? PROJECTS[hoveredIndex] : null
  const previewProject = isPreviewing ? PROJECTS[hoveredIndex] : null
  const seriesLabel = isPreviewing
    ? formatSeriesLabel(activeIndex, previewProject!.seriesTitle)
    : formatSeriesLabel(0, PROJECTS[0].seriesTitle)

  const handleProjectEnter = useCallback((index: number) => {
    if (canHover()) setHoveredIndex(index)
  }, [])

  const handleProjectLeave = useCallback(() => {
    if (canHover()) setHoveredIndex(null)
  }, [])

  const handleProjectTap = useCallback((index: number) => {
    if (!canHover()) {
      setHoveredIndex((prev) => (prev === index ? null : index))
    }
  }, [])

  return (
    <>
      {!loaded && <PageLoader onComplete={() => setLoaded(true)} />}

      <SmoothScroll enabled={loaded}>
        <div
          className={`site-shell min-h-screen bg-paper transition-opacity duration-700 ${
            loaded ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <div className="site-guides" aria-hidden>
            <div className="site-guide site-guide--left">
              <DashLine direction="vertical" className="h-full" />
            </div>
            <div className="site-guide site-guide--right">
              <DashLine direction="vertical" className="h-full" />
            </div>
          </div>

          <header
            className={`site-header relative py-5 md:py-7 ${
              isPreviewing ? 'site-header--previewing' : ''
            }`}
            style={{
              paddingLeft: 'var(--guide-inset)',
              paddingRight: 'var(--guide-inset)',
            }}
          >
            <div className="grid grid-cols-[1fr_auto] items-start gap-3 md:grid-cols-[1fr_auto_1fr] md:gap-4">
              <div>
                <p className="logo-title uppercase">MAXEENE</p>
                <p className="logo-sub uppercase">FILM FOUNDATION</p>
              </div>

              <div className="hidden min-h-[52px] flex-col items-center justify-center gap-1 md:flex">
                <SeriesLabel label={seriesLabel} />
                <p
                  className={`text-[10px] font-medium tracking-[0.14em] text-quote uppercase transition-opacity duration-300 ${
                    isPreviewing && previewProject ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden={!isPreviewing}
                >
                  {previewProject
                    ? `${previewProject.titleLine1} ${previewProject.titleLine2}`
                    : 'Placeholder'}
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  className="font-cal flex cursor-pointer items-center gap-2 bg-ink px-3 py-2 text-[14px] font-semibold tracking-[-0.6%] text-paper uppercase transition-opacity hover:opacity-85 md:gap-3 md:px-5 md:py-3 md:text-[20px]"
                >
                  Menu
                  <HamburgerIcon />
                </button>
              </div>
            </div>

            {isPreviewing && previewProject && (
              <div className="mt-4 flex flex-col items-center gap-1 md:hidden">
                <SeriesLabel label={seriesLabel} />
                <p className="text-center text-[9px] font-medium tracking-[0.12em] text-quote uppercase">
                  {previewProject.titleLine1} {previewProject.titleLine2}
                </p>
              </div>
            )}

            <DashLine className="absolute right-0 bottom-0 left-0" />
          </header>

          <section
            className="py-8 md:py-16"
            style={{
              paddingLeft: 'var(--guide-inset)',
              paddingRight: 'var(--guide-inset)',
            }}
          >
            <p className="hero-copy max-w-[28ch] md:ml-auto md:max-w-[24ch] md:text-right md:mr-12">
              See the latest films and live events in 2D and 3D at Vue cinemas.
            </p>
          </section>

          <main
            className="flex flex-col gap-3 py-3"
            style={{
              paddingLeft: 'var(--guide-inset)',
              paddingRight: 'var(--guide-inset)',
            }}
          >
            {PROJECTS.map((project, index) => {
              const isActive = hoveredIndex === index
              const isDimmed = hoveredIndex !== null && !isActive

              return (
                <section
                  key={project.titleLine1}
                  className="relative bg-card"
                  onMouseEnter={() => handleProjectEnter(index)}
                  onMouseLeave={handleProjectLeave}
                  onClick={() => handleProjectTap(index)}
                >
                  <div className="flex min-h-[148px] flex-col justify-end gap-4 px-4 py-8 md:grid md:min-h-[188px] md:grid-cols-2 md:gap-0 md:px-8 md:py-10">
                    <div className="flex items-end">
                      <h2
                        className={`project-title uppercase transition-colors duration-300 ${
                          isDimmed
                            ? 'text-muted'
                            : isActive
                              ? 'text-ink'
                              : 'text-muted'
                        }`}
                      >
                        <span className="block">{project.titleLine1}</span>
                        <span className="block">{project.titleLine2}</span>
                      </h2>
                    </div>

                    <div className="flex items-end md:justify-end">
                      <p
                        className={`project-quote uppercase transition-colors duration-300 md:text-right ${
                          isActive ? 'text-quote/50' : 'text-quote'
                        }`}
                      >
                        &ldquo;{project.quote}&rdquo;
                      </p>
                    </div>
                  </div>
                </section>
              )
            })}
          </main>

          <DashLine />

          <HoverPreview project={activeProject} />
        </div>
      </SmoothScroll>
    </>
  )
}
