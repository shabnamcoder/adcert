import SmartLink from './SmartLink'
import { stegaClean } from 'next-sanity'
import { imageUrl, editAttr } from '@/sanity/lib/image'

export default function Footer({ settings }) {
  const s = settings || {}
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a className="logo" href="/" aria-label="Advanced CERT Canada Inc. home">
              <img
                className="logo-full"
                src={imageUrl(s.logo, '/assets/img/logo-selected.png')}
                alt={s.logo?.alt || 'Advanced CERT Canada logo'}
                data-sanity={editAttr(s, 'logo')}
              />
            </a>
            <p>{s.footerTagline}</p>
          </div>
          <div>
            <h4>{s.footerContactTitle}</h4>
            <ul>
              {s.phone && <li>{s.phone}</li>}
              {s.email && <li>{s.email}</li>}
              {s.fax && <li>Fax: {s.fax}</li>}
              {s.address && <li>{s.address}</li>}
            </ul>
          </div>
          <div>
            <h4>{s.footerExploreTitle}</h4>
            <ul>
              {(s.footerLinks || []).map((l) => (
                <li key={l._key}><SmartLink link={l} /></li>
              ))}
            </ul>
            <h4 style={{ marginTop: '1.1rem' }}>{s.footerFollowTitle}</h4>
            <div className="social-links">
              {s.linkedIn && <a href={stegaClean(s.linkedIn)} target="_blank" rel="noopener" aria-label="LinkedIn">in</a>}
              {s.twitter && <a href={stegaClean(s.twitter)} target="_blank" rel="noopener" aria-label="X">X</a>}
            </div>
          </div>
          <div>
            <h4>{s.newsletterTitle}</h4>
            <p>{s.newsletterText}</p>
            <div className="subscribe">
              <input type="email" placeholder={stegaClean(s.newsletterPlaceholder) || 'Enter your email'} />
              <button className="btn btn-green" type="button">{s.newsletterButton}</button>
            </div>
          </div>
        </div>
        <div className="copyright">
          <span>{s.copyright}</span>
          <span>
            {(s.legalLinks || []).map((l, i) => (
              <span key={l._key}>
                {i > 0 && ' | '}
                <SmartLink link={l} />
              </span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  )
}
