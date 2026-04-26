import { SECTION_HEADER_DATA, TEAM_DATA } from '../../../core/Constants'
import SectionHeader from '../../SectionHeader/SectionHeader'
import TeamCard from './TeamCard/TeamCard'
import './TeamSection.css'

const TeamSection = () => {
  return (
    <section className='team-section wrapper m-section'>
      <SectionHeader title={SECTION_HEADER_DATA.Team.title} description={SECTION_HEADER_DATA.Team.description} />

      <div className="team-members">
        {TEAM_DATA.map((member) => (
          <TeamCard role={member.role} image={member.image} id={member.id} title={member.title} />
        ))}
      </div>
    </section>
  )
}

export default TeamSection
