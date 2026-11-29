import { defineDocuments, defineLocations } from 'sanity/presentation'

const page = (title, href) => defineLocations({ message: 'This document is used on', locations: [{ title, href }] })
const everywhere = defineLocations({
  message: 'Header & footer appear on every page',
  locations: [{ title: 'Home', href: '/' }, { title: 'Contact', href: '/contact' }],
})

export const resolve = {
  // Which document to open when you're looking at a URL
  mainDocuments: defineDocuments([
    { route: '/', filter: `_id == "homePage"` },
    { route: '/about', filter: `_id == "aboutPage"` },
    { route: '/services', filter: `_id == "servicesPage"` },
    { route: '/projects', filter: `_id == "projectsPage"` },
    { route: '/projects/:slug', filter: `_type == "project" && slug.current == $slug` },
    { route: '/shop', filter: `_id == "shopPage"` },
    { route: '/contact', filter: `_id == "contactPage"` },
  ]),
  // Where each document appears on the site
  locations: {
    siteSettings: everywhere,
    homePage: page('Home', '/'),
    aboutPage: page('About', '/about'),
    servicesPage: page('Services', '/services'),
    projectsPage: page('Projects', '/projects'),
    shopPage: page('Shop', '/shop'),
    contactPage: page('Contact', '/contact'),
    service: defineLocations({
      locations: [{ title: 'Services', href: '/services' }, { title: 'Home', href: '/' }],
    }),
    project: defineLocations({
      select: { title: 'title', slug: 'slug.current' },
      resolve: (doc) => ({
        locations: [
          { title: doc?.title || 'Project', href: `/projects/${doc?.slug}` },
          { title: 'Projects', href: '/projects' },
          { title: 'Home', href: '/' },
        ],
      }),
    }),
  },
}
