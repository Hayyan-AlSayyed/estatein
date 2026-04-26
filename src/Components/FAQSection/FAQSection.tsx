import 'react'
import SectionHeader from '../SectionHeader/SectionHeader'
import { FAQ_DATA, SECTION_HEADER_DATA } from '../../core/Constants'
import FAQCard from './FAQCard/FAQCard'
import GenericSlider from '../common/GenericSlider/GenericSlider'

const FAQSection = () => {
  return (
    <section className='faq-section m-section wrapper'>
      <SectionHeader title={SECTION_HEADER_DATA.FAQ.title
      } description={SECTION_HEADER_DATA.FAQ.description} badge={SECTION_HEADER_DATA.FAQ.badge} />

      <GenericSlider totalItems={FAQ_DATA.length}
        mobileViewAllLink="/faq"
        mobileViewAllText="View All FAQ’s"
      >
        {FAQ_DATA.map((faq) => (
          <FAQCard key={faq.id} title={faq.title} description={faq.description} id={faq.id} />
        ))}
      </GenericSlider>
    </section>
  )
}

export default FAQSection
