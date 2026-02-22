import { ButtonHTMLAttributes, forwardRef } from 'react'
import { clsx } from 'clsx'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'ghost'
  size?: 'sm' | 'md'
}

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { className, variant = 'default', size = 'md', ...props },
  ref
) {
  const base =
    'inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none rounded-md'
  const variants = {
    default:
      'bg-primary text-primary-foreground hover:opacity-90',
    ghost:
      'bg-transparent hover:bg-muted text-foreground'
  }
  const sizes = {
    sm: 'h-8 px-3',
    md: 'h-10 px-4'
  }
  return (
    <button
      ref={ref}
      className={clsx(base, variants[variant], sizes[size], className)}
      {...props}
    />
  )
})
