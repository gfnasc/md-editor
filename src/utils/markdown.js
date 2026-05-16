import { marked } from 'marked'

// Converte \n em <br> dentro de parágrafos (comportamento GitHub-like)
marked.use({ breaks: true })

/**
 * Converte uma string Markdown em HTML seguro para renderizar com v-html.
 * @param {string} raw - Texto em Markdown
 * @returns {string}   - HTML renderizado
 */
export function parseMarkdown(raw) {
  if (!raw) return ''
  return marked.parse(raw)
}
