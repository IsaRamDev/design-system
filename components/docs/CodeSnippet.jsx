'use client'
import { useState } from 'react'

/**
 * Displays a code block with a copy button.
 * Does lightweight manual syntax highlighting via regex — no external deps.
 */
export default function CodeSnippet({ code, language = 'jsx' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const highlighted = highlight(code)

  return (
    <div className="relative rounded-xl bg-slate-950 border border-slate-800 overflow-hidden text-sm group">
      {/* Language tag */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800">
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{language}</span>
        <button
          onClick={handleCopy}
          className="text-[10px] font-medium text-slate-500 hover:text-slate-300 transition-colors px-2 py-1 rounded-md hover:bg-slate-800"
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>

      {/* Code */}
      <pre className="overflow-x-auto px-4 py-4 font-mono text-xs leading-relaxed text-slate-300">
        <code dangerouslySetInnerHTML={{ __html: highlighted }} />
      </pre>
    </div>
  )
}

/**
 * Lightweight JSX/JS syntax highlighter.
 * Safe — only applies spans; no user-controlled HTML injected.
 */
function highlight(code) {
  const escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  return escaped
    // Strings
    .replace(/(&quot;|&#39;)(.*?)\1/g, '<span class="text-emerald-400">$1$2$1</span>')
    // JSX props/attributes (word=)
    .replace(/\b([a-zA-Z]+)(=)/g, '<span class="text-sky-300">$1</span>$2')
    // Keywords
    .replace(
      /\b(import|export|from|default|const|let|var|function|return|if|else|true|false|null|undefined|new|class|extends|typeof|async|await)\b/g,
      '<span class="text-purple-400">$1</span>'
    )
    // JSX tags &lt;ComponentName
    .replace(/(&lt;\/?)([\w.]+)/g, '$1<span class="text-rose-400">$2</span>')
    // Comments
    .replace(/(\/\/.*)/g, '<span class="text-slate-500 italic">$1</span>')
}
