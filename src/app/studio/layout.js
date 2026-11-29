export const metadata = { title: 'Advanced CERT – Dashboard', robots: { index: false } }
export { viewport } from 'next-sanity/studio'

export default function StudioLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
