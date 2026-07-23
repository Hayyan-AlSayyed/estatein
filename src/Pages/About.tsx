import AboutHero from "../Components/AboutPageComponents/AboutHero/AboutHero"
import { ABOUT_HERO_DATA, ABOUT_STATS_DATA } from "../core/Constants"
import aboutHero from "../assets/imgs/AboutHeroImage.png"

import OurValues from "../Components/AboutPageComponents/AboutHero/OurValues/OurValues"
import OurAchievements from "../Components/AboutPageComponents/OurAchievements/OurAchievements"
import Experience from "../Components/AboutPageComponents/Experience/Experience"
import TeamSection from "../Components/AboutPageComponents/TeamSection/TeamSection"
import ValuedClientsSection from "../Components/AboutPageComponents/ValuedClientsSection/ValuedClientsSection"
const About = () => {
  return (
    <div>
      <AboutHero
        title={ABOUT_HERO_DATA.title}
        description={ABOUT_HERO_DATA.description}
        stats={ABOUT_STATS_DATA}
        className={"about"}
        img={aboutHero} />

      <OurValues />

      <OurAchievements />

      <Experience />

      <TeamSection />

      <ValuedClientsSection />

    </div>
  )
}

export default About

