import { feature, figure, link, shopCard } from './objects'
import { siteSettings } from './siteSettings'
import { aboutPage, contactPage, homePage, projectsPage, servicesPage, shopPage } from './pages'
import { project, service } from './collections'

export const schemaTypes = [
  link, figure, feature, shopCard,
  siteSettings, homePage, aboutPage, servicesPage, projectsPage, shopPage, contactPage,
  service, project,
]

// One-of-a-kind documents (their _id equals their type name)
export const singletonTypes = ['siteSettings', 'homePage', 'aboutPage', 'servicesPage', 'projectsPage', 'shopPage', 'contactPage']
