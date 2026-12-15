import PropTypes from 'prop-types'
import type { NavigationLink } from '../types'

type DashboardHeaderProps = { title: string; tagline: string; links: NavigationLink[] }

export default function DashboardHeader({ title, tagline, links }: DashboardHeaderProps) {
  return (
    <header className="dashboard-header">
      <div>
        <p className="eyebrow">STUDENT PORTAL</p>
        <h1>{title}</h1>
        <p className="tagline">{tagline}</p>
      </div>
      <nav className="navigation" aria-label="Main navigation">
        {links.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}
      </nav>
    </header>
  )
}

Object.assign(DashboardHeader, { propTypes: {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string.isRequired, href: PropTypes.string.isRequired }).isRequired).isRequired,
} })
