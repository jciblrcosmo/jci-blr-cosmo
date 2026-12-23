import { defineField, defineType } from 'sanity'

export const teamMember = defineType({
  name: 'teamMember',
  title: '2. Team Members',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'role',
      title: 'Designation / Role',
      type: 'string',
      description: 'Example: President, Secretary, VP Growth',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      title: 'Team Block / Category',
      type: 'string',
      options: {
        list: [
          { title: 'PST', value: 'pst' },
          { title: 'Executives', value: 'executives' },
          { title: 'Directors', value: 'directors' },
        ],
        layout: 'radio',
      },
      initialValue: 'directors',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'term',
      title: 'Which Term Year?',
      type: 'reference',
      to: [{ type: 'term' }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'photo',
      title: 'Portrait Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'linkedin',
      title: 'LinkedIn Profile URL (Optional)',
      type: 'url',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first (e.g., 1 for President, 2 for Secretary).',
      initialValue: 10,
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'role', media: 'photo' },
  },
})
