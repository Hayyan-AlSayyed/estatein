import type { IBaseCard } from '../../../core/Types'
import './ExperienceCard.css'

const ExperienceCard = ({ title, description, id }: IBaseCard) => {
  return (
    <div className='experience-card'>
      <div className="step-label">
        <p>step 0<span>{id}</span></p>
      </div>

      <div className="card-content">
        <div className="card-title">
          <h3>{title}</h3>
        </div>

        <div className="card-description">
          <p>{description}</p>
        </div>
      </div>

    </div>
  )
}

export default ExperienceCard
