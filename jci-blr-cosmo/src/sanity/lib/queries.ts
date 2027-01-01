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
    description,
    eventDate,
    wings,
    coverPhoto,
    "photoCount": count(photos)
  }
`

export const galleryAlbumByIdQuery = `
  *[_type == "galleryAlbum" && _id == $id][0] {
    _id,
    title,
    description,
    eventDate,
    wings,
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

export const allPastPresidentsQuery = `
  *[_type == "pastPresident"] | order(coalesce(order, 9999) asc, termYear desc, name asc) {
    _id,
    name,
    "slug": slug.current,
    termYear,
    teamName,
    photo,
    shortPreview
  }
`

export const pastPresidentBySlugQuery = `
  *[_type == "pastPresident" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    termYear,
    teamName,
    photo,
    shortPreview,
    message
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
    wings,
    poster,
    description,
    registrationUrl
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
    wings,
    poster,
    description,
    registrationUrl
  }
`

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
    wings,
    poster,
    description,
    registrationUrl
  }
`
