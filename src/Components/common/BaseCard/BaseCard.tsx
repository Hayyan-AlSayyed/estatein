import type { ICard } from '../../../core/Types'
import arrow from '../../../assets/icons/arrow.svg'

import './BaseCard.css'
import { Link } from 'react-router-dom'

const BaseCard = ({ title, icon, path = "/", cardClass = "" }: ICard) => {
  return (
    <Link to={path}>
      <div className={`base-card ${cardClass}`} >
        <div className="base-card__icon">
          <img src={icon} alt="" />
        </div>
        <div className="base-card__title">
          <h3>
            {title}
          </h3>
        </div>

        <div className='base-card__path'>
          <img src={arrow} alt="" />
        </div>

      </div >
    </Link>
  )
}

export default BaseCard
