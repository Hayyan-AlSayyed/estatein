import type { IFcard } from '../../../core/Types'
import './FeatureCard.css'

const FeatureCard = ({ title, icon, description, className }: IFcard) => {
  return (
    <div className={`${className} feature-card`} >
      <div className="title-container">
        <div className="icon-container">
          <img src={icon} alt="" />
        </div>
        <div className="title">
          {title}
        </div>
      </div>
      <div className="desctiption">
        <p>{description}</p>
      </div>
    </div >
  )
}

export default FeatureCard
