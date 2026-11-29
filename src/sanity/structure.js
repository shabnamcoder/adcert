import { singletonTypes } from './schemaTypes'

const singleton = (S, type, title) =>
  S.listItem().title(title).id(type).schemaType(type).child(S.document().schemaType(type).documentId(type).title(title))

export const structure = (S) =>
  S.list()
    .title('Website')
    .items([
      singleton(S, 'siteSettings', 'Site Settings (Header & Footer)'),
      S.divider(),
      singleton(S, 'homePage', 'Home Page'),
      singleton(S, 'aboutPage', 'About Page'),
      singleton(S, 'servicesPage', 'Services Page'),
      singleton(S, 'projectsPage', 'Projects Page'),
      singleton(S, 'shopPage', 'Shop Page'),
      singleton(S, 'contactPage', 'Contact Page'),
      S.divider(),
      S.documentTypeListItem('service').title('Services'),
      S.documentTypeListItem('project').title('Projects'),
    ])

export { singletonTypes }
