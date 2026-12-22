import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings & Homepage',
  type: 'document',
  fields: [
    // --- Branding & Header ---
    defineField({ name: 'orgSubtitle', title: 'Header Subtitle', type: 'string', initialValue: 'Junior Chamber International' }),
    defineField({ name: 'chapterName', title: 'Chapter Name', type: 'string', initialValue: 'Bangalore Cosmo' }),
    defineField({ name: 'logo', title: 'Main JCI Logo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'themeBadge1', title: 'Top-Right Badge 1', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'themeBadge2', title: 'Top-Right Badge 2 (Year Theme)', type: 'image', options: { hotspot: true } }),

    // --- Hero Section ---
    defineField({ name: 'heroImage', title: 'Hero Team Photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'heroButtonText', title: 'Hero Button Text', type: 'string', initialValue: 'Meet the Team' }),

    // --- Vision, Mission & Creed ---
    defineField({ name: 'vision', title: 'JCI Vision', type: 'text', rows: 2 }),
    defineField({ name: 'mission', title: 'JCI Mission', type: 'text', rows: 2 }),
    defineField({
      name: 'creed',
      title: 'JCI Creed Lines',
      type: 'array',
      of: [{ type: 'string' }],
    }),

    // --- Impact Stats Strip ---
    defineField({
      name: 'stats',
      title: 'Impact Stats (3 items)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'value', title: 'Number (e.g., 25+)', type: 'string' },
            { name: 'label', title: 'Label (e.g., Events Last Year)', type: 'string' },
          ],
        },
      ],
    }),

    // --- President's Message ---
    defineField({ name: 'presidentName', title: 'President Name', type: 'string' }),
    defineField({ name: 'presidentTitle', title: 'President Title (e.g., President 2027)', type: 'string' }),
    defineField({ name: 'presidentPhoto', title: 'President Photo', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'presidentMessage',
      title: 'President Message (Paragraphs)',
      type: 'array',
      of: [{ type: 'text', rows: 3 }],
    }),

    // --- Opportunities Grid ---
    defineField({
      name: 'opportunitiesHeading',
      title: 'Opportunities Section Heading',
      type: 'string',
      initialValue: 'Opportunities Awaiting You at JCI Bangalore Cosmo',
    }),
    defineField({
      name: 'opportunities',
      title: 'Opportunity Cards',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Card Title', type: 'string' },
            { name: 'description', title: 'Description', type: 'text', rows: 3 },
          ],
        },
      ],
    }),

    // --- Homepage Section Intros ---
    defineField({
      name: 'publicationIntro',
      title: 'Featured Publication Description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'gallerySubtitle',
      title: 'Photo Gallery Subtitle',
      type: 'string',
      initialValue: 'View highlights from latest events',
    }),

    // --- Footer & Contact ---
    defineField({ name: 'footerTagline', title: 'Footer Tagline', type: 'text', rows: 2 }),
    defineField({ name: 'contactEmail', title: 'Contact Email', type: 'string' }),
    defineField({ name: 'contactPhone', title: 'Contact Phone', type: 'string' }),
  ],
  preview: {
    prepare: () => ({ title: 'Site Settings & Homepage' }),
  },
})
