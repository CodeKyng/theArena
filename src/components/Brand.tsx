import { brand } from '../assets/paths'
import { Link } from 'react-router-dom'

type BrandProps = {
  to?: string
  /** Hide the wordmark (logo mark only) */
  markOnly?: boolean
  /** Force light or dark mark; auto picks based on context classes when omitted */
  variant?: 'auto' | 'dark' | 'light'
  className?: string
  /** Larger mark + refined wordmark for primary chrome (sidebar) */
  size?: 'sm' | 'md' | 'lg'
}

/**
 * The Arena wordmark + monogram logo.
 * - `dark` mark (logo.png): navy + crimson — for light backgrounds
 * - `light` mark (logo-light.png): white + crimson — for dark backgrounds (sidebar, dark auth)
 */
export default function Brand({
  to = '/',
  markOnly = false,
  variant = 'auto',
  className = '',
  size = 'md',
}: BrandProps) {
  const classes = [
    'brand',
    size !== 'md' ? `brand-size-${size}` : '',
    variant !== 'auto' ? `brand-${variant}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const dim = size === 'lg' ? 36 : size === 'sm' ? 22 : 28

  return (
    <Link className={classes} to={to} aria-label="The Arena home">
      <span className="brand-mark" aria-hidden="true">
        <img
          className="brand-logo brand-logo-dark"
          src={brand.logo}
          alt=""
          width={dim}
          height={dim}
          decoding="async"
        />
        <img
          className="brand-logo brand-logo-light"
          src={brand.logoLight}
          alt=""
          width={dim}
          height={dim}
          decoding="async"
        />
      </span>
      {!markOnly && (
        <span className="brand-text">
          <span className="brand-text-the">the</span>
          <span className="brand-text-arena">Arena</span>
        </span>
      )}
    </Link>
  )
}
