'use client'

import React, { useMemo } from 'react'
import katex from 'katex'
import 'katex/contrib/mhchem'

interface MathTextProps {
  text: string
  className?: string
}

/**
 * Renders plain Vietnamese text mixed with inline ($...$), display ($$...$$),
 * chemistry (\ce{...}), bold (**...**), and line breaks cleanly via KaTeX.
 */
export function MathText({ text, className }: MathTextProps) {
  const html = useMemo(() => {
    if (!text) return ''

    const escapeHtml = (s: string) =>
      s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')

    // Tokenize $$...$$ (display) and $...$ (inline)
    const tokenRegex = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\n])+?\$)/g
    const parts = text.split(tokenRegex)

    return parts
      .map((part) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          const expr = part.slice(2, -2).trim()
          try {
            return katex.renderToString(expr, {
              displayMode: true,
              throwOnError: false,
              strict: false,
            })
          } catch {
            return escapeHtml(part)
          }
        }
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          const expr = part.slice(1, -1).trim()
          try {
            return katex.renderToString(expr, {
              displayMode: false,
              throwOnError: false,
              strict: false,
            })
          } catch {
            return escapeHtml(part)
          }
        }
        // Safe light markdown (**bold**, `code`, newline)
        return escapeHtml(part)
          .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
          .replace(/`([^`]+)`/g, '<code class="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.9em] dark:bg-slate-800">$1</code>')
          .replace(/\n/g, '<br />')
      })
      .join('')
  }, [text])

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
