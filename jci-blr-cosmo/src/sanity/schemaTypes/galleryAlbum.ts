import { defineField, defineType } from 'sanity'

export const galleryAlbum = defineType({
  name: 'galleryAlbum',
  title: '5. Photo Gallery Albums',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Album Title',
      type: 'string',
      description: 'Example: Installation Ceremony 2026',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 2,
      description: 'A brief summary shown on the gallery folder card.',
      validation: (r) => r.max(180),
    }),
    defineField({
      name: 'eventDate',
      title: 'Event Date',
      type: 'date',
    }),
    defineField({
      name: 'wings',
      title: 'Wings / Portfolios',
      type: 'array',
      description: 'Select one wing, or multiple wings for collaboration events.',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Community Development', value: 'Community Development' },
          { title: 'Individual Development', value: 'Individual Development' },
          { title: 'Business Development', value: 'Business Development' },
          { title: 'International Opportunity', value: 'International Opportunity' },
          { title: 'JCI Youth Wing', value: 'JCI Youth Wing' },
          { title: 'Lady JCI', value: 'Lady JCI' },
        ],
      },
    }),
    defineField({
      name: 'coverPhoto',
      title: 'Cover Photo',
      type: 'image',
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'photos',
      title: 'Photos (Drag & Drop Multiple)',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'eventDate', media: 'coverPhoto' },
  },
})
