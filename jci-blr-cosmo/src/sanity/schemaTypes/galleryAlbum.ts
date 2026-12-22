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
      name: 'eventDate',
      title: 'Event Date',
      type: 'date',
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