import Link from 'next/link'

const COMPONENTS = [
  { slug: 'button',  label: 'Button',  desc: 'Trigger actions. Supports 5 variants, 3 sizes, loading state.' },
  { slug: 'input',   label: 'Input',   desc: 'Text fields with labels, error, success, and helper text.' },
  { slug: 'badge',   label: 'Badge',   desc: 'Status indicators and category labels.' },
  { slug: 'card',    label: 'Card',    desc: 'Content containers with composable subcomponents.' },
  { slug: 'modal',   label: 'Modal',   desc: 'Accessible dialog overlay with keyboard and focus management.' },
  { slug: 'toggle',  label: 'Toggle',  desc: 'Controlled boolean switch with smooth animation.' },
  { slug: 'avatar',  label: 'Avatar',  desc: 'User representations with image, initials fallback, and status.' },
]

const TOKENS = [
  { name: '--color-brand',   value: '#6366f1', label: 'Brand' },
  { name: '--color-success', value: '#22c55e', label: 'Success' },
  { name: '--color-danger',  value: '#ef4444', label: 'Danger' },
  { name: '--color-warning', value: '#f59e0b', label: 'Warning' },
]

/**
 * Introduction page — fully server-rendered.
 */
export default function Home() {
  return (
    <div className="animate-fade-in space-y-14">

      {/* Hero */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-600 text-xs font-medium px-3 py-1 rounded-full border border-brand-100">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
          v1.0.0 · 7 Components
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          Harbour <span className="text-brand-600">UI</span>
        </h1>
        <p className="text-lg text-slate-500 leading-relaxed max-w-xl">
          A design system and component library built for scale.
          Every component is accessible, composable, and built with
          consistent design tokens.
        </p>
        <div className="flex items-center gap-3 pt-2">
          <Link
            href="/components/button"
            className="inline-flex items-center gap-2 bg-brand-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors"
          >
            Browse Components
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <a
            href="https://github.com/IsaRamDev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-slate-200 text-slate-600 text-sm font-medium px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            GitHub
          </a>
        </div>
      </section>

      {/* Design Tokens */}
      <section>
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
          Design Tokens
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {TOKENS.map((token) => (
            <div key={token.name} className="border border-slate-100 rounded-xl p-3 space-y-2">
              <div
                className="w-full h-10 rounded-lg"
                style={{ background: token.value }}
              />
              <p className="text-xs font-medium text-slate-700">{token.label}</p>
              <p className="text-[10px] text-slate-400 font-mono">{token.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Component grid */}
      <section>
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
          Components
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {COMPONENTS.map((c) => (
            <Link
              key={c.slug}
              href={`/components/${c.slug}`}
              className="group border border-slate-100 rounded-xl p-4 hover:border-brand-200 hover:bg-brand-50/30 transition-all duration-150"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-800 group-hover:text-brand-600 transition-colors">
                    {c.label}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{c.desc}</p>
                </div>
                <svg
                  width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2"
                  className="text-slate-300 group-hover:text-brand-400 transition-colors mt-0.5 flex-shrink-0"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="border-t border-slate-100 pt-10">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6">
          Principles
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { title: 'Accessible',  body: 'ARIA roles, keyboard navigation, and focus management built into every component.' },
            { title: 'Composable', body: 'Components accept children, refs, and spread props — easy to extend without forking.' },
            { title: 'Consistent', body: 'Shared design tokens ensure spacing, color, and typography stay coherent at scale.' },
          ].map((p) => (
            <div key={p.title}>
              <p className="text-sm font-semibold text-slate-700 mb-1">{p.title}</p>
              <p className="text-xs text-slate-400 leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
