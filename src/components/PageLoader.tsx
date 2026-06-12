import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const MONTAGE = [
  { src: '/images/im1.png', tone: 'bw' as const },
  { src: '/images/im2.png', tone: 'color' as const },
  { src: '/images/im2.png', tone: 'bw' as const },
  { src: '/images/im1.png', tone: 'color' as const },
  { src: '/images/im1.png', tone: 'sepia' as const },
  { src: '/images/im2.png', tone: 'bw' as const },
  { src: '/images/im2.png', tone: 'color' as const },
  { src: '/images/im1.png', tone: 'bw' as const },
  { src: '/images/im2.png', tone: 'sepia' as const },
  { src: '/images/im1.png', tone: 'color' as const },
  { src: '/images/im2.png', tone: 'bw' as const },
  { src: '/images/im1.png', tone: 'color' as const },
]

const FLIPBOOK = [
  { src: '/images/im1.png', tone: 'bw' as const },
  { src: '/images/im2.png', tone: 'color' as const },
  { src: '/images/im1.png', tone: 'sepia' as const },
  { src: '/images/im2.png', tone: 'bw' as const },
  { src: '/images/im1.png', tone: 'color' as const },
]

const CUT_DURATIONS = [0.34, 0.3, 0.28, 0.24, 0.21, 0.18, 0.15, 0.13, 0.11, 0.1, 0.09, 0.08]

type PageLoaderProps = {
  onComplete: () => void
}

export function PageLoader({ onComplete }: PageLoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return

      const cuts = gsap.utils.toArray<HTMLElement>('[data-cut]')
      const montage = root.querySelector('[data-montage]')
      const stack = root.querySelector('[data-stack]')
      const cards = gsap.utils.toArray<HTMLElement>('[data-frame-card]')
      const letterbox = gsap.utils.toArray<HTMLElement>('[data-letterbox]')
      const counter = root.querySelector('[data-counter]')
      const studio = root.querySelector('[data-studio]')
      const vignette = root.querySelector('[data-vignette]')
      const exitVeil = root.querySelector('[data-exit-veil]')
      const strobe = root.querySelector('[data-strobe]')

      gsap.set(letterbox, { scaleY: 1 })
      gsap.set(cuts, { opacity: 0, scale: 1.12 })
      gsap.set(montage, { opacity: 1 })
      gsap.set(stack, { opacity: 0, scale: 0.88 })
      gsap.set(cards, {
        rotateX: -88,
        z: -360,
        opacity: 0,
        scale: 1.2,
        transformOrigin: '50% 100%',
      })
      gsap.set(counter, { opacity: 0 })
      gsap.set(studio, { opacity: 0, scale: 0.35 })
      gsap.set(vignette, { opacity: 0.9 })
      gsap.set(exitVeil, { opacity: 0 })
      gsap.set(strobe, { opacity: 0 })

      const counterObj = { v: 1 }

      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true)
          onComplete()
        },
      })

      let cursor = 0.15

      cuts.forEach((cut, index) => {
        const duration = CUT_DURATIONS[index] ?? 0.08
        const flashIn = cursor
        const flashOut = cursor + 0.05

        tl.to(strobe, { opacity: 0.22, duration: 0.06, ease: 'sine.inOut' }, flashIn)
          .to(strobe, { opacity: 0, duration: 0.1, ease: 'sine.out' }, flashOut)
          .set(cuts, { opacity: 0 }, flashIn + 0.02)
          .to(
            cut,
            { opacity: 1, scale: 1, duration: 0.07, ease: 'power3.out' },
            flashIn + 0.03,
          )
          .to(cut, { opacity: 0, duration: 0.06, ease: 'power2.in' }, cursor + duration - 0.06)

        cursor += duration
      })

      tl.to(
        counter,
        { opacity: 1, duration: 0.3 },
        0.5,
      )
        .to(
          counterObj,
          {
            v: 100,
            duration: cursor + 2.5,
            ease: 'power1.inOut',
            onUpdate: () => {
              if (counter) {
                counter.textContent = `${Math.round(counterObj.v)}%`
              }
            },
          },
          0.6,
        )

      const flipStart = cursor + 0.1

      tl.to(montage, { opacity: 0, duration: 0.2, ease: 'power2.in' }, flipStart)
        .to(stack, { opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out' }, flipStart + 0.05)

      cards.forEach((card, index) => {
        const start = flipStart + 0.2 + index * 0.28
        const prior = cards.slice(0, index)

        tl.to(
          card,
          {
            rotateX: 0,
            z: index * 4,
            opacity: 1,
            scale: 1,
            duration: 0.32,
            ease: 'power4.out',
          },
          start,
        )

        if (prior.length > 0) {
          tl.to(
            prior,
            {
              y: (i) => -4 - i * 2.5,
              scale: (i) => 0.992 - i * 0.01,
              rotateX: (i) => 5 + i * 1.2,
              duration: 0.28,
              ease: 'power2.out',
            },
            start + 0.04,
          )
        }
      })

      const convergeStart = flipStart + 0.2 + cards.length * 0.28 + 0.35

      tl.to({}, { duration: 0.25 }, convergeStart)
        .to(
          [stack, montage],
          {
            scale: 0.15,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.inOut',
          },
          convergeStart + 0.25,
        )
        .to(
          studio,
          {
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'power4.out',
          },
          convergeStart + 0.45,
        )
        .to({}, { duration: 0.9 }, convergeStart + 1.2)
        .to(
          [stack, studio, counter, vignette],
          {
            opacity: 0,
            scale: 1.08,
            duration: 0.4,
            ease: 'power2.in',
          },
          convergeStart + 2.15,
        )
        .to(
          strobe,
          { opacity: 0.38, duration: 0.2, ease: 'sine.in' },
          convergeStart + 2.1,
        )
        .to(
          strobe,
          { opacity: 0, duration: 0.5, ease: 'sine.out' },
          convergeStart + 2.28,
        )
        .to(
          letterbox,
          { scaleY: 0, duration: 0.75, ease: 'power4.inOut' },
          convergeStart + 2.25,
        )
        .to(
          exitVeil,
          { opacity: 1, duration: 0.5, ease: 'power2.inOut' },
          convergeStart + 2.55,
        )
        .to(root, { opacity: 0, duration: 0.45, ease: 'power2.inOut' }, convergeStart + 2.95)
    },
    { scope: rootRef },
  )

  if (done) return null

  return (
    <div
      ref={rootRef}
      className="loader-cinema fixed inset-0 z-[100] overflow-hidden bg-black"
      aria-hidden
    >
      <div className="loader-grain-cinema pointer-events-none absolute inset-0 z-30" aria-hidden />
      <div data-vignette className="loader-vignette pointer-events-none absolute inset-0 z-20" aria-hidden />

      <div
        data-letterbox
        className="loader-letterbox pointer-events-none absolute inset-x-0 top-0 z-40 h-[11vh] bg-black"
        aria-hidden
      />
      <div
        data-letterbox
        className="loader-letterbox pointer-events-none absolute inset-x-0 bottom-0 z-40 h-[11vh] bg-black"
        aria-hidden
      />

      <div className="loader-stage absolute inset-0 flex items-center justify-center">
        <div data-montage className="absolute inset-0 z-10 flex items-center justify-center">
          {MONTAGE.map((frame, index) => (
            <div
              key={`cut-${index}`}
              data-cut
              className={`loader-montage-cut loader-frame-card--${frame.tone} absolute overflow-hidden`}
            >
              <img src={frame.src} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>

        <div
          data-stack
          className="loader-stack relative z-20"
        >
          {FLIPBOOK.map((frame, index) => (
            <div
              key={`flip-${index}`}
              data-frame-card
              className={`loader-frame-card loader-frame-card--${frame.tone} absolute inset-0 overflow-hidden`}
              style={{ zIndex: index + 1 }}
            >
              <img src={frame.src} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>

        <div
          data-studio
          className="loader-studio pointer-events-none absolute top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 text-center"
        >
          <span className="block font-cal text-[clamp(36px,8vw,72px)] leading-none font-semibold tracking-[-0.03em] text-white uppercase">
            Maxeene
          </span>
          <span className="mt-4 block text-[11px] tracking-[0.42em] text-white/50 uppercase">
            Film Foundation
          </span>
        </div>
      </div>

      <p
        data-counter
        className="font-cal pointer-events-none absolute right-8 bottom-[calc(11vh+20px)] z-50 text-[13px] font-semibold tracking-[0.2em] text-white/45 uppercase"
      >
        1%
      </p>

      <div
        data-strobe
        className="loader-strobe pointer-events-none absolute inset-0 z-[55]"
        aria-hidden
      />
      <div
        data-exit-veil
        className="pointer-events-none absolute inset-0 z-[60] bg-paper"
        aria-hidden
      />
    </div>
  )
}
