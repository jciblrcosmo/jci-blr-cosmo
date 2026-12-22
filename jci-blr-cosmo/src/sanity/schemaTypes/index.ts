import { type SchemaTypeDefinition } from 'sanity'
import { term } from './term'
import { teamMember } from './teamMember'
import { event } from './event'
import { magazine } from './magazine'
import { galleryAlbum } from './galleryAlbum'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [term, teamMember, event, magazine, galleryAlbum],
}