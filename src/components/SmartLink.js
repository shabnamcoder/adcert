import Link from 'next/link'
import { stegaClean } from 'next-sanity'

/** Renders an internal Next.js link or an external link (opens in a new tab). */
export default function SmartLink({ link, href: rawHref, className, children, ...rest }) {
  const href = stegaClean(rawHref ?? link?.href) || '#'
  const content = children ?? link?.label
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a className={className} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener" {...rest}>
        {content}
      </a>
    )
  }
  return (
    <Link className={className} href={href} {...rest}>
      {content}
    </Link>
  )
}
