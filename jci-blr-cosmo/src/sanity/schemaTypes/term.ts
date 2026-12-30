import { defineField, defineType } from 'sanity'

export const term = defineType({
  name: 'term',
  title: '1. Annual Term & Branding',
  type: 'document',
  fields: [
    defineField({
      name: 'yearLabel',
      title: 'Term Year',
      type: 'string',
      description: 'Example: 2026-27',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'teamName',
      title: 'Team Name',
      type: 'string',
      description: 'Example: Team Rising Stars',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Theme / Tagline',
      type: 'string',
    }),
    defineField({
      name: 'teamLogo',
      title: 'Team Logo (PNG or SVG)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'jciIndiaLogo',
      title: 'JCI India Logo (Corner)',
      type: 'image',
      description:
        'Upload the JCI India logo for this term (replaces the default JCI badge in the navbar).',
      options: { hotspot: true },
    }),
    defineField({
      name: 'jciZoneLogo',
      title: 'JCI Zone Logo',
      type: 'image',
      description: 'Upload the JCI Zone logo for this term.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'isCurrent',
      title: 'Set as Active Term on Website?',
      type: 'boolean',
      description:
        'Turn this ON for the current year so the navbar and hero display it.',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: 'teamName', subtitle: 'yearLabel', media: 'teamLogo' },
  },
})
