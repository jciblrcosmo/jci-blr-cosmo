import { defineField, defineType } from 'sanity'

export const pastPresident = defineType({
  name: 'pastPresident',
  title: 'Past Presidents',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'termYear',
      title: 'Presidential Year / Term (e.g., 2025 or 2025–2026)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'teamName',
      title: 'Team Name / Theme (Optional)',
      type: 'string',
    }),
    defineField({
      name: 'photo',
      title: 'Portrait Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'shortPreview',
      title: 'Short Preview (shown on the Past Presidents page)',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.max(220),
    }),
    defineField({
      name: 'message',
      title: 'Full Message (Paragraphs)',
      type: 'array',
      description: 'Each item renders as a separate paragraph on their page.',
      of: [{ type: 'text', rows: 4 }],
    }),
    defineField({
      name: 'order',
      title: 'Display Order (Optional, lower numbers appear first)',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'termYear',
      media: 'photo',
    },
  },
})
