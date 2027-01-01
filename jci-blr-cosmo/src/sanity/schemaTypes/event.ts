import { defineField, defineType } from 'sanity'

export const event = defineType({
  name: 'event',
  title: '3. Events',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Event Name',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'date',
      title: 'Start Date & Time',
      type: 'datetime',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'End Date & Time',
      type: 'datetime',
      description: 'Optional. Fill in for multi-day events or when a specific end time is known.',
    }),
    defineField({
      name: 'isAllDay',
      title: 'All-Day / Time Not Specified?',
      type: 'boolean',
      initialValue: false,
      description: 'Optional. Tick this if the event has no specific start time.',
    }),
    defineField({
      name: 'location',
      title: 'Venue / Location',
      type: 'string',
      description: 'Optional. Shown on the event card and details page if filled in.',
    }),
    defineField({
      name: 'googleMapsUrl',
      title: 'Google Maps Link',
      type: 'url',
      description: 'Optional. Paste a Google Maps share link (e.g., https://maps.app.goo.gl/...).',
    }),
    defineField({
      name: 'wings',
      title: 'Wings / Portfolios',
      type: 'array',
      description: 'Type a wing name and press Enter. Add multiple for collaboration events.',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    }),
    defineField({
      name: 'poster',
      title: 'Event Poster / Banner',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'registrationUrl',
      title: 'Google Form Registration Link',
      type: 'url',
      description: 'Paste the full https://docs.google.com/forms/... link here.',
    }),
    defineField({
      name: 'isFeatured',
      title: 'Highlight on Home Page?',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'location', media: 'poster' },
  },
})
