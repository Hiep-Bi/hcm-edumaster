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
 * chemistry (\ce{...}), bold (**...**), inline code (`...`), and line breaks cleanly via KaTeX.
 * Protects rendered KaTeX tokens with placeholders first so **bold around $math$** always works.
 */
export function MathText({ text, className }: MathTextProps) {
  const html = useMemo(() => {
    if (!text) return ''

    const escapeHtml = (s: string) =>
      s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')

    const katexBlocks: string[] = []
    const tokenRegex = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\n])+?\$)/g

    const withPlaceholders = text.replace(tokenRegex, (match) => {
      const idx = katexBlocks.length
      if (match.startsWith('$$') && match.endsWith('$$')) {
        const expr = match.slice(2, -2).trim()
        try {
          katexBlocks.push(
            katex.renderToString(expr, {
              displayMode: true,
              throwOnError: false,
              strict: false,
            }),
          )
        } catch {
          katexBlocks.push(escapeHtml(match))
        }
      } else {
        const expr = match.slice(1, -1).trim()
        try {
          katexBlocks.push(
            katex.renderToString(expr, {
              displayMode: false,
              throwOnError: false,
              strict: false,
            }),
          )
        } catch {
          katexBlocks.push(escapeHtml(match))
        }
      }
      return `@@KATEX_${idx}@@`
    })

    const formatted = escapeHtml(withPlaceholders)
      .replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>')
      .replace(
        /`([^`]+)`/g,
        '<code class="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.9em] dark:bg-slate-800">$1</code>',
      )
      .replace(/\n/g, '<br />')

    return formatted.replace(/@@KATEX_(\d+)@@/g, (_, idx) => katexBlocks[Number(idx)] ?? '')
  }, [text])

  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
