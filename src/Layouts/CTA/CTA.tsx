import { Link } from 'react-router-dom'
import Button from '../../Components/common/Button/Button'
import type { ICard } from '../../core/Types'
import CTAImage1 from "../../assets/imgs/CTA1.png"
import CTAImage2 from "../../assets/imgs/CTA2.png"
import './CTA.css'

const CTA = ({ title, description, path = "" }: ICard) => {
  return (
    <section className='cta-section'>
      <div className="cta-content wrapper">
        <img src={CTAImage2} className='CTA2' />
        <img src={CTAImage1} className='CTA1' />
        <div className="info-side">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <div className="button-side">
          <Button variant='primary' className='CTA-button'>
            <Link to={path}>Explore Properties</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CTA

