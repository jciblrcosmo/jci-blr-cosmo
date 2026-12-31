import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings & Homepage',
  type: 'document',
  groups: [
    { name: 'branding', title: 'Branding & Hero' },
    { name: 'jci', title: 'Stats & JCI Creed' },
    { name: 'president', title: 'President Note' },
    { name: 'portfolios', title: 'Portfolios & Sections' },
    { name: 'contact', title: 'Contact & Social' },
    { name: 'highlights', title: 'Highlights Carousel' },
  ],
  fields: [
    // --- Branding & Hero ---
    defineField({
      name: 'orgSubtitle',
      title: 'Header Subtitle',
      type: 'string',
      group: 'branding',
      initialValue: 'Junior Chamber International',
    }),
    defineField({
      name: 'chapterName',
      title: 'Chapter Name',
      type: 'string',
      group: 'branding',
      initialValue: 'Bangalore Cosmo',
    }),
    defineField({
      name: 'logo',
      title: 'Main JCI Logo',
      type: 'image',
      group: 'branding',
      options: { hotspot: true },
    }),
    defineField({
      name: 'themeBadge1',
      title: 'Top-Right Badge 1',
      type: 'image',
      group: 'branding',
      options: { hotspot: true },
    }),
    defineField({
      name: 'themeBadge2',
      title: 'Top-Right Badge 2 (Year Theme)',
      type: 'image',
      group: 'branding',
      options: { hotspot: true },
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Team Photo',
      type: 'image',
      group: 'branding',
      options: { hotspot: true },
    }),
    defineField({
      name: 'heroHeadline',
      title: 'Hero Headline',
      type: 'string',
      group: 'branding',
      initialValue: 'Inspiring Leaders. Empowering Communities.',
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Hero Subtitle',
      type: 'text',
      rows: 2,
      group: 'branding',
      initialValue:
        'Building leaders, fostering connections and creating lasting positive change.',
    }),
    defineField({
      name: 'heroPrimaryCtaText',
      title: 'Hero Primary Button Text',
      type: 'string',
      group: 'branding',
      initialValue: 'Explore Our Events',
    }),
    defineField({
      name: 'heroButtonText',
      title: 'Hero Secondary Button Text',
      type: 'string',
      group: 'branding',
      initialValue: 'Meet Our Team',
    }),
    defineField({
      name: 'heroTertiaryCtaText',
      title: 'Hero Tertiary Link Text',
      type: 'string',
      group: 'branding',
      initialValue: 'Become a Cosmate',
    }),
    defineField({
      name: 'welcomePrefix',
      title: 'Welcome Line Prefix',
      type: 'string',
      group: 'branding',
      initialValue: 'Welcome to',
    }),

    // --- Stats & JCI Statements ---
    defineField({
      name: 'stats',
      title: 'Impact Stats (e.g. 3 items)',
      type: 'array',
      group: 'jci',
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
    defineField({
      name: 'vision',
      title: 'JCI Vision',
      type: 'text',
      rows: 2,
      group: 'jci',
    }),
    defineField({
      name: 'mission',
      title: 'JCI Mission',
      type: 'text',
      rows: 2,
      group: 'jci',
    }),
    defineField({
      name: 'creed',
      title: 'JCI Creed Lines',
      type: 'array',
      group: 'jci',
      of: [{ type: 'string' }],
    }),

    // --- President's Message ---
    defineField({
      name: 'presidentEyebrow',
      title: "President's Section Eyebrow",
      type: 'string',
      group: 'president',
      initialValue: 'Leadership Note',
    }),
    defineField({
      name: 'presidentHeading',
      title: "President's Section Heading",
      type: 'string',
      group: 'president',
      initialValue: "President's Message",
    }),
    defineField({
      name: 'presidentName',
      title: 'President Name',
      type: 'string',
      group: 'president',
    }),
    defineField({
      name: 'presidentTitle',
      title: 'President Title (e.g., President 2027)',
      type: 'string',
      group: 'president',
    }),
    defineField({
      name: 'presidentPhoto',
      title: 'President Photo',
      type: 'image',
      group: 'president',
      options: { hotspot: true },
    }),
    defineField({
      name: 'presidentMessage',
      title: 'President Message (Paragraphs)',
      type: 'array',
      group: 'president',
      of: [{ type: 'text', rows: 3 }],
    }),

    // --- Portfolios & Homepage Sections ---
    defineField({
      name: 'upcomingEyebrow',
      title: 'Upcoming Events Eyebrow',
      type: 'string',
      group: 'portfolios',
      initialValue: "What's Next",
    }),
    defineField({
      name: 'upcomingHeading',
      title: 'Upcoming Events Heading',
      type: 'string',
      group: 'portfolios',
      initialValue: 'Upcoming Events',
    }),
    defineField({
      name: 'upcomingEmptyText',
      title: 'Upcoming Events Empty Message',
      type: 'string',
      group: 'portfolios',
      initialValue:
        'No upcoming events scheduled right now. Check back soon or explore our past initiatives.',
    }),
    defineField({
      name: 'opportunitiesEyebrow',
      title: 'Opportunities Section Eyebrow',
      type: 'string',
      group: 'portfolios',
      initialValue: 'Areas of Opportunity',
    }),
    defineField({
      name: 'opportunitiesHeading',
      title: 'Opportunities Section Heading',
      type: 'string',
      group: 'portfolios',
      initialValue: 'Opportunities Awaiting You at JCI Bangalore Cosmo',
    }),
    defineField({
      name: 'corePortfoliosHeading',
      title: 'Main / Core Portfolios Group Heading',
      type: 'string',
      group: 'portfolios',
      description: 'Shown above items marked as "Main / Core Portfolio".',
      initialValue: 'Core Portfolios',
    }),
    defineField({
      name: 'additionalWingsHeading',
      title: 'Additional Wings Group Heading',
      type: 'string',
      group: 'portfolios',
      description: 'Shown above items marked as "Wings / Additional Opportunity".',
      initialValue: 'Wings & Additional Opportunities',
    }),
    defineField({
      name: 'opportunities',
      title: 'Portfolios & Opportunity Cards',
      type: 'array',
      group: 'portfolios',
      description:
        'Add, remove, reorder, and choose which items belong in your Main / Core group.',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Card Title', type: 'string' },
            { name: 'description', title: 'Description', type: 'text', rows: 3 },
            {
              name: 'tier',
              title: 'Display Group',
              type: 'string',
              options: {
                list: [
                  { title: 'Main / Core Portfolio', value: 'core' },
                  { title: 'Wings / Additional Opportunity', value: 'additional' },
                ],
                layout: 'radio',
              },
              initialValue: 'core',
            },
          ],
          preview: {
            select: { title: 'title', tier: 'tier' },
            prepare: ({ title, tier }) => ({
              title: title || 'Untitled Portfolio',
              subtitle:
                tier === 'additional'
                  ? 'Wings / Additional'
                  : 'Main / Core Portfolio',
            }),
          },
        },
      ],
    }),
    defineField({
      name: 'spotlightEyebrow',
      title: 'Spotlight Section Eyebrow',
      type: 'string',
      group: 'portfolios',
      initialValue: 'Recognition & Press',
    }),
    defineField({
      name: 'spotlightHeading',
      title: 'Spotlight Section Heading',
      type: 'string',
      group: 'portfolios',
      initialValue: 'In The Spotlight',
    }),
    defineField({
      name: 'spotlightSubtitle',
      title: 'Spotlight Section Subtitle',
      type: 'string',
      group: 'portfolios',
      initialValue: 'Press clippings and moments from our flagship events',
    }),
    defineField({
      name: 'publicationEyebrow',
      title: 'Featured Publication Eyebrow',
      type: 'string',
      group: 'portfolios',
      initialValue: 'Chapter Publication',
    }),
    defineField({
      name: 'publicationHeading',
      title: 'Featured Publication Heading',
      type: 'string',
      group: 'portfolios',
      initialValue: 'Featured Publication',
    }),
    defineField({
      name: 'publicationIntro',
      title: 'Featured Publication Fallback Description',
      type: 'text',
      rows: 2,
      group: 'portfolios',
    }),
    defineField({
      name: 'galleryEyebrow',
      title: 'Photo Gallery Eyebrow',
      type: 'string',
      group: 'portfolios',
      initialValue: 'Moments & Memories',
    }),
    defineField({
      name: 'galleryHeading',
      title: 'Photo Gallery Heading',
      type: 'string',
      group: 'portfolios',
      initialValue: 'Photo Gallery',
    }),
    defineField({
      name: 'gallerySubtitle',
      title: 'Photo Gallery Subtitle',
      type: 'string',
      group: 'portfolios',
      initialValue: 'View highlights from latest events',
    }),
    defineField({
      name: 'membershipEyebrow',
      title: 'Membership CTA Eyebrow',
      type: 'string',
      group: 'portfolios',
      initialValue: 'Join Our Chapter',
    }),
    defineField({
      name: 'membershipHeading',
      title: 'Membership CTA Heading',
      type: 'string',
      group: 'portfolios',
      initialValue: 'Ready to Become a Cosmate?',
    }),
    defineField({
      name: 'membershipDescription',
      title: 'Membership CTA Description',
      type: 'text',
      rows: 2,
      group: 'portfolios',
      initialValue:
        'Connect with driven young professionals, build leadership skills, and contribute to meaningful community initiatives in Bengaluru.',
    }),
    defineField({
      name: 'membershipButtonText',
      title: 'Membership CTA Button Text',
      type: 'string',
      group: 'portfolios',
      initialValue: 'Enquire About Membership',
    }),
    defineField({
      name: 'socialHeading',
      title: 'Follow Us Banner Heading',
      type: 'string',
      group: 'portfolios',
      initialValue: 'Follow Our Journey',
    }),
    defineField({
      name: 'socialSubtitle',
      title: 'Follow Us Banner Subtitle',
      type: 'string',
      group: 'portfolios',
      initialValue:
        'Stay updated with event recaps, leadership stories, and community projects.',
    }),

    // --- Contact & Social ---
    defineField({
      name: 'footerTagline',
      title: 'Footer Tagline',
      type: 'text',
      rows: 2,
      group: 'contact',
    }),
    defineField({
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'contactPhone',
      title: 'Contact Phone (Legacy Single)',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'contactPhones',
      title: 'Contact Phone Numbers',
      type: 'array',
      group: 'contact',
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
            select: { title: 'label', subtitle: 'number' },
          },
        },
      ],
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Media Handles',
      type: 'array',
      group: 'contact',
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
            select: { title: 'platform', subtitle: 'handle' },
          },
        },
      ],
    }),

    // --- Highlights Carousel ---
    defineField({
      name: 'highlights',
      title: 'Homepage Highlights Carousel (Press & Flagship Events)',
      type: 'array',
      group: 'highlights',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'image',
              title: 'Image / Clipping',
              type: 'image',
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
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

export const activeTermQuery = `
  *[_type == "term" && isCurrent == true][0] {
    _id,
    yearLabel,
    teamName,
    tagline,
    jciIndiaLogo,
    jciZoneLogo,
    teamLogo
  }
`

export const featuredEventsQuery = `
  *[_type == "event"] | order(date asc) {
    _id,
    title,
    date,
    endDate,
    isAllDay,
    isFeatured,
    location,
    googleMapsUrl,
    poster,
    description,
    registrationUrl
  }
`

export const latestMagazineQuery = `
  *[_type == "magazine"] | order(releaseDate desc)[0] {
    _id,
    title,
    issueNumber,
    releaseDate,
    coverImage,
    "pdfUrl": pdfFile.asset->url,
    externalLink,
    editorsNote
  }
`

export const latestGalleryQuery = `
  *[_type == "galleryAlbum"] | order(eventDate desc)[0...4] {
    _id,
    title,
    eventDate,
    coverPhoto,
    "photoCount": count(photos)
  }
`

export const allTermsQuery = `
  *[_type == "term"] | order(isCurrent desc, yearLabel desc) {
    _id,
    yearLabel,
    teamName,
    tagline,
    teamLogo,
    jciIndiaLogo,
    jciZoneLogo,
    isCurrent
  }
`

export const teamMembersByTermQuery = `
  *[_type == "teamMember" && term._ref == $termId] | order(order asc, name asc) {
    _id,
    name,
    role,
    category,
    photo,
    linkedin
  }
`

export const allEventsQuery = `
  *[_type == "event"] | order(date desc) {
    _id,
    title,
    date,
    endDate,
    isAllDay,
    isFeatured,
    location,
    googleMapsUrl,
    poster,
    description,
    registrationUrl
  }
`

export const allMagazinesQuery = `
  *[_type == "magazine"] | order(releaseDate desc) {
    _id,
    title,
    issueNumber,
    releaseDate,
    coverImage,
    "pdfUrl": pdfFile.asset->url,
    externalLink,
    editorsNote
  }
`

export const allGalleryAlbumsQuery = `
  *[_type == "galleryAlbum"] | order(eventDate desc) {
    _id,
    title,
    eventDate,
    coverPhoto,
    photos
  }
`

export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  orgSubtitle,
  chapterName,
  "logoUrl": logo.asset->url,
  "themeBadge1Url": themeBadge1.asset->url,
  "themeBadge2Url": themeBadge2.asset->url,
  heroImage,
  heroHeadline,
  heroSubtitle,
  heroPrimaryCtaText,
  heroButtonText,
  heroTertiaryCtaText,
  welcomePrefix,
  vision,
  mission,
  creed,
  stats,
  presidentEyebrow,
  presidentHeading,
  presidentName,
  presidentTitle,
  presidentPhoto,
  presidentMessage,
  upcomingEyebrow,
  upcomingHeading,
  upcomingEmptyText,
  opportunitiesEyebrow,
  opportunitiesHeading,
  corePortfoliosHeading,
  additionalWingsHeading,
  opportunities[]{
    title,
    description,
    tier
  },
  spotlightEyebrow,
  spotlightHeading,
  spotlightSubtitle,
  publicationEyebrow,
  publicationHeading,
  publicationIntro,
  galleryEyebrow,
  galleryHeading,
  gallerySubtitle,
  membershipEyebrow,
  membershipHeading,
  membershipDescription,
  membershipButtonText,
  socialHeading,
  socialSubtitle,
  footerTagline,
  contactEmail,
  contactPhone,
  contactPhones,
  socialLinks,
  highlights[]{
    image,
    category,
    title,
    subtitle
  }
}`

export const eventByIdQuery = `
  *[_type == "event" && _id == $id][0] {
    _id,
    title,
    date,
    endDate,
    isAllDay,
    isFeatured,
    location,
    googleMapsUrl,
    poster,
    description,
    registrationUrl
  }
`

export const memberDirectoryQuery = `*[_type == "memberDirectory"][0]{
  title,
  subtitle,
  lastUpdated,
  "fileUrl": directoryFile.asset->url
}`
