import { queryCollection } from '@nuxt/content/server'

// Extract raw text from markdown body (minimark format)
// Minimark format: { type: 'minimark', value: [[tag, attrs, ...children], ...] }
function extractTextFromBody(body: any): string {
  if (!body?.value) return ''

  const extractText = (nodes: any[]): string => {
    return nodes.map((node: any) => {
      // String content
      if (typeof node === 'string') {
        return node
      }
      // Minimark tuple: [tag, attrs, ...children]
      if (Array.isArray(node)) {
        const [tag, attrs, ...children] = node
        // Skip br tags - newlines are already in text
        if (tag === 'br') return ''
        // For pre/code blocks, use the code attribute which preserves whitespace
        if (tag === 'pre' && attrs?.code) {
          return attrs.code
        }
        return extractText(children)
      }
      return ''
    }).join('')
  }

  return extractText(body.value).trim()
}

export default defineEventHandler(async (event) => {
  // CORS設定
  setResponseHeaders(event, {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET',
  })

  const [kaomoji, aa] = await Promise.all([
    queryCollection(event, 'kaomoji').all(),
    queryCollection(event, 'aa').all()
  ])

  // type フィールドを追加し、bodyからtextを抽出
  const kaomojiWithType = kaomoji.map(item => ({
    ...item,
    text: extractTextFromBody(item.body),
    type: 'kaomoji' as const
  }))
  const aaWithType = aa.map(item => ({
    ...item,
    text: extractTextFromBody(item.body),
    type: 'aa' as const
  }))

  return [...kaomojiWithType, ...aaWithType]
})
