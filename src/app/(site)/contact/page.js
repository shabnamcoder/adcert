import { stegaClean } from 'next-sanity'
import { sanityFetch } from '@/sanity/lib/live'
import { CONTACT_QUERY, SETTINGS_QUERY } from '@/sanity/lib/queries'
import { imageUrl, editAttr } from '@/sanity/lib/image'

export default async function ContactPage() {
  const [{ data: page }, { data: settings }] = await Promise.all([
    sanityFetch({ query: CONTACT_QUERY }),
    sanityFetch({ query: SETTINGS_QUERY }),
  ])
  const p = page || {}
  const s = settings || {}

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <span className="eyebrow">{p.heroEyebrow}</span>
            <h1>{p.heroHeading}</h1>
            <p className="lead">{p.heroLead}</p>
          </div>
          <div className="page-hero-img">
            <img src={imageUrl(p.heroImage, '/assets/img/contact-lab.svg')} alt={p.heroImage?.alt || ''} data-sanity={editAttr(p, 'heroImage')} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="card">
            <h2>{p.infoTitle}</h2>
            {s.phone && <p><strong>Phone:</strong> {s.phone}</p>}
            {s.fax && <p><strong>Fax:</strong> {s.fax}</p>}
            {s.email && <p><strong>Email:</strong> {s.email}</p>}
            {s.address && <p><strong>Address:</strong> {s.address}</p>}
            <p style={{ marginTop: '1rem' }}>{p.infoNote}</p>
            <h3 style={{ marginTop: '1.5rem' }}>{p.socialTitle}</h3>
            {s.linkedIn && <p><a className="link" href={stegaClean(s.linkedIn)} target="_blank" rel="noopener">{p.linkedInLabel}</a></p>}
            {s.twitter && <p><a className="link" href={stegaClean(s.twitter)} target="_blank" rel="noopener">{p.twitterLabel}</a></p>}
          </div>
          <div className="card form">
            <h2>{p.formTitle}</h2>
            <input type="text" placeholder={stegaClean(p.namePlaceholder)} />
            <input type="email" placeholder={stegaClean(p.emailPlaceholder)} />
            <select>
              {(p.topicOptions || []).map((opt, i) => <option key={i}>{stegaClean(opt)}</option>)}
            </select>
            <textarea placeholder={stegaClean(p.messagePlaceholder)}></textarea>
            <button className="btn btn-primary" type="button">{p.submitLabel}</button>
          </div>
        </div>
      </section>
    </>
  )
}
