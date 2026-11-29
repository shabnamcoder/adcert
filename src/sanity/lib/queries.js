import { defineQuery } from 'next-sanity'

export const SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]`)
export const HOME_QUERY = defineQuery(`*[_id == "homePage"][0]`)
export const ABOUT_QUERY = defineQuery(`*[_id == "aboutPage"][0]`)
export const SERVICES_PAGE_QUERY = defineQuery(`*[_id == "servicesPage"][0]`)
export const PROJECTS_PAGE_QUERY = defineQuery(`*[_id == "projectsPage"][0]`)
export const SHOP_QUERY = defineQuery(`*[_id == "shopPage"][0]`)
export const CONTACT_QUERY = defineQuery(`*[_id == "contactPage"][0]`)
export const SERVICES_QUERY = defineQuery(`*[_type == "service"] | order(order asc, _createdAt asc)`)
export const CURRENT_PROJECTS_QUERY = defineQuery(
  `*[_type == "project" && status == "current" && defined(slug.current)] | order(order asc, _createdAt asc)`
)
export const PROJECT_QUERY = defineQuery(`*[_type == "project" && slug.current == $slug][0]`)
export const PROJECT_SLUGS_QUERY = defineQuery(`*[_type == "project" && defined(slug.current)]{"slug": slug.current}`)
