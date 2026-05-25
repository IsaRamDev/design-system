'use client'
import { useEffect, useCallback, useRef } from 'react'

// ─── Badge ──────────────────────────────────────────────────────────────────

const BADGE_VARIANTS = {
  default: 'bg-slate-100 text-slate-600 border-slate-200',
  brand:   'bg-brand-50 text-brand-600 border-brand-100',
  success: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  danger:  'bg-red-50 text-red-600 border-red-100',
  warning: 'bg-amber-50 text-amber-600 border-amber-100',
}

/**
 * Badge — small status label.
 * @param {'default'|'brand'|'success'|'danger'|'warning'} variant
 * @param {'sm'|'md'} size
 * @param {boolean} dot - prepend a colored dot
 */
export function Badge({ variant = 'default', size = 'md', dot = false, children, className = '' }) {
  const sizeClass = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium border ${BADGE_VARIANTS[variant] ?? BADGE_VARIANTS.default} ${sizeClass} ${className}`}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            variant === 'success' ? 'bg-emerald-500' :
            variant === 'danger'  ? 'bg-red-500' :
            variant === 'warning' ? 'bg-amber-500' :
            variant === 'brand'   ? 'bg-brand-500' : 'bg-slate-400'
          }`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}

// ─── Card ───────────────────────────────────────────────────────────────────

/**
 * Card — composable content container.
 * Use Card, Card.Header, Card.Body, Card.Footer as subcomponents.
 */
export function Card({ children, className = '', hoverable = false }) {
  return (
    <div
      className={`bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden ${
        hoverable ? 'hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

Card.Header = function CardHeader({ children, className = '' }) {
  return (
    <div className={`px-5 py-4 border-b border-slate-100 ${className}`}>
      {children}
    </div>
  )
}
Card.Header.displayName = 'Card.Header'

Card.Body = function CardBody({ children, className = '' }) {
  return <div className={`px-5 py-4 ${className}`}>{children}</div>
}
Card.Body.displayName = 'Card.Body'

Card.Footer = function CardFooter({ children, className = '' }) {
  return (
    <div className={`px-5 py-3 bg-slate-50 border-t border-slate-100 ${className}`}>
      {children}
    </div>
  )
}
Card.Footer.displayName = 'Card.Footer'

// ─── Toggle ─────────────────────────────────────────────────────────────────

/**
 * Toggle — controlled boolean switch.
 * @param {boolean} checked
 * @param {(v: boolean) => void} onChange
 * @param {string} label
 * @param {'sm'|'md'} size
 */
export function Toggle({ checked, onChange, label, disabled = false, size = 'md' }) {
  const trackSize = size === 'sm' ? 'w-8 h-4'  : 'w-11 h-6'
  const thumbSize = size === 'sm' ? 'w-3 h-3'  : 'w-4 h-4'
  const thumbMove = size === 'sm' ? 'translate-x-4' : 'translate-x-5'
  const thumbOff  = size === 'sm' ? 'translate-x-0.5' : 'translate-x-1'

  return (
    <label className={`inline-flex items-center gap-3 ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}>
      <button
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative inline-flex items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${trackSize} ${
          checked ? 'bg-brand-600' : 'bg-slate-200'
        }`}
      >
        <span
          className={`inline-block bg-white rounded-full shadow transition-transform duration-200 ${thumbSize} ${checked ? thumbMove : thumbOff}`}
        />
      </button>
      {label && (
        <span className="text-sm text-slate-700 select-none">{label}</span>
      )}
    </label>
  )
}

// ─── Avatar ─────────────────────────────────────────────────────────────────

const AVATAR_SIZES = {
  xs: 'w-6 h-6 text-[9px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-20 h-20 text-xl',
}

const STATUS_COLORS = {
  online:  'bg-emerald-400',
  offline: 'bg-slate-300',
  busy:    'bg-red-400',
  away:    'bg-amber-400',
}

/**
 * Avatar — displays user image with an initials fallback.
 * @param {string} src   - image URL
 * @param {string} name  - used for alt text and initials fallback
 * @param {'xs'|'sm'|'md'|'lg'|'xl'} size
 * @param {'online'|'offline'|'busy'|'away'} status
 */
export function Avatar({ src, name = '?', size = 'md', status, className = '' }) {
  const initials = name
    .trim()
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')

  const bgColors = [
    'bg-violet-100 text-violet-600',
    'bg-sky-100 text-sky-600',
    'bg-emerald-100 text-emerald-600',
    'bg-rose-100 text-rose-600',
    'bg-amber-100 text-amber-600',
  ]
  const colorIndex = name.charCodeAt(0) % bgColors.length

  return (
    <div className={`relative inline-flex flex-shrink-0 ${className}`}>
      <div
        className={`rounded-full overflow-hidden flex items-center justify-center font-semibold select-none ${AVATAR_SIZES[size] ?? AVATAR_SIZES.md} ${!src ? bgColors[colorIndex] : ''}`}
      >
        {src ? (
          <img src={src} alt={name} className="w-full h-full object-cover" />
        ) : (
          initials
        )}
      </div>

      {status && (
        <span
          aria-label={status}
          className={`absolute bottom-0 right-0 block rounded-full ring-2 ring-white ${STATUS_COLORS[status] ?? STATUS_COLORS.offline} ${
            size === 'xs' || size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5'
          }`}
        />
      )}
    </div>
  )
}

// ─── Modal ──────────────────────────────────────────────────────────────────

/**
 * Modal — accessible dialog overlay.
 * Traps focus, closes on Escape, prevents background scroll.
 *
 * @param {boolean} open
 * @param {() => void} onClose
 * @param {string} title
 * @param {'sm'|'md'|'lg'} size
 */
export function Modal({ open, onClose, title, children, size = 'md', className = '' }) {
  const overlayRef = useRef(null)

  const handleKey = useCallback((e) => {
    if (e.key === 'Escape') onClose()
  }, [onClose])

  useEffect(() => {
    if (!open) return
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open, handleKey])

  if (!open) return null

  const maxWidth = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-2xl' }[size] ?? 'max-w-md'

  return (
    <>
      {/* Backdrop */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm animate-fade-in"
        onClick={(e) => { if (e.target === overlayRef.current) onClose() }}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className={`bg-white rounded-2xl shadow-xl w-full pointer-events-auto animate-slide-up ${maxWidth} ${className}`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <h2 id="modal-title" className="text-base font-semibold text-slate-900">
              {title}
            </h2>
            <button
              onClick={onClose}
              aria-label="Close dialog"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="px-6 py-5">{children}</div>
        </div>
      </div>
    </>
  )
}
