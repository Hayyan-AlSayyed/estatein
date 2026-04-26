import { OUR_VALUE_DATA, SECTION_HEADER_DATA } from '../../../../core/Constants'
import FeatureCard from '../../../common/FeatureCard/FeatureCard'
import SectionHeader from '../../../SectionHeader/SectionHeader'
import './OurValues.css'

const OurValues = () => {
  return (
    <section className='our-value wrapper m-section'>
      <SectionHeader title={SECTION_HEADER_DATA.OurValues.title} description={SECTION_HEADER_DATA.OurValues.description} />

      <div className="value-cards">
        {OUR_VALUE_DATA.map((value) => (
          <FeatureCard key={value.id} id={value.id} title={value.title} description={value.description} icon={value.icon} className='value' />
        ))}
      </div>


    </section>
  )
}

export default OurValues
