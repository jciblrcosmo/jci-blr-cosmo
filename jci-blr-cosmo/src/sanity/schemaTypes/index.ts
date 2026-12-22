import { type SchemaTypeDefinition } from 'sanity'
import { term } from './term'
import { teamMember } from './teamMember'
import { event } from './event'
import { magazine } from './magazine'
import { galleryAlbum } from './galleryAlbum'
import { siteSettings } from './siteSettings'
import { memberDirectory } from './memberDirectory'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // ...your existing schemas
    memberDirectory,
  ],
}

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [siteSettings, term, teamMember, event, magazine, galleryAlbum],
}
