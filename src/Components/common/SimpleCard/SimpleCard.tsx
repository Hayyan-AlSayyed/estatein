import type { IBaseCard } from '../../../core/Types'
import './SimpleCard.css'

const SimpleCard = ({ title, description }: IBaseCard) => {
  return (
    <div className='simple-card'>
      <div className="simple-title">
        <h3>{title}</h3>
      </div>
      <div className="simple-description">
        <p>{description}</p>
      </div>
    </div>
  )
}

export default SimpleCard
