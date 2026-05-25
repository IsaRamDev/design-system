import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6 animate-fade-in">
      <p className="text-7xl font-bold text-slate-100">404</p>
      <div>
        <h2 className="text-xl font-semibold text-slate-700">Page not found</h2>
        <p className="text-sm text-slate-400 mt-1">That component doesn't exist in the registry.</p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-brand-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors"
      >
        Back to docs
      </Link>
    </div>
  )
}
