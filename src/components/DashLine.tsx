type DashLineProps = {
  direction?: 'horizontal' | 'vertical'
  className?: string
}

export function DashLine({
  direction = 'horizontal',
  className = '',
}: DashLineProps) {
  return (
    <div
      role="presentation"
      aria-hidden
      className={`dash-line dash-line--${direction} ${className}`}
    />
  )
}
