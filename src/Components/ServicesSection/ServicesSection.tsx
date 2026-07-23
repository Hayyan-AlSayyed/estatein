import { SERVICES_DATA } from '../../core/Constants'
import BaseCard from '../common/BaseCard/BaseCard'
import './ServicesSection.css'

const ServicesSection = () => {
  return (
    <section className='services-section'>


      {SERVICES_DATA.map((service) => (
        <BaseCard
          title={service.title}
          description={service.description}
          icon={service.icon}
          path={service.path}
          cardClass='service-card'
        />
      ))}
    </section>
  )
}

export default ServicesSection
