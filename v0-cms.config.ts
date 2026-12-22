import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Project Timeline',
      body: false,
      titleField: 'detail',
      sortBy: 'order',
      sortOrder: 'asc',
      schema: z.object({
        order: z.number().int().nonnegative(),
        date: z.string().min(1),
        detail: z.string().min(1),
        image: fields.image().optional(),
        imageAlt: z.string().optional(),
      }),
    }),
  },
})
