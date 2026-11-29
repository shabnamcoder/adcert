import './globals.css'
import { draftMode } from 'next/headers'
import { VisualEditing } from 'next-sanity/visual-editing'
import { SanityLive, sanityFetch } from '@/sanity/lib/live'
import { SETTINGS_QUERY } from '@/sanity/lib/queries'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DisableDraftMode from '@/components/DisableDraftMode'

export async function generateMetadata() {
  const { data } = await sanityFetch({ query: SETTINGS_QUERY, stega: false })
  return {
    title: data?.siteTitle || 'Advanced CERT Canada Inc.',
    description: data?.siteDescription || 'Advanced Engineering, R&D, and Commercialization Solutions',
  }
}

export default async function SiteLayout({ children }) {
  const { data: settings } = await sanityFetch({ query: SETTINGS_QUERY })
  const isDraft = (await draftMode()).isEnabled
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/css/styles.css" />
      </head>
      <body>
        <Header settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} />
        <SanityLive />
        {isDraft && (
          <>
            <VisualEditing />
            <DisableDraftMode />
          </>
        )}
      </body>
    </html>
  )
}
