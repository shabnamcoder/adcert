import { stegaClean } from 'next-sanity'
import { sanityFetch } from '@/sanity/lib/live'
import { SETTINGS_QUERY, SHOP_QUERY } from '@/sanity/lib/queries'
import { imageUrl, editAttr } from '@/sanity/lib/image'
import SmartLink from '@/components/SmartLink'

export default async function ShopPage() {
  const [{ data: page }, { data: settings }] = await Promise.all([
    sanityFetch({ query: SHOP_QUERY }),
    sanityFetch({ query: SETTINGS_QUERY }),
  ])
  const p = page || {}
  const s = settings || {}

  const card = (c, field, fallbackImg, fallbackUrl) =>
    c && (
      <SmartLink className="card shop-link-card" href={stegaClean(c.url) || fallbackUrl}>
        <div className="shop-photo">
          <img src={imageUrl(c.image, fallbackImg)} alt={c.image?.alt || ''} data-sanity={editAttr(p, `${field}.image`)} />
          <div className="shop-label">
            <strong>{c.imageLabel}</strong>
            <span>{c.imageSublabel}</span>
          </div>
        </div>
        <div className="shop-content">
          <h2>{c.title}</h2>
          <p>{c.description}</p>
          <span className="link">{c.buttonLabel}</span>
        </div>
      </SmartLink>
    )

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{p.heroEyebrow}</span>
          <h1>{p.heroHeading}</h1>
          <p className="lead">{p.heroLead}</p>
        </div>
      </section>

      <section className="section shop-landing">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>{p.sectionTitle}</h2>
              <p className="kicker">{p.sectionKicker}</p>
              <div className="title-line"></div>
            </div>
          </div>
          <div className="cards shop-grid">
            {card(p.equipmentCard, 'equipmentCard', '/assets/img/shop-equipment-plant.svg', s.equipmentShopUrl)}
            {card(p.chemicalCard, 'chemicalCard', '/assets/img/shop-chemicals-bulk.svg', s.chemicalShopUrl)}
          </div>
        </div>
      </section>
    </>
  )
}
