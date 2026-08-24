import './PlaceholderMedia.css'

interface PlaceholderMediaProps {
  label: string
  aspect?: 'square' | 'video' | 'wide'
  className?: string
}

export function PlaceholderMedia({
  label,
  aspect = 'video',
  className = '',
}: PlaceholderMediaProps) {
  return (
    <div
      className={`placeholder-media placeholder-media--${aspect} ${className}`.trim()}
      role="img"
      aria-label={label}
    >
      <div className="placeholder-media__grid" aria-hidden />
      <span className="placeholder-media__label">{label}</span>
    </div>
  )
}
