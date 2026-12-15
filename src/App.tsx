import DashboardHeader from './components/DashboardHeader'
import OverviewSection from './components/OverviewSection'
import StudentsSection from './components/StudentsSection'
import { students } from './data/students'
import type { NavigationLink } from './types'
import './App.css'

const navigationLinks: NavigationLink[] = [
  { label: 'Overview', href: '#overview-title' },
  { label: 'Students', href: '#students' },
]

function App() {
  const averageGpa = students.reduce((total, student) => total + student.gpa, 0) / students.length

  return (
    <div className="app-shell">
      <DashboardHeader title="Student Dashboard" tagline="A clear view of your class, all in one place." links={navigationLinks} />
      <main>
        <OverviewSection studentCount={students.length} averageGpa={averageGpa} />
        <StudentsSection students={students} />
      </main>
      <footer className="page-footer">Student Dashboard <span>·</span> Fall 2026</footer>
    </div>
  )
}

Object.assign(App, { propTypes: {} })

export default App
