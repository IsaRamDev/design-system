'use client'
import { forwardRef, useId } from 'react'

/**
 * Input component with built-in label, helper text, and validation states.
 * Uses useId() so labels always associate correctly — even with SSR.
 *
 * @param {string}  label
 * @param {string}  helperText
 * @param {string}  error       - shows red border + error message
 * @param {boolean} success     - shows green border
 * @param {string}  size        - 'sm' | 'md' | 'lg'
 */
const Input = forwardRef(function Input(
  {
    label,
    helperText,
    error,
    success,
    size = 'md',
    disabled = false,
    required = false,
    className = '',
    ...props
  },
  ref
) {
  const id = useId()

  const borderClass = error
    ? 'border-red-400 focus:ring-red-400'
    : success
    ? 'border-emerald-400 focus:ring-emerald-400'
    : 'border-slate-200 focus:ring-brand-500'

  const sizeClass = {
    sm: 'text-xs px-3 py-1.5 rounded-md',
    md: 'text-sm px-3.5 py-2 rounded-lg',
    lg: 'text-base px-4 py-2.5 rounded-xl',
  }[size]

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-slate-700"
        >
          {label}
          {required && <span className="text-red-500 ml-1" aria-hidden="true">*</span>}
        </label>
      )}

      <div className="relative">
        <input
          ref={ref}
          id={id}
          disabled={disabled}
          required={required}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${id}-error` : helperText ? `${id}-helper` : undefined
          }
          className={[
            'w-full border bg-white text-slate-900 placeholder-slate-400',
            'transition-all duration-150',
            'focus:outline-none focus:ring-2 focus:ring-offset-0',
            'disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed',
            borderClass,
            sizeClass,
          ].join(' ')}
          {...props}
        />

        {/* Status icon */}
        {(error || success) && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            {error   && <ErrorIcon />}
            {success && <SuccessIcon />}
          </span>
        )}
      </div>

      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-red-500 flex items-center gap-1">
          {error}
        </p>
      )}

      {helperText && !error && (
        <p id={`${id}-helper`} className="text-xs text-slate-400">
          {helperText}
        </p>
      )}
    </div>
  )
})

Input.displayName = 'Input'
export default Input

const ErrorIcon   = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
)
const SuccessIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/>
  </svg>
)
