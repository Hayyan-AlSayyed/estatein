import type { IValuedCard } from "../../../../core/Types"
import Button from "../../../common/Button/Button"
import domainImage from '../../../../assets/icons/domain.png'
import categoryImage from '../../../../assets/icons/category.png'
import './ValuedClientsCard.css'

const ValuedClientsCard = ({ title, duration, domain, category, opinion }: IValuedCard) => {
  return (
    <div className="valued-card">
      <div className="title-header">
        <div className="title">
          <p>since <span>{duration}</span></p>
          <h3>{title}</h3>
        </div>
        <div className="website-visit">
          <Button variant="outline" >Visit Website</Button>
        </div>
      </div>

      <div className="domain-category">
        <div className="domain-content">
          <div className="domain">
            <div className="domain-title">
              <img src={domainImage} />
              <span>Domain</span>
            </div>
            <h3>{domain}</h3>
          </div>
          <div className="category">
            <div className="category-title">
              <img src={categoryImage} />
              <span>Category</span>
            </div>
            <h3>{category}</h3>
          </div>
        </div>
      </div>

      <div className="opinion">
        <div className="opinion-title">
          <h3>What They Said 🤗</h3>
        </div>
        <div className="opinion-description">
          <p>{opinion}</p>
        </div>
      </div>
    </div>
  )
}

export default ValuedClientsCard
