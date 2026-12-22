import { defineField, defineType } from 'sanity'

export const memberDirectory = defineType({
  name: 'memberDirectory',
  title: 'Member Directory',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'JCI Bangalore Cosmo Members Directory',
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle / Description',
      type: 'string',
      initialValue: 'Connect with fellow members of JCI Bangalore Cosmo.',
    }),
    defineField({
      name: 'directoryFile',
      title: 'Upload Excel Sheet (.xlsx / .csv)',
      type: 'file',
      description:
        'Uploading a new file replaces the entire directory automatically. Use headers in Row 1 (e.g., Name, Designation, Business, Phone, Email).',
      options: {
        accept: '.xlsx,.xls,.csv',
      },
    }),
    defineField({
      name: 'lastUpdated',
      title: 'Last Updated Date',
      type: 'date',
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Member Directory (Excel Upload)' }),
  },
})