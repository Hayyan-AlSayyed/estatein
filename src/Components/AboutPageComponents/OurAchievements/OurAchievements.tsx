import { OUR_ACHIEVEMENTS_DATA, SECTION_HEADER_DATA } from '../../../core/Constants'
import SimpleCard from '../../common/SimpleCard/SimpleCard'
import SectionHeader from '../../SectionHeader/SectionHeader'
import './OurAchievements.css'

const OurAchievements = () => {
  return (
    <section className='our-achievements wrapper m-section'>
      <SectionHeader title={SECTION_HEADER_DATA.OurAchievements.title} description={SECTION_HEADER_DATA.OurAchievements.description} />

      <div className="our-achievements-cards">
        {OUR_ACHIEVEMENTS_DATA.map((achivement) => (
          <SimpleCard key={achivement.id} id={achivement.id} description={achivement.description} title={achivement.title} />
        ))}
      </div>

    </section>
  )
}

export default OurAchievements
