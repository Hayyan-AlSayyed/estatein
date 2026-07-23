import { EXPERIENCE_DATA, SECTION_HEADER_DATA } from "../../../core/Constants"
import SectionHeader from "../../SectionHeader/SectionHeader"
import ExperienceCard from "../ExperienceCard/ExperienceCard"
import "./Experience.css"


const Experience = () => {
  return (

    <section className='experience wrapper m-section'>
      <SectionHeader title={SECTION_HEADER_DATA.Experience.title} description={SECTION_HEADER_DATA.Experience.description} />

      <div className="experience-cards">
        {EXPERIENCE_DATA.map((experience) => (
          <ExperienceCard
            id={experience.id}
            title={experience.title}
            description={experience.description}
          />
        ))}
      </div>
    </section >
  )
}

export default Experience
