import { defineArrayMember, defineField, defineType } from 'sanity'
import { HomeIcon } from '@sanity/icons/Home'
import { UsersIcon } from '@sanity/icons/Users'
import { WrenchIcon } from '@sanity/icons/Wrench'
import { RocketIcon } from '@sanity/icons/Rocket'
import { BasketIcon } from '@sanity/icons/Basket'
import { EnvelopeIcon } from '@sanity/icons/Envelope'
import { paragraphs, stringList } from './objects'

const heroGroup = { name: 'hero', title: 'Top banner', default: true }
const heroFields = (withImage = true) => [
  defineField({ name: 'heroEyebrow', title: 'Small label above heading', type: 'string', group: 'hero' }),
  defineField({ name: 'heroHeading', title: 'Heading', type: 'string', group: 'hero' }),
  defineField({ name: 'heroLead', title: 'Intro text', type: 'text', rows: 3, group: 'hero' }),
  ...(withImage ? [defineField({ name: 'heroImage', title: 'Banner image', type: 'figure', group: 'hero' })] : []),
]

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: HomeIcon,
  groups: [
    heroGroup,
    { name: 'services', title: 'Services section' },
    { name: 'projects', title: 'Current projects section' },
    { name: 'past', title: 'Past projects section' },
    { name: 'shop', title: 'Shop section' },
  ],
  fields: [
    defineField({ name: 'heroEyebrow', title: 'Small label above heading', type: 'string', group: 'hero' }),
    defineField({ name: 'heroHeading', title: 'Heading', type: 'string', group: 'hero' }),
    defineField({ name: 'heroLead', title: 'Intro text', type: 'text', rows: 3, group: 'hero' }),
    defineField({ name: 'heroPrimaryButton', title: 'Primary button', type: 'link', group: 'hero' }),
    defineField({ name: 'heroSecondaryButton', title: 'Secondary button', type: 'link', group: 'hero' }),
    defineField({
      name: 'badges',
      type: 'array',
      group: 'hero',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'badge',
          fields: [
            defineField({
              name: 'icon',
              type: 'string',
              options: {
                list: [
                  { title: 'Leaf', value: 'leaf' },
                  { title: 'Eye / innovation', value: 'eye' },
                  { title: 'Building', value: 'building' },
                  { title: 'Lightning bolt', value: 'bolt' },
                ],
              },
            }),
            defineField({ name: 'text', type: 'string' }),
          ],
          preview: { select: { title: 'text', subtitle: 'icon' } },
        }),
      ],
    }),
    defineField({
      name: 'heroImages',
      title: 'Banner photos',
      type: 'array',
      group: 'hero',
      of: [defineArrayMember({ type: 'figure' })],
      validation: (rule) => rule.max(3),
    }),
    defineField({ name: 'heroTagline', title: 'Blue strip under photos', type: 'string', group: 'hero' }),

    defineField({ name: 'servicesTitle', title: 'Section title', type: 'string', group: 'services' }),
    defineField({ name: 'servicesLinkLabel', title: 'Link label', type: 'string', group: 'services' }),

    defineField({ name: 'projectsTitle', title: 'Section title', type: 'string', group: 'projects' }),
    defineField({ name: 'projectsKicker', title: 'Intro text', type: 'text', rows: 2, group: 'projects' }),
    defineField({ name: 'projectsLinkLabel', title: 'Link label', type: 'string', group: 'projects' }),
    defineField({ name: 'learnMoreLabel', title: '"Learn more" label on cards', type: 'string', group: 'projects' }),

    defineField({ name: 'pastProjectsTitle', title: 'Section title', type: 'string', group: 'past' }),
    defineField({ name: 'pastProjectsLinkLabel', title: 'Link label', type: 'string', group: 'past' }),
    defineField({
      name: 'pastProjects',
      title: 'Past project tiles',
      type: 'array',
      group: 'past',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'pastProject',
          fields: [defineField({ name: 'title', type: 'string' }), defineField({ name: 'image', type: 'figure' })],
          preview: { select: { title: 'title', media: 'image' } },
        }),
      ],
    }),

    defineField({ name: 'shopTitle', title: 'Section title', type: 'string', group: 'shop' }),
    defineField({ name: 'equipmentCard', type: 'shopCard', group: 'shop', options: { collapsible: true } }),
    defineField({ name: 'chemicalCard', type: 'shopCard', group: 'shop', options: { collapsible: true } }),
  ],
  preview: { prepare: () => ({ title: 'Home Page' }) },
})

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  icon: UsersIcon,
  groups: [heroGroup, { name: 'body', title: 'Content' }],
  fields: [
    ...heroFields(),
    defineField({ name: 'whoWeAreTitle', title: 'Section title', type: 'string', group: 'body' }),
    paragraphs('whoWeAreParagraphs', 'Paragraphs', { group: 'body' }),
    defineField({ name: 'focusTitle', title: 'Focus box title', type: 'string', group: 'body' }),
    defineField({
      name: 'focusAreas',
      title: 'Focus areas',
      type: 'array',
      group: 'body',
      of: [defineArrayMember({ type: 'feature' })],
    }),
  ],
  preview: { prepare: () => ({ title: 'About Page' }) },
})

export const servicesPage = defineType({
  name: 'servicesPage',
  title: 'Services Page',
  type: 'document',
  icon: WrenchIcon,
  description: 'The services themselves are edited under "Services".',
  groups: [heroGroup],
  fields: [...heroFields(false)],
  preview: { prepare: () => ({ title: 'Services Page' }) },
})

export const projectsPage = defineType({
  name: 'projectsPage',
  title: 'Projects Page',
  type: 'document',
  icon: RocketIcon,
  groups: [heroGroup, { name: 'current', title: 'Current projects' }, { name: 'past', title: 'Past projects' }, { name: 'cta', title: 'Call to action' }],
  fields: [
    ...heroFields(),
    defineField({ name: 'currentTitle', title: 'Section title', type: 'string', group: 'current' }),
    defineField({ name: 'learnMoreLabel', title: '"Learn more" label on cards', type: 'string', group: 'current' }),
    defineField({ name: 'pastTitle', title: 'Section title', type: 'string', group: 'past' }),
    defineField({ name: 'pastKicker', title: 'Intro text', type: 'text', rows: 2, group: 'past' }),
    defineField({
      name: 'pastCategories',
      title: 'Past project categories',
      type: 'array',
      group: 'past',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'pastCategory',
          fields: [
            defineField({ name: 'icon', type: 'string', description: 'An emoji or symbol, e.g. ♻ ⚡ ⚙ 🔬' }),
            defineField({ name: 'title', type: 'string' }),
            defineField({ name: 'description', type: 'text', rows: 2 }),
            defineField({ name: 'link', type: 'link' }),
          ],
          preview: { select: { title: 'title', subtitle: 'icon' } },
        }),
      ],
    }),
    defineField({ name: 'ctaHeading', title: 'Heading', type: 'string', group: 'cta' }),
    defineField({ name: 'ctaBody', title: 'Text', type: 'text', rows: 2, group: 'cta' }),
    stringList('ctaFeatures', 'Feature tags', { group: 'cta' }),
    defineField({ name: 'ctaButton', title: 'Button', type: 'link', group: 'cta' }),
  ],
  preview: { prepare: () => ({ title: 'Projects Page' }) },
})

export const shopPage = defineType({
  name: 'shopPage',
  title: 'Shop Page',
  type: 'document',
  icon: BasketIcon,
  groups: [heroGroup, { name: 'body', title: 'Shop cards' }],
  fields: [
    ...heroFields(false),
    defineField({ name: 'sectionTitle', type: 'string', group: 'body' }),
    defineField({ name: 'sectionKicker', title: 'Section intro', type: 'text', rows: 2, group: 'body' }),
    defineField({ name: 'equipmentCard', type: 'shopCard', group: 'body', options: { collapsible: true } }),
    defineField({ name: 'chemicalCard', type: 'shopCard', group: 'body', options: { collapsible: true } }),
  ],
  preview: { prepare: () => ({ title: 'Shop Page' }) },
})

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  icon: EnvelopeIcon,
  description: 'Phone, email, fax and address are edited in Site Settings.',
  groups: [heroGroup, { name: 'info', title: 'Contact box' }, { name: 'form', title: 'Inquiry form' }],
  fields: [
    ...heroFields(),
    defineField({ name: 'infoTitle', title: 'Box title', type: 'string', group: 'info' }),
    defineField({ name: 'infoNote', title: 'Note under details', type: 'text', rows: 2, group: 'info' }),
    defineField({ name: 'socialTitle', title: 'Social media title', type: 'string', group: 'info' }),
    defineField({ name: 'linkedInLabel', title: 'LinkedIn link label', type: 'string', group: 'info' }),
    defineField({ name: 'twitterLabel', title: 'X / Twitter link label', type: 'string', group: 'info' }),
    defineField({ name: 'formTitle', type: 'string', group: 'form' }),
    defineField({ name: 'namePlaceholder', type: 'string', group: 'form' }),
    defineField({ name: 'emailPlaceholder', type: 'string', group: 'form' }),
    stringList('topicOptions', 'Topic dropdown options', { group: 'form' }),
    defineField({ name: 'messagePlaceholder', type: 'string', group: 'form' }),
    defineField({ name: 'submitLabel', title: 'Submit button label', type: 'string', group: 'form' }),
  ],
  preview: { prepare: () => ({ title: 'Contact Page' }) },
})
