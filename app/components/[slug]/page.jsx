import { notFound } from 'next/navigation'
import { getComponentData, getAllSlugs } from '@/lib/registry'
import PropsTable  from '@/components/docs/PropsTable'
import CodeSnippet from '@/components/docs/CodeSnippet'
import DemoRenderer from '@/components/docs/DemoRenderer'

/**
 * Pre-generates all component pages at build time.
 * Next.js calls this to know which slugs are valid.
 */
export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

/**
 * Dynamic metadata per component page.
 */
export async function generateMetadata({ params }) {
  const data = getComponentData(params.slug)
  if (!data) return {}
  return {
    title: `${data.title} — Harbour UI`,
    description: data.description,
  }
}

/**
 * Component documentation page — server component.
 *
 * Server responsibilities:
 *   - Fetch component metadata from the registry (no DB, no API, just a module)
 *   - Render static content: title, description, props table, code snippet
 *
 * Client responsibilities (delegated to DemoRenderer):
 *   - Interactive demos with state
 */
export default function ComponentPage({ params }) {
  const data = getComponentData(params.slug)
  if (!data) notFound()

  return (
    <article className="space-y-10 animate-fade-in">

      {/* Header */}
      <header className="space-y-2 pb-6 border-b border-slate-100">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {data.title}
        </h1>
        <p className="text-base text-slate-500 leading-relaxed max-w-xl">
          {data.description}
        </p>
      </header>

      {/* Live Demo — client component */}
      <section>
        <SectionTitle>Preview</SectionTitle>
        <DemoRenderer slug={params.slug} />
      </section>

      {/* Usage / Code */}
      {data.usage && (
        <section>
          <SectionTitle>Usage</SectionTitle>
          <CodeSnippet code={data.usage} language="jsx" />
        </section>
      )}

      {/* Props API */}
      {data.props?.length > 0 && (
        <section>
          <SectionTitle>Props</SectionTitle>
          <PropsTable rows={data.props} />
        </section>
      )}

      {/* Footer nav */}
      <footer className="pt-6 border-t border-slate-100">
        <p className="text-xs text-slate-400">
          All components accept a <code className="text-purple-600 font-mono text-[11px] bg-slate-100 px-1.5 py-0.5 rounded">className</code> prop
          and spread any additional HTML attributes to the underlying element.
        </p>
      </footer>

    </article>
  )
}

function SectionTitle({ children }) {
  return (
    <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
      {children}
    </h2>
  )
}
