import { stegaClean } from 'next-sanity'
import { sanityFetch } from '@/sanity/lib/live'
import { CURRENT_PROJECTS_QUERY, HOME_QUERY, SERVICES_QUERY, SETTINGS_QUERY } from '@/sanity/lib/queries'
import { imageUrl, editAttr } from '@/sanity/lib/image'
import SmartLink from '@/components/SmartLink'
import ProjectCard from '@/components/ProjectCard'

const BADGE_ICONS = {
  leaf: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 4C12 4 5 9 5 18c6 0 14-4 15-14Z"/><path d="M5 18c3-5 7-8 12-10"/></svg>,
  eye: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="1.8"/><path d="M4 12c0-3 3.6-5.5 8-5.5s8 2.5 8 5.5-3.6 5.5-8 5.5S4 15 4 12Z"/></svg>,
  building: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 21h16M6 21V9h12v12M8 9V5h8v4"/></svg>,
  bolt: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m13 2-9 12h8l-1 8 9-12h-8l1-8Z"/></svg>,
}
const HERO_FALLBACKS = ['/assets/img/hero-lab.jpg', '/assets/img/hero-water.jpg', '/assets/img/hero-molecule.jpg']

export default async function HomePage() {
  const [{ data: page }, { data: projects }, { data: services }, { data: settings }] = await Promise.all([
    sanityFetch({ query: HOME_QUERY }),
    sanityFetch({ query: CURRENT_PROJECTS_QUERY }),
    sanityFetch({ query: SERVICES_QUERY }),
    sanityFetch({ query: SETTINGS_QUERY }),
  ])
  const p = page || {}
  const s = settings || {}

  const shopCard = (card, fallbackUrl) =>
    card && (
      <SmartLink className="card" href={stegaClean(card.url) || fallbackUrl}>
        <h3>{card.title}</h3>
        <p>{card.description}</p>
        <span className="link">{card.buttonLabel}</span>
      </SmartLink>
    )

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">{p.heroEyebrow}</span>
            <h1>{p.heroHeading}</h1>
            <p className="lead">{p.heroLead}</p>
            <div className="hero-actions">
              {p.heroPrimaryButton?.label && <SmartLink className="btn btn-primary" link={p.heroPrimaryButton} />}
              {p.heroSecondaryButton?.label && <SmartLink className="btn btn-secondary" link={p.heroSecondaryButton} />}
            </div>
            <div className="badge-row">
              {(p.badges || []).map((b) => (
                <div key={b._key} className="badge">
                  {BADGE_ICONS[stegaClean(b.icon)] || BADGE_ICONS.leaf}
                  <span>{b.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="photo-collage">
              {(p.heroImages?.length ? p.heroImages : [{}, {}, {}]).slice(0, 3).map((img, i) => (
                <div key={img._key || i} className="photo-card">
                  <img
                    src={imageUrl(img, HERO_FALLBACKS[i])}
                    alt={img.alt || ''}
                    data-sanity={img._key ? editAttr(p, `heroImages[_key=="${img._key}"]`) : undefined}
                  />
                </div>
              ))}
            </div>
            <div className="impact-strip">{p.heroTagline}</div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div><h2>{p.servicesTitle}</h2><div className="title-line"></div></div>
            {p.servicesLinkLabel && <SmartLink className="link" href="/services">{p.servicesLinkLabel}</SmartLink>}
          </div>
          <div className="cards services">
            {(services || []).map((svc) => (
              <SmartLink key={svc._id} className="card service-card" href="/services">
                <span style={{ fontSize: '1.4rem' }}>{svc.icon}</span><h3>{svc.title}</h3>
              </SmartLink>
            ))}
          </div>
        </div>
      </section>

      {/* Current Projects */}
      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>{p.projectsTitle}</h2>
              <p className="kicker">{p.projectsKicker}</p>
              <div className="title-line"></div>
            </div>
            {p.projectsLinkLabel && <SmartLink className="link" href="/projects">{p.projectsLinkLabel}</SmartLink>}
          </div>
          <div className="cards project-grid">
            {(projects || []).map((proj) => (
              <ProjectCard key={proj._id} project={proj} learnMore={p.learnMoreLabel} />
            ))}
          </div>
        </div>
      </section>

      {/* Past Projects + Shop */}
      <section className="section">
        <div className="container two-col">
          <div>
            <div className="section-head">
              <div><h2>{p.pastProjectsTitle}</h2><div className="title-line"></div></div>
              {p.pastProjectsLinkLabel && <SmartLink className="link" href="/projects#past-projects">{p.pastProjectsLinkLabel}</SmartLink>}
            </div>
            <div className="cards past-grid">
              {(p.pastProjects || []).map((pp) => (
                <div key={pp._key} className="card past-card">
                  <img
                    src={imageUrl(pp.image, '/assets/img/past-pilot.jpg')}
                    alt={pp.image?.alt || stegaClean(pp.title) || ''}
                    data-sanity={editAttr(p, `pastProjects[_key=="${pp._key}"].image`)}
                  />
                  <div className="p"><h3>{pp.title}</h3></div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="section-head"><div><h2>{p.shopTitle}</h2><div className="title-line"></div></div></div>
            <div className="cards shop-grid">
              {shopCard(p.equipmentCard, s.equipmentShopUrl)}
              {shopCard(p.chemicalCard, s.chemicalShopUrl)}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
