import type { ITeamCard } from '../../../../core/Types'
import './TeamCard.css'
import twitter from '../../../../assets/icons/twitter.png'
import mailBtn from '../../../../assets/icons/mailBtn.png'
const TeamCard = ({ image, title, role }: ITeamCard) => {
  return (
    <div className='team-card p-relative '>
      <div className="image-container ">
        <img src={image} />
      </div>
      <div className='twitter-icon'>
        <img src={twitter} />
      </div>



      <div className="member-info">
        <h3>{title}</h3>
        <p>{role}</p>

      </div>
      <div className="input-form p-relative">
        <input type="text" placeholder='Say Hello 👋' name="" id="" />
        <div className="submit-icon">
          <img src={mailBtn} alt="" />
        </div>
      </div>
    </div>
  )
}

export default TeamCard
