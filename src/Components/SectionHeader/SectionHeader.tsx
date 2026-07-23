import type { ISectionHeader } from "../../core/Types"
import Button from "../common/Button/Button"
import './SectionHeader.css'
import starlg from "../../assets/icons/star-lg.svg"
import starmd from "../../assets/icons/star-md.svg"
import starsm from "../../assets/icons/star-sm.svg"
const SectionHeader = ({ title, description, badge, SectionClassName }: ISectionHeader) => {
  return (
    <div className={`section-header ${SectionClassName || ""}`}>
      <div className="stars">
        <img src={starlg} alt="" />
        <img src={starmd} alt="" />
        <img src={starsm} alt="" />
      </div>
      <div className="section-header__title-side">
        <h3 className="section-header__title">{title}</h3>
        <h3 className="section-header__description">{description}</h3>
      </div>

      {badge && (

        <div className="section-header__badge-side">
        <Button variant="secondary">{badge}</Button>
      </div>
      )}
    </div>
  )
}

export default SectionHeader
