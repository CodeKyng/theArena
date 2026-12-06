import { type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

interface BentoGridProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode
  className?: string
}

interface BentoCardProps extends ComponentPropsWithoutRef<'div'> {
  name: string
  className?: string
  background?: ReactNode
  Icon: React.ElementType
  description: string
  href: string
  cta: string
  badge?: string
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div className={cn('feature-bento-grid', className)} {...props}>
      {children}
    </div>
  )
}

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  badge,
  ...props
}: BentoCardProps) => (
  <Link
    to={href}
    className={cn('feature-card group', className)}
    {...(props as object)}
  >
    <div className="feature-card-bg" aria-hidden="true">
      {background}
    </div>
    <div className="feature-card-body">
      <div className="feature-card-top">
        <span className="feature-card-icon">
          <Icon size={22} strokeWidth={1.75} />
        </span>
        {badge ? <span className="feature-card-badge">{badge}</span> : null}
      </div>
      <div className="feature-card-copy">
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
      <span className="feature-card-cta">
        {cta}
        <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
      </span>
    </div>
    <div className="feature-card-sheen" aria-hidden="true" />
  </Link>
)

export { BentoCard, BentoGrid }
