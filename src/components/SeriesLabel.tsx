import { useEffect, useRef } from 'react'
import gsap from 'gsap'

type SeriesLabelProps = {
  label: string
}

export function SeriesLabel({ label }: SeriesLabelProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const prevLabel = useRef(label)
  const isFirst = useRef(true)

  useEffect(() => {
    const el = ref.current
    if (!el || prevLabel.current === label) return

    if (isFirst.current) {
      isFirst.current = false
      prevLabel.current = label
      return
    }

    gsap.fromTo(
      el,
      { opacity: 0, y: 6 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
    )

    prevLabel.current = label
  }, [label])

  return (
    <p ref={ref} className="nav-label self-center uppercase">
      {label}
    </p>
  )
}
