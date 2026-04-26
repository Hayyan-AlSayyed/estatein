import { useState } from 'react'
import type { IBaseCard } from '../../../core/Types'
import Button from '../../common/Button/Button'
import './FAQCard.css'

const FAQCard = ({ title, description }: IBaseCard) => {

  const [isExpanded, setIsExpanded] = useState(false)
  const characterLimit = 50;
  const toggleReadMore = () => {
    setIsExpanded(!isExpanded)
  }

  const displayText = isExpanded ? description : description.slice(0, characterLimit) + "...";

  return (
    <div className='faq-card'>
      <div className="faq-card__info">
        <h3 className='faq-card__title'>{title}</h3>
        <p className='faq-card__description'>
          {description.length > characterLimit ? displayText : description}
        </p>
      </div>

      {description.length > characterLimit && (
        <Button variant='outline' onClick={toggleReadMore}>
          {isExpanded ? 'Read Less' : 'Read More'}
        </Button>
      )}
    </div>
  )
}

export default FAQCard
