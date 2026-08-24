import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

type Variant = 'primary' | 'secondary' | 'ghost' | 'accent'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  children: ReactNode
  asLink?: boolean
  href?: string
  external?: boolean
}

export function Button({
  variant = 'primary',
  children,
  className = '',
  asLink,
  href,
  external,
  ...rest
}: ButtonProps) {
  const classes = `btn btn--${variant} ${className}`.trim()

  if (asLink && href) {
    return (
      <a
        className={classes}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}
