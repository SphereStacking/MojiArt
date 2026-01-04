import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    // Kaomoji arts from shared arts directory
    kaomoji: defineCollection({
      type: 'page',
      source: {
        include: '**/*.md',
        cwd: '../arts/kaomoji'
      },
      schema: z.object({
        name: z.object({
          ja: z.string(),
          en: z.string()
        }),
        keywords: z.array(z.string()),
        category: z.string(),
        credit: z.string().optional()
      })
    }),
    // ASCII Art arts from shared arts directory
    aa: defineCollection({
      type: 'page',
      source: {
        include: '**/*.md',
        cwd: '../arts/aa'
      },
      schema: z.object({
        name: z.object({
          ja: z.string(),
          en: z.string()
        }),
        keywords: z.array(z.string()),
        category: z.string(),
        credit: z.string().optional()
      })
    })
  }
})
