import './TestimonialCard.css'
import starIcon from '../../../assets/icons/star.png'
import type { IBaseCard } from '../../../core/Types';


const TestimonialCard = ({ rating=1, title, description, customerName, customerLocation, customerImage }: IBaseCard) => {

  const renderStars = () => {
    const stars = [];

    for (let i = 0; i < rating; i++) {
      stars.push(
        <div className="stars-wrapper" key={i}>
          <img src={starIcon} alt="star" className="star-icon" />
        </div>
      );
    }
    return stars;
  };


  return (
    <div className='testimonial-card'>
      <div className="testimonial-rating">
        {renderStars()}
      </div>

      <div className="testimonial-card__info">
        <h3 className='title-info'>{title}</h3>
        <p className='description-info'>{description}</p>
      </div>

      <div className="testimonial-card__footer-info">
        <div className="customerImage">
          <img src={customerImage} />
        </div>
        <div className="customerInfo">
          <h3>{customerName}</h3>
          <p>{customerLocation}</p>
        </div>

      </div>

    </div>
  )
}

export default TestimonialCard
