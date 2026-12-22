import { defineField, defineType } from 'sanity'

export const magazine = defineType({
  name: 'magazine',
  title: '4. Magazine Issues',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Magazine / Issue Title',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'issueNumber',
      title: 'Edition / Issue #',
      type: 'string',
      description: 'Example: Volume 4, Issue 2',
    }),
    defineField({
      name: 'releaseDate',
      title: 'Release Date',
      type: 'date',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'pdfFile',
      title: 'Upload PDF File',
      type: 'file',
      options: { accept: '.pdf' },
    }),
    defineField({
      name: 'externalLink',
      title: 'Or Paste External Link (Google Drive / FlipHTML5)',
      type: 'url',
    }),
    defineField({
      name: 'editorsNote',
      title: "Editor's Note (Optional)",
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'issueNumber', media: 'coverImage' },
  },
})