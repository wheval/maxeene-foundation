import type { Project } from '../components/HoverPreview'

export const PROJECTS: Project[] = [
  {
    seriesTitle: 'COUTURE',
    titleLine1: 'MY PROJECT X',
    titleLine2: 'DOCUMENTARY',
    quote: 'RIVETING SOUNDTRACK',
    images: ['/images/im1.png', '/images/im2.png'],
    previewPosition: { top: '42%', left: '51%' },
  },
  {
    seriesTitle: 'AWARDS',
    titleLine1: 'DIRECTOR OF THE',
    titleLine2: 'YEAR AWARD',
    quote: 'BEST SHOT WITH THE KING',
    images: ['/images/im2.png'],
    previewPosition: { top: '54%', left: '43%' },
  },
  {
    seriesTitle: 'HERITAGE',
    titleLine1: 'SAVOY',
    titleLine2: 'DOCUMENTARY',
    quote: 'HISTORY THROUGH A HEROINE',
    images: ['/images/im1.png'],
    previewPosition: { top: '63%', left: '57%' },
  },
  {
    seriesTitle: 'NIGHT',
    titleLine1: 'NEON NOIR',
    titleLine2: 'SHORT FILM',
    quote: 'LIGHTS NEVER LIE',
    images: ['/images/im2.png', '/images/im1.png'],
    previewPosition: { top: '48%', left: '46%' },
  },
  {
    seriesTitle: 'NATURE',
    titleLine1: 'BOTANICA',
    titleLine2: 'SERIES',
    quote: 'ROOTS IN MOTION',
    images: ['/images/im1.png'],
    previewPosition: { top: '58%', left: '54%' },
  },
  {
    seriesTitle: 'DRAMA',
    titleLine1: "KING'S COURT",
    titleLine2: 'FEATURE',
    quote: 'POWER IN EVERY FRAME',
    images: ['/images/im2.png'],
    previewPosition: { top: '67%', left: '49%' },
  },
  {
    seriesTitle: 'SPORT',
    titleLine1: 'MIDNIGHT',
    titleLine2: 'RUN',
    quote: 'FLOODLIGHT FEVER',
    images: ['/images/im2.png', '/images/im1.png'],
    previewPosition: { top: '52%', left: '58%' },
  },
  {
    seriesTitle: 'ART',
    titleLine1: 'GLASSHOUSE',
    titleLine2: 'INSTALLATION',
    quote: 'REFRACTIONS OF TIME',
    images: ['/images/im1.png'],
    previewPosition: { top: '71%', left: '45%' },
  },
]

export function formatSeriesLabel(index: number, seriesTitle: string) {
  return `(${String(index + 1).padStart(2, '0')}) ${seriesTitle}`
}
