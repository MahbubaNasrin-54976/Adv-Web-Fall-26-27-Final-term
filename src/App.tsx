import { useEffect } from 'react'
import { useStudents } from './contexts/StudentContext'
import AddStudentForm from './components/AddStudentForm'
import DashboardHeader from './components/DashboardHeader'
import OverviewSection from './components/OverviewSection'
import StudentsSection from './components/StudentsSection'
import type { NavigationLink } from './types'
import './App.css'

const navigationLinks: NavigationLink[] = [
  { label: 'Overview', href: '#overview-title' },
  { label: 'Students', href: '#students' },
]

function App() {
  const { students, visibleStudents } = useStudents()
  const averageGpa = students.length === 0
    ? 0
    : students.reduce((total, student) => total + student.gpa, 0) / students.length

  useEffect(() => {
    document.title = `Dashboard -- ${visibleStudents.length} Students`
  }, [visibleStudents.length])

  return (
    <div className="app-shell">
      <DashboardHeader title="Student Dashboard" tagline="A clear view of your class, all in one place." links={navigationLinks} />
      <main>
        <OverviewSection studentCount={students.length} averageGpa={averageGpa} />
        <AddStudentForm />
        <StudentsSection />
      </main>
      <footer className="page-footer">Student Dashboard <span>·</span> Fall 2026</footer>
    </div>
  )
}

Object.assign(App, { propTypes: {} })

export default App
