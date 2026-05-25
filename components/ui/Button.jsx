'use client'
import { forwardRef } from 'react'

const VARIANTS = {
  primary:   'bg-brand-600 text-white border-transparent hover:bg-brand-700 focus-visible:ring-brand-500',
  secondary: 'bg-slate-100 text-slate-700 border-transparent hover:bg-slate-200 focus-visible:ring-slate-400',
  outline:   'bg-transparent text-slate-700 border-slate-300 hover:bg-slate-50 focus-visible:ring-slate-400',
  ghost:     'bg-transparent text-slate-600 border-transparent hover:bg-slate-100 focus-visible:ring-slate-400',
  danger:    'bg-red-600 text-white border-transparent hover:bg-red-700 focus-visible:ring-red-500',
}

const SIZES = {
  sm: 'text-xs px-3 py-1.5 rounded-md gap-1.5',
  md: 'text-sm px-4 py-2 rounded-lg gap-2',
  lg: 'text-base px-5 py-2.5 rounded-xl gap-2',
}

/**
 * Button component.
 *
 * @param {'primary'|'secondary'|'outline'|'ghost'|'danger'} variant
 * @param {'sm'|'md'|'lg'} size
 * @param {boolean} loading  - shows spinner and disables interaction
 * @param {boolean} disabled
 * @param {React.ReactNode} leftIcon  - rendered before children
 * @param {React.ReactNode} rightIcon - rendered after children
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    leftIcon,
    rightIcon,
    children,
    className = '',
    ...props
  },
  ref
) {
  const isDisabled = disabled || loading

  return (
    <button
      ref={ref}
      disabled={isDisabled}
      aria-busy={loading}
      className={[
        'inline-flex items-center justify-center font-medium border',
        'transition-all duration-150 select-none',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'active:scale-[0.97]',
        VARIANTS[variant] ?? VARIANTS.primary,
        SIZES[size]   ?? SIZES.md,
        className,
      ].join(' ')}
      {...props}
    >
      {loading && <Spinner size={size} />}
      {!loading && leftIcon && <span aria-hidden="true">{leftIcon}</span>}
      {children}
      {rightIcon && <span aria-hidden="true">{rightIcon}</span>}
    </button>
  )
})

Button.displayName = 'Button'
export default Button

function Spinner({ size }) {
  const dim = size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'
  return (
    <svg className={`animate-spin ${dim}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  )
}
