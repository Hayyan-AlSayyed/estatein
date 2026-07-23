import { HERO_DATA, STATS_DATA } from "../../core/Constants"
import './Hero.css'
import HeroImage from '../../assets/imgs/HeroImage.png'
import CircleHero from '../../assets/imgs/CircleHero.png'

import Button from "../common/Button/Button"
const Hero = () => {
  return (
    <section className="hero-section ">
      <div className="hero-wrapper container grid-2-col">
        <div className="hero-content-side">
          <header>
            <h1 className="title-content__title">
              {HERO_DATA.title}
            </h1>
            <p className="title-content__description">{HERO_DATA.description}</p>
          </header>

          <div className="hero-buttons">
            <Button variant="outline">Learn More</Button>
            <Button variant="primary">Browse Properties</Button>
          </div>

          <div className="hero-stats-grid">
            {STATS_DATA.map((stat) => (
              <div key={stat.id} className="stat-item">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-image-side">
          <img src={HeroImage} alt="Modern Building" className="main-hero-img" />
        </div>
      </div>
      <div className="hero-circle">
        <img src={CircleHero} alt="" />
      </div>

      <div className="services-grid">

      </div>


    </section >
  )
}

export default Hero
