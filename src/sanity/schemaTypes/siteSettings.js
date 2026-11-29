import { defineArrayMember, defineField, defineType } from 'sanity'
import { CogIcon } from '@sanity/icons/Cog'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings (Header & Footer)',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'header', title: 'Header', default: true },
    { name: 'footer', title: 'Footer' },
    { name: 'contact', title: 'Contact details' },
    { name: 'social', title: 'Social & shop links' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // Header
    defineField({ name: 'logo', type: 'figure', group: ['header', 'footer'] }),
    defineField({
      name: 'navLinks',
      title: 'Menu links',
      type: 'array',
      group: 'header',
      of: [defineArrayMember({ type: 'link' })],
    }),
    defineField({ name: 'headerButton', title: 'Header button', type: 'link', group: 'header' }),

    // Contact
    defineField({ name: 'phone', type: 'string', group: 'contact' }),
    defineField({ name: 'email', type: 'string', group: 'contact' }),
    defineField({ name: 'fax', type: 'string', group: 'contact' }),
    defineField({ name: 'address', type: 'text', rows: 2, group: 'contact' }),

    // Social + shop
    defineField({ name: 'linkedIn', title: 'LinkedIn URL', type: 'url', group: 'social' }),
    defineField({ name: 'twitter', title: 'X / Twitter URL', type: 'url', group: 'social' }),
    defineField({ name: 'equipmentShopUrl', title: 'Equipment shop URL', type: 'url', group: 'social' }),
    defineField({ name: 'chemicalShopUrl', title: 'Chemical shop URL', type: 'url', group: 'social' }),

    // Footer
    defineField({ name: 'footerTagline', type: 'text', rows: 2, group: 'footer' }),
    defineField({ name: 'footerContactTitle', title: 'Contact column title', type: 'string', group: 'footer' }),
    defineField({ name: 'footerExploreTitle', title: 'Explore column title', type: 'string', group: 'footer' }),
    defineField({
      name: 'footerLinks',
      title: 'Explore links',
      type: 'array',
      group: 'footer',
      of: [defineArrayMember({ type: 'link' })],
    }),
    defineField({ name: 'footerFollowTitle', title: 'Follow title', type: 'string', group: 'footer' }),
    defineField({ name: 'newsletterTitle', type: 'string', group: 'footer' }),
    defineField({ name: 'newsletterText', type: 'text', rows: 2, group: 'footer' }),
    defineField({ name: 'newsletterPlaceholder', title: 'Newsletter email placeholder', type: 'string', group: 'footer' }),
    defineField({ name: 'newsletterButton', title: 'Newsletter button label', type: 'string', group: 'footer' }),
    defineField({ name: 'copyright', type: 'string', group: 'footer' }),
    defineField({
      name: 'legalLinks',
      title: 'Legal links (Privacy, Terms…)',
      type: 'array',
      group: 'footer',
      of: [defineArrayMember({ type: 'link' })],
    }),

    // SEO
    defineField({ name: 'siteTitle', title: 'Browser tab title', type: 'string', group: 'seo' }),
    defineField({ name: 'siteDescription', title: 'Search engine description', type: 'text', rows: 2, group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Site Settings (Header & Footer)' }) },
})
