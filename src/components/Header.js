'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { stegaClean } from 'next-sanity'
import SmartLink from './SmartLink'
import { imageUrl, editAttr } from '@/sanity/lib/image'

export default function Header({ settings }) {
  const pathname = usePathname()
  const s = settings || {}
  return (
    <header className="header">
      <div className="container nav">
        <Link className="logo" href="/" aria-label="Advanced CERT Canada Inc. home">
          <img
            className="logo-full"
            src={imageUrl(s.logo, '/assets/img/logo-selected.png')}
            alt={s.logo?.alt || 'Advanced CERT Canada logo'}
            data-sanity={editAttr(s, 'logo')}
          />
        </Link>
        <nav className="menu" id="menu" aria-label="Main navigation">
          {(s.navLinks || []).map((l) => {
            const href = stegaClean(l.href)
            return (
              <SmartLink key={l._key} link={l} className={pathname === href ? 'active' : ''} />
            )
          })}
        </nav>
        <div className="nav-cta">
          <div className="social-mini">
            {s.linkedIn && <a href={stegaClean(s.linkedIn)} target="_blank" rel="noopener" aria-label="LinkedIn">in</a>}
            {s.twitter && <a href={stegaClean(s.twitter)} target="_blank" rel="noopener" aria-label="X">X</a>}
          </div>
          {s.headerButton?.label && <SmartLink className="btn btn-primary" link={s.headerButton} />}
        </div>
      </div>
    </header>
  )
}
