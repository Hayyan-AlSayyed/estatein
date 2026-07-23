import { propertiesData, SECTION_HEADER_DATA } from '../../core/Constants'
import GenericSlider from '../common/GenericSlider/GenericSlider'
import SectionHeader from '../SectionHeader/SectionHeader'
import './FeaturedProperties.css'
import PropertyCard from './PropertyCard/PropertyCard'

const FeaturedProperties = () => {
  return (
    <section className='featured-properties-section m-section wrapper'>
      <SectionHeader title={SECTION_HEADER_DATA.FeaturedProperties.title
      } description={SECTION_HEADER_DATA.FeaturedProperties.description} badge={SECTION_HEADER_DATA.FeaturedProperties.badge} />

      <GenericSlider
        totalItems={propertiesData.length}
        mobileViewAllLink="/properties"
        mobileViewAllText="View All Properties"
      >
        {propertiesData.map((item) => (
          <PropertyCard key={item.id} property={item} />
        ))}
      </GenericSlider>

    </section>

  )
}

export default FeaturedProperties
