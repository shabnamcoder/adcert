'use client'
import { useIsPresentationTool } from 'next-sanity/hooks'

export default function DisableDraftMode() {
  const isPresentationTool = useIsPresentationTool()
  // Hidden inside the dashboard's Live Preview; shown if someone opens preview directly
  if (isPresentationTool !== false) return null
  return (
    <a
      href="/api/draft-mode/disable"
      style={{ position: 'fixed', bottom: 16, right: 16, zIndex: 9999, background: '#0b2a5b', color: '#fff', padding: '8px 14px', borderRadius: 8, fontSize: 14 }}
    >
      Exit preview
    </a>
  )
}
