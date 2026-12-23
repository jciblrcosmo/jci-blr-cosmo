import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings & Homepage',
  type: 'document',
  fields: [
    defineField({ name: 'orgSubtitle', title: 'Header Subtitle', type: 'string', initialValue: 'Junior Chamber International' }),
    defineField({ name: 'chapterName', title: 'Chapter Name', type: 'string', initialValue: 'Bangalore Cosmo' }),
    defineField({ name: 'logo', title: 'Main JCI Logo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'themeBadge1', title: 'Top-Right Badge 1', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'themeBadge2', title: 'Top-Right Badge 2 (Year Theme)', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'heroImage', title: 'Hero Team Photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'heroButtonText', title: 'Hero Button Text', type: 'string', initialValue: 'Meet the Team' }),
    defineField({ name: 'vision', title: 'JCI Vision', type: 'text', rows: 2 }),
    defineField({ name: 'mission', title: 'JCI Mission', type: 'text', rows: 2 }),
    defineField({
      name: 'creed',
      title: 'JCI Creed Lines',
      type: 'array',
      of: [{ type: 'string' }],
    }),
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
    defineField({ name: 'presidentName', title: 'President Name', type: 'string' }),
    defineField({ name: 'presidentTitle', title: 'President Title (e.g., President 2027)', type: 'string' }),
    defineField({ name: 'presidentPhoto', title: 'President Photo', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'presidentMessage',
      title: 'President Message (Paragraphs)',
      type: 'array',
      of: [{ type: 'text', rows: 3 }],
    }),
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
    defineField({ name: 'publicationIntro', title: 'Featured Publication Description', type: 'text', rows: 2 }),
    defineField({ name: 'gallerySubtitle', title: 'Photo Gallery Subtitle', type: 'string', initialValue: 'View highlights from latest events' }),
    defineField({ name: 'footerTagline', title: 'Footer Tagline', type: 'text', rows: 2 }),
    defineField({ name: 'contactEmail', title: 'Contact Email', type: 'string' }),
    defineField({ name: 'contactPhone', title: 'Contact Phone', type: 'string' }),
    defineField({
      name: 'contactPhones',
      title: 'Contact Phone Numbers',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              title: 'Label (e.g., President, Secretary)',
              type: 'string',
            },
            {
              name: 'number',
              title: 'Phone Number',
              type: 'string',
            },
          ],
          preview: {
            select: {
              title: 'label',
              subtitle: 'number',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Media Handles',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: [
                  { title: 'Instagram', value: 'instagram' },
                  { title: 'Facebook', value: 'facebook' },
                  { title: 'LinkedIn', value: 'linkedin' },
                  { title: 'YouTube', value: 'youtube' },
                  { title: 'X (Twitter)', value: 'twitter' },
                ],
              },
            },
            {
              name: 'handle',
              title: 'Handle (e.g., @jcibangalorecosmo)',
              type: 'string',
            },
            {
              name: 'url',
              title: 'Profile URL',
              type: 'url',
            },
          ],
          preview: {
            select: {
              title: 'platform',
              subtitle: 'handle',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'highlights',
      title: 'Homepage Highlights Carousel (Press & Flagship Events)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'image',
              title: 'Image / Clipping',
              type: 'image',
              options: { hotspot: true },
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'category',
              title: 'Type',
              type: 'string',
              options: {
                list: [
                  { title: 'Newspaper Clipping', value: 'press' },
                  { title: 'Flagship Event', value: 'event' },
                ],
              },
              initialValue: 'event',
            },
            {
              name: 'title',
              title: 'Caption / Headline',
              type: 'string',
            },
            {
              name: 'subtitle',
              title: 'Publication or Date (Optional)',
              type: 'string',
            },
          ],
          preview: {
            select: { title: 'title', subtitle: 'category', media: 'image' },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Site Settings & Homepage' }),
  },
})
