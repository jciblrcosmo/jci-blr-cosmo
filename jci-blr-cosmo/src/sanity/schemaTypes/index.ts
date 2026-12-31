import { type SchemaTypeDefinition } from 'sanity'
import { term } from './term'
import { teamMember } from './teamMember'
import { event } from './event'
import { magazine } from './magazine'
import { galleryAlbum } from './galleryAlbum'
import { siteSettings } from './siteSettings'
import { memberDirectory } from './memberDirectory'
import { pastPresident } from './pastPresident'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    siteSettings,
    term,
    teamMember,
    event,
    magazine,
    galleryAlbum,
    memberDirectory,
    pastPresident,
  ],
}
