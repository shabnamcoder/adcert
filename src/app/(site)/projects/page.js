import { sanityFetch } from '@/sanity/lib/live'
import { CURRENT_PROJECTS_QUERY, PROJECTS_PAGE_QUERY } from '@/sanity/lib/queries'
import { imageUrl, editAttr } from '@/sanity/lib/image'
import SmartLink from '@/components/SmartLink'
import ProjectCard from '@/components/ProjectCard'

export default async function ProjectsPage() {
  const [{ data: page }, { data: projects }] = await Promise.all([
    sanityFetch({ query: PROJECTS_PAGE_QUERY }),
    sanityFetch({ query: CURRENT_PROJECTS_QUERY }),
  ])
  const p = page || {}
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <div>
            <span className="eyebrow">{p.heroEyebrow}</span>
            <h1>{p.heroHeading}</h1>
            <p className="lead">{p.heroLead}</p>
          </div>
          <div className="page-hero-img projects-real-hero">
            <img src={imageUrl(p.heroImage, '/assets/img/projects-hero-chemical.svg')} alt={p.heroImage?.alt || ''} data-sanity={editAttr(p, 'heroImage')} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div><h2>{p.currentTitle}</h2><div className="title-line"></div></div>
          </div>
          <div className="cards project-grid">
            {(projects || []).map((proj) => (
              <ProjectCard key={proj._id} project={proj} learnMore={p.learnMoreLabel} />
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="past-projects">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>{p.pastTitle}</h2>
              <p className="kicker">{p.pastKicker}</p>
              <div className="title-line"></div>
            </div>
          </div>
          <div className="cards past-grid">
            {(p.pastCategories || []).map((cat) => (
              <div key={cat._key} className="card">
                <div className="icon-round">{cat.icon}</div>
                <h3>{cat.title}</h3>
                <p>{cat.description}</p>
                {cat.link?.label && <SmartLink className="link" link={cat.link} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>{p.ctaHeading}</h2>
              <p>{p.ctaBody}</p>
              <div className="cta-features">
                {(p.ctaFeatures || []).map((f, i) => <span key={i}>{f}</span>)}
              </div>
            </div>
            {p.ctaButton?.label && <SmartLink className="btn btn-green" link={p.ctaButton} />}
          </div>
        </div>
      </section>
    </>
  )
}
