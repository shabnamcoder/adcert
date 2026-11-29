import { defineArrayMember, defineField, defineType } from 'sanity'
import { LinkIcon } from '@sanity/icons/Link'
import { ImageIcon } from '@sanity/icons/Image'

/** A button or text link: label + where it goes. */
export const link = defineType({
  name: 'link',
  type: 'object',
  icon: LinkIcon,
  fields: [
    defineField({ name: 'label', type: 'string' }),
    defineField({
      name: 'href',
      title: 'Link to',
      type: 'string',
      description: 'A page on this site (e.g. /contact) or a full web address (https://…)',
    }),
  ],
  preview: { select: { title: 'label', subtitle: 'href' } },
})

/** An image with alternative text. */
export const figure = defineType({
  name: 'figure',
  title: 'Image',
  type: 'image',
  icon: ImageIcon,
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      description: 'Describes the image for screen readers and search engines',
    }),
  ],
})

/** Title + description pair used in lists. */
export const feature = defineType({
  name: 'feature',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string' }),
    defineField({ name: 'description', type: 'text', rows: 2 }),
  ],
  preview: { select: { title: 'title', subtitle: 'description' } },
})

/** Card linking to one of the shop platforms. */
export const shopCard = defineType({
  name: 'shopCard',
  type: 'object',
  fields: [
    defineField({ name: 'image', type: 'figure', description: 'Shown on the Shop page' }),
    defineField({ name: 'imageLabel', type: 'string', description: 'Bold label over the image (Shop page)' }),
    defineField({ name: 'imageSublabel', type: 'string', description: 'Small text under the label (Shop page)' }),
    defineField({ name: 'title', type: 'string' }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({ name: 'buttonLabel', type: 'string' }),
    defineField({ name: 'url', title: 'Shop URL', type: 'url' }),
  ],
  preview: { select: { title: 'title', subtitle: 'url' } },
})

export const stringList = (name, title, extra = {}) =>
  defineField({ name, title, type: 'array', of: [defineArrayMember({ type: 'string' })], ...extra })

export const paragraphs = (name, title, extra = {}) =>
  defineField({ name, title, type: 'array', of: [defineArrayMember({ type: 'text', rows: 4 })], ...extra })
