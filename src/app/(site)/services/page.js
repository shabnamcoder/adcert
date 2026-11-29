import { sanityFetch } from '@/sanity/lib/live'
import { SERVICES_PAGE_QUERY, SERVICES_QUERY } from '@/sanity/lib/queries'

export default async function ServicesPage() {
  const [{ data: page }, { data: services }] = await Promise.all([
    sanityFetch({ query: SERVICES_PAGE_QUERY }),
    sanityFetch({ query: SERVICES_QUERY }),
  ])
  const p = page || {}
  const svcs = services || []
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{p.heroEyebrow}</span>
          <h1>{p.heroHeading}</h1>
          <p className="lead">{p.heroLead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cards services">
            {svcs.map((s) => (
              <div key={s._id} className="card service-card">
                <span style={{ fontSize: '1.5rem' }}>{s.icon}</span>
                <h3>{s.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt service-detail-section">
        <div className="container two-col service-detail-grid">
          {svcs.map((s) => (
            <div key={s._id} className="card">
              <h2>{s.title}</h2>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
