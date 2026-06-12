import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

type SmoothScrollProps = {
  enabled?: boolean
  children: ReactNode
}

export function SmoothScroll({ enabled = true, children }: SmoothScrollProps) {
  useEffect(() => {
    if (!enabled) return

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
    })

    const root = document.documentElement
    root.classList.add('lenis', 'lenis-smooth')

    return () => {
      lenis.destroy()
      root.classList.remove('lenis', 'lenis-smooth')
    }
  }, [enabled])

  return children
}
