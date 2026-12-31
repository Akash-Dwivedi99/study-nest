import { Link } from 'react-router-dom'

function Card({ title, description, image, action }) {
  return (
    <article className="study-card">
      <div className={`card-art ${image}`} aria-hidden="true">
        <span className="card-art-spark">✦</span>
      </div>
      <div className="card-content">
        <div>
          <p className="card-label">STUDY ROOM</p>
          <h3>{title}</h3>
          <p className="card-description">{description}</p>
        </div>
        <Link className="card-action" to={action?.to || '/rooms'} aria-label={action?.label || `Explore ${title}`}>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  )
}

export default Card
