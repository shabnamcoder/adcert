import { defineArrayMember, defineField, defineType } from 'sanity'
import { TagIcon } from '@sanity/icons/Tag'
import { RocketIcon } from '@sanity/icons/Rocket'
import { paragraphs } from './objects'

export const service = defineType({
  name: 'service',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'icon', type: 'string', description: 'An emoji, e.g. ⚙️ 🌿 ⚡' }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({ name: 'order', type: 'number', description: 'Lower numbers appear first' }),
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'icon' } },
})

export const project = defineType({
  name: 'project',
  type: 'document',
  icon: RocketIcon,
  groups: [
    { name: 'card', title: 'Card', default: true },
    { name: 'page', title: 'Project page' },
  ],
  fields: [
    defineField({ name: 'title', type: 'string', group: 'card', validation: (rule) => rule.required() }),
    defineField({
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      group: 'card',
      options: { source: 'title' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      type: 'string',
      group: 'card',
      initialValue: 'current',
      options: { list: [{ title: 'Current', value: 'current' }, { title: 'Past', value: 'past' }], layout: 'radio' },
    }),
    defineField({ name: 'order', type: 'number', group: 'card', description: 'Lower numbers appear first' }),
    defineField({ name: 'category', type: 'string', group: 'card' }),
    defineField({ name: 'cardDescription', type: 'text', rows: 2, group: 'card' }),
    defineField({ name: 'image', type: 'figure', group: ['card', 'page'] }),

    defineField({ name: 'eyebrow', title: 'Small label above heading', type: 'string', group: 'page', description: 'Leave empty to use the category' }),
    defineField({ name: 'tagline', title: 'Intro text', type: 'text', rows: 2, group: 'page' }),
    defineField({ name: 'primaryButton', type: 'link', group: 'page' }),
    defineField({ name: 'secondaryButton', type: 'link', group: 'page' }),
    defineField({ name: 'overviewTitle', type: 'string', group: 'page' }),
    paragraphs('overviewParagraphs', 'Overview paragraphs', { group: 'page' }),
    defineField({ name: 'focusTitle', title: 'Focus box title', type: 'string', group: 'page' }),
    defineField({
      name: 'focusItems',
      title: 'Focus items',
      type: 'array',
      group: 'page',
      of: [defineArrayMember({ type: 'feature' })],
    }),
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'category', media: 'image' } },
})
