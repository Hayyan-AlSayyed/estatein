
import FAQSection from "../Components/FAQSection/FAQSection"
import FeaturedProperties from "../Components/FeaturedPropertiesSection/FeaturedProperties"
import Hero from "../Components/Hero/Hero"
import ServicesSection from "../Components/ServicesSection/ServicesSection"
import TestimonialsSection from "../Components/TestimonialsSection/TestimonialsSection"

const Home = () => {
  return (
    <div className="HomePage">
      <Hero />
      <ServicesSection />
      <FeaturedProperties />
      {/* <TestimonialsSection /> */}
      <TestimonialsSection />
      <FAQSection />
    </div>
  )
}

export default Home
