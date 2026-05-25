'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const NAV = [
  {
    group: 'Getting Started',
    items: [{ href: '/', label: 'Introduction' }],
  },
  {
    group: 'Components',
    items: [
      { href: '/components/button',  label: 'Button'  },
      { href: '/components/input',   label: 'Input'   },
      { href: '/components/badge',   label: 'Badge'   },
      { href: '/components/card',    label: 'Card'    },
      { href: '/components/modal',   label: 'Modal'   },
      { href: '/components/toggle',  label: 'Toggle'  },
      { href: '/components/avatar',  label: 'Avatar'  },
    ],
  },
]

export default function Sidebar() {
  const pathname  = usePathname()
  const [open, setOpen] = useState(false)

  const sidebarContent = (
    <nav className="flex-1 px-4 py-6 space-y-6 overflow-y-auto">
      {/* Brand */}
      <div className="px-2">
        <Link href="/" className="font-bold text-slate-900 text-lg tracking-tight">
          Harbour <span className="text-brand-600">UI</span>
        </Link>
        <p className="text-[10px] text-slate-400 mt-0.5 tracking-wider uppercase">Design System</p>
      </div>

      {NAV.map((section) => (
        <div key={section.group}>
          <p className="px-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
            {section.group}
          </p>
          <ul className="space-y-0.5">
            {section.items.map((item) => {
              const active = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center px-3 py-2 rounded-lg text-sm transition-colors ${
                      active
                        ? 'bg-brand-50 text-brand-600 font-medium'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-500" />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 flex items-center justify-between px-4 h-14 bg-white border-b border-slate-100">
        <Link href="/" className="font-bold text-slate-900 text-lg">
          Harbour <span className="text-brand-600">UI</span>
        </Link>
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <>
          <div className="lg:hidden fixed inset-0 z-30 bg-slate-900/40" onClick={() => setOpen(false)} />
          <aside className="lg:hidden fixed left-0 top-14 bottom-0 z-40 w-64 bg-white border-r border-slate-100 flex flex-col">
            {sidebarContent}
          </aside>
        </>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-slate-100 z-30">
        {sidebarContent}
      </aside>
    </>
  )
}
