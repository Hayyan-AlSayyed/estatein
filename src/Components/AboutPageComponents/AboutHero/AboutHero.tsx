import type { IAboutHero } from '../../../core/Types'
import '../../Hero/Hero.css'
import './AboutHero.css'

const AboutHero = ({ title, description, stats, children, className, img }: IAboutHero) => {
  return (
    <section className={`${className} hero-section`}>
      <div className="hero-wrapper container grid-2-col">
        <div className="hero-content-side">
          <header>
            <h1 className="title-content__title">
              {title}
            </h1>
            <p className="title-content__description">{description}</p>
          </header>

          <div className="hero-buttons">
            {children}
          </div>
          <div className="hero-stats-grid">
            {stats.map((stat) => (
              <div key={stat.id} className="stat-item">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-image-side">
          <img src={img} alt="Modern Building" className="main-hero-img" />
        </div>
      </div>


    </section >
  )
}

export default AboutHero
