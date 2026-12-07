import { brand } from '../assets/paths'
import { Link } from 'react-router-dom'

type BrandProps = {
  to?: string
  /** Hide the wordmark (logo mark only) */
  markOnly?: boolean
  /** Force light or dark mark; auto picks based on context classes when omitted */
  variant?: 'auto' | 'dark' | 'light'
  className?: string
}

/**
 * The Arena wordmark + monogram logo.
 * - `dark` mark (default logo.png): navy + crimson — for light backgrounds
 * - `light` mark (logo-light.png): white + crimson — for dark backgrounds (sidebar, dark auth)
 */
export default function Brand({
  to = '/',
  markOnly = false,
  variant = 'auto',
  className = '',
}: BrandProps) {
  const classes = ['brand', variant !== 'auto' ? `brand-${variant}` : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <Link className={classes} to={to} aria-label="The Arena home">
      <span className="brand-mark" aria-hidden="true">
        <img
          className="brand-logo brand-logo-dark"
          src={brand.logo}
          alt=""
          width={28}
          height={28}
          decoding="async"
        />
        <img
          className="brand-logo brand-logo-light"
          src={brand.logoLight}
          alt=""
          width={28}
          height={28}
          decoding="async"
        />
      </span>
      {!markOnly && (
        <span className="brand-text">
          the<span className="brand-accent">arena</span>
        </span>
      )}
    </Link>
  )
}
