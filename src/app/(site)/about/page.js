import { sanityFetch } from '@/sanity/lib/live'
import { ABOUT_QUERY } from '@/sanity/lib/queries'
import { imageUrl, editAttr } from '@/sanity/lib/image'

export default async function AboutPage() {
  const { data } = await sanityFetch({ query: ABOUT_QUERY })
  const p = data || {}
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
            <img src={imageUrl(p.heroImage, '/assets/img/hero-lab.jpg')} alt={p.heroImage?.alt || ''} data-sanity={editAttr(p, 'heroImage')} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <h2>{p.whoWeAreTitle}</h2>
            {(p.whoWeAreParagraphs || []).map((text, i) => (
              <p key={i} style={i > 0 ? { marginTop: '1rem' } : undefined}>{text}</p>
            ))}
          </div>
          <div className="card">
            <h3>{p.focusTitle}</h3>
            <div className="feature-list">
              {(p.focusAreas || []).map((item) => (
                <div key={item._key} className="feature-item">
                  <span className="check">✓</span>
                  <div><strong>{item.title}</strong><br />{item.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
