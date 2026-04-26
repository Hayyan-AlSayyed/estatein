import type { IStats } from "../../core/Types"

const StatCard = ({ value, desc }: IStats) => {
  return (
    <div className="stat-card">
      <h3 className="stat-card__value">{value}</h3>
      <p className="stat-card__desc">{desc}</p>
    </div>
  )
}

export default StatCard
