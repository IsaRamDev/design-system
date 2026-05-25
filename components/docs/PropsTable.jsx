/**
 * Renders a component's prop API as a table.
 * Server component — no interactivity needed.
 *
 * @param {{ props: Array<{ name, type, default, required, description }> }} props
 */
export default function PropsTable({ rows }) {
  if (!rows?.length) return null

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-100">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-100">
            {['Prop', 'Type', 'Default', 'Description'].map((h) => (
              <th key={h} className="text-left px-4 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((row) => (
            <tr key={row.name} className="hover:bg-slate-50/50">
              <td className="px-4 py-3 font-mono text-xs">
                <span className="text-rose-500">{row.name}</span>
                {row.required && (
                  <span className="ml-1 text-red-400 text-[10px]" title="Required">*</span>
                )}
              </td>
              <td className="px-4 py-3 font-mono text-xs text-purple-600 whitespace-nowrap">{row.type}</td>
              <td className="px-4 py-3 font-mono text-xs text-slate-400">{row.default ?? '—'}</td>
              <td className="px-4 py-3 text-xs text-slate-500">{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
