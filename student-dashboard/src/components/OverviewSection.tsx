import PropTypes from 'prop-types'
import StatBadge from './StatBadge'

type OverviewSectionProps = { studentCount: number; averageGpa: number }

export default function OverviewSection({ studentCount, averageGpa }: OverviewSectionProps) {
  return (
    <section className="overview-section" aria-labelledby="overview-title">
      <div className="section-heading">
        <div><p className="eyebrow">AT A GLANCE</p><h2 id="overview-title">Overview</h2></div>
        <p className="section-note">A quick look at your class</p>
      </div>
      <div className="summary-stats">
        <StatBadge label="Total students" value={studentCount} />
        <StatBadge label="Class average GPA" value={averageGpa.toFixed(2)} />
      </div>
    </section>
  )
}

Object.assign(OverviewSection, { propTypes: {
  studentCount: PropTypes.number.isRequired,
  averageGpa: PropTypes.number.isRequired,
} })
