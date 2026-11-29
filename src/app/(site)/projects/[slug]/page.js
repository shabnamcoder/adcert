import { notFound } from 'next/navigation'
import { stegaClean } from 'next-sanity'
import { sanityFetch } from '@/sanity/lib/live'
import { PROJECT_QUERY, PROJECT_SLUGS_QUERY } from '@/sanity/lib/queries'
import { imageUrl, editAttr } from '@/sanity/lib/image'
import SmartLink from '@/components/SmartLink'

export async function generateStaticParams() {
  const { data } = await sanityFetch({ query: PROJECT_SLUGS_QUERY, perspective: 'published', stega: false })
  return data || []
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const { data } = await sanityFetch({ query: PROJECT_QUERY, params: { slug }, stega: false })
  return data ? { title: `${data.title} | Advanced CERT Canada` } : {}
}

export default async function ProjectPage({ params }) {
  const { slug } = await params
  const { data: p } = await sanityFetch({ query: PROJECT_QUERY, params: { slug } })
  if (!p) notFound()

  return (
    <>
      <section className="page-hero">
        <div className="container project-detail-hero">
          <div>
            <span className="eyebrow">{p.eyebrow || p.category}</span>
            <h1>{p.title}</h1>
            <p className="lead">{p.tagline}</p>
            <div className="hero-actions">
              {p.primaryButton?.label && <SmartLink className="btn btn-primary" link={p.primaryButton} />}
              {p.secondaryButton?.label && <SmartLink className="btn btn-secondary" link={p.secondaryButton} />}
            </div>
          </div>
          <img src={imageUrl(p.image, '/assets/img/project-bacteria.jpg')} alt={p.image?.alt || stegaClean(p.title)} data-sanity={editAttr(p, 'image')} />
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <h2>{p.overviewTitle}</h2>
            {(p.overviewParagraphs || []).map((text, i) => (
              <p key={i} style={i > 0 ? { marginTop: '1rem' } : undefined}>{text}</p>
            ))}
          </div>
          {p.focusItems?.length > 0 && (
            <div className="card">
              <h3>{p.focusTitle}</h3>
              <div className="feature-list">
                {p.focusItems.map((item) => (
                  <div key={item._key} className="feature-item">
                    <span className="check">✓</span>
                    <div><strong>{item.title}</strong><br />{item.description}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
