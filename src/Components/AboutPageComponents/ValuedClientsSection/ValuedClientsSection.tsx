import { SECTION_HEADER_DATA, VALUED_CLIENTS_DATA } from "../../../core/Constants"
import GenericSlider from "../../common/GenericSlider/GenericSlider"
import SectionHeader from "../../SectionHeader/SectionHeader"
import ValuedClientsCard from "./ValuedClientsCard/ValuedClientsCard"
import './ValuedClientsSection.css'
const ValuedClientsSection = () => {
  return (
    <section className="valued-clients wrapper m-section">
      <SectionHeader title={SECTION_HEADER_DATA.ValuedClients.title} description={SECTION_HEADER_DATA.ValuedClients.description} />

      <div className="valued-cards">


        <GenericSlider totalItems={VALUED_CLIENTS_DATA.length}
          itemsToShow={2}
          mobileViewAllLink="/value"
        >
          {VALUED_CLIENTS_DATA.map((valued) => (
            <ValuedClientsCard duration={valued.duration} key={valued.id} title={valued.title} domain={valued.domain} category={valued.category} id={valued.id} opinion={valued.opinion} />
          ))}
        </GenericSlider>
      </div>
    </section >
  )
}

export default ValuedClientsSection
