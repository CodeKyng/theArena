import { type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { ArrowRightIcon } from '@radix-ui/react-icons'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface BentoGridProps extends ComponentPropsWithoutRef<'div'> {
  children: ReactNode
  className?: string
}

interface BentoCardProps extends ComponentPropsWithoutRef<'div'> {
  name: string
  className: string
  background: ReactNode
  Icon: React.ElementType
  description: string
  href: string
  cta: string
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn('grid w-full auto-rows-[22rem] grid-cols-3 gap-4', className)}
      {...props}
    >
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
  ...props
}: BentoCardProps) => (
  <div
    className={cn(
      'group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-xl',
      'border border-[#d7e2f1] bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]',
      className,
    )}
    {...props}
  >
    <div className="absolute inset-0">{background}</div>
    <div className="relative z-10 flex h-full flex-col justify-between p-5">
      <div className="pointer-events-none z-10 flex transform-gpu flex-col gap-1 transition-all duration-300 lg:group-hover:-translate-y-6">
        <Icon className="h-10 w-10 origin-left transform-gpu text-[#1e5cb5] transition-all duration-300 ease-in-out group-hover:scale-90" />
        <h3 className="text-xl font-semibold text-[#173252]">{name}</h3>
        <p className="max-w-lg text-sm leading-relaxed text-[#6b7f98]">{description}</p>
      </div>

      <div className="pointer-events-none flex w-full translate-y-0 transform-gpu flex-row items-center opacity-100 transition-all duration-300 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
        <Button variant="link" asChild size="sm" className="pointer-events-auto p-0 text-[#1e5cb5]">
          <Link to={href}>
            {cta}
            <ArrowRightIcon className="ms-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>

    <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-[#1e5cb5]/[0.03]" />
  </div>
)

export { BentoCard, BentoGrid }
