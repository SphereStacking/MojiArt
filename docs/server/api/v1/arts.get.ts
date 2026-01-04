import { queryCollection } from '@nuxt/content/server'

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

  // type フィールドを追加して返す
  const kaomojiWithType = kaomoji.map(item => ({ ...item, type: 'kaomoji' as const }))
  const aaWithType = aa.map(item => ({ ...item, type: 'aa' as const }))

  return [...kaomojiWithType, ...aaWithType]
})
