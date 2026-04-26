import { testimonialsData } from "../core/Constants";
import GenericSlider from "./common/GenericSlider/GenericSlider";
import TestimonialCard from "./TestimonialCard/TestimonialCard";

const TestimonialsSection = () => {
  return (
    <section className="testimonials-section">
      <div className="container">

        {/* نستخدم نفس السلايدر مع تغيير المحتوى فقط */}
        <GenericSlider
          totalItems={testimonialsData.length}
          itemsToShow={3}
          mobileViewAllLink="/testimonials"
          mobileViewAllText="View All Testimonials"
        >
          {testimonialsData.map((test) => (
            <TestimonialCard key={test.id} testimonial={test} />
          ))}
        </GenericSlider>

      </div>
    </section>
  );
};

export default TestimonialsSection
