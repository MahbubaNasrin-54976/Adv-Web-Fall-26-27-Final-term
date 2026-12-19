import PropTypes from 'prop-types'
import { useStudents } from '../contexts/StudentContext'
import { useTheme } from '../contexts/ThemeContext'
import type { NavigationLink } from '../types'

type DashboardHeaderProps = { title: string; tagline: string; links: NavigationLink[] }

export default function DashboardHeader({ title, tagline, links }: DashboardHeaderProps) {
  const { favoriteIds } = useStudents()
  const { theme, toggleTheme } = useTheme()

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
      <div className="favorite-summary" aria-live="polite">
        <span aria-hidden="true">♥</span>
        <strong>{favoriteIds.length}</strong>
        <span>Favorites</span>
      </div>
      <button className="theme-toggle" type="button" onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'dark' : 'light'} mode
      </button>
    </header>
  )
}

Object.assign(DashboardHeader, { propTypes: {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string.isRequired, href: PropTypes.string.isRequired }).isRequired).isRequired,
} })
