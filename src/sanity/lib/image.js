import { createImageUrlBuilder } from '@sanity/image-url'
import { createDataAttribute } from 'next-sanity'
import { dataset, projectId, studioUrl } from '../env'

const builder = createImageUrlBuilder({ projectId, dataset })

/** Returns a URL for a Sanity image, or the fallback path when no image is set. */
export function imageUrl(source, fallback) {
  if (source?.asset) return builder.image(source).auto('format').url()
  return fallback
}

/** data-sanity attribute so images are click-to-edit in the live preview. */
export function editAttr(doc, path) {
  if (!doc?._id) return undefined
  return createDataAttribute({ id: doc._id, type: doc._type, path, baseUrl: studioUrl }).toString()
}
