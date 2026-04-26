import { SECTION_HEADER_DATA, testimonialsData } from "../../core/Constants"
import GenericSlider from "../common/GenericSlider/GenericSlider"
import SectionHeader from "../SectionHeader/SectionHeader"
import TestimonialCard from "./TestimonialCard/TestimonialCard"
import "./TestimonialsSection.css"
const TestimonialsSection = () => {
  return (
    <section className="testimonials-section m-section wrapper">
      <SectionHeader title={SECTION_HEADER_DATA.TestimonialsHeader.title
      } description={SECTION_HEADER_DATA.TestimonialsHeader.description} badge={SECTION_HEADER_DATA.TestimonialsHeader.badge} />
      <GenericSlider
        totalItems={testimonialsData.length}
        mobileViewAllLink="/Testimonials"
        mobileViewAllText="View All Testimonials"
      >
        {testimonialsData.map((testimonial) => (
          <TestimonialCard
            key={testimonial.id}
            id={testimonial.id}
            rating={testimonial.rating}
            title={testimonial.title}
            description={testimonial.description}
            customerName={testimonial.customerName}
            customerLocation={testimonial.customerLocation}
            customerImage={testimonial.customerImage}

          />
        ))}
      </GenericSlider>
    </section>
  )
}

export default TestimonialsSection
