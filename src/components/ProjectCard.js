import SmartLink from './SmartLink'
import { stegaClean } from 'next-sanity'
import { imageUrl, editAttr } from '@/sanity/lib/image'

export default function ProjectCard({ project: p, learnMore }) {
  return (
    <SmartLink className="card project-card" href={`/projects/${stegaClean(p.slug?.current)}`}>
      <div className="project-img">
        <img src={imageUrl(p.image, '/assets/img/project-bacteria.jpg')} alt={p.image?.alt || stegaClean(p.title)} data-sanity={editAttr(p, 'image')} />
      </div>
      <div className="project-body">
        <span className="meta">{p.category}</span>
        <h3>{p.title}</h3>
        <p>{p.cardDescription}</p>
        <span className="link">{learnMore}</span>
      </div>
    </SmartLink>
  )
}
