import { useEffect, useState } from 'react'
import DashboardHeader from './components/DashboardHeader'
import OverviewSection from './components/OverviewSection'
import StudentsSection from './components/StudentsSection'
import { students as initialStudents } from './data/students'
import type { NavigationLink, SortOption, Student } from './types'
import './App.css'

const navigationLinks: NavigationLink[] = [
  { label: 'Overview', href: '#overview-title' },
  { label: 'Students', href: '#students' },
]

function App() {
  const [students, setStudents] = useState<Student[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('default')
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStudents(initialStudents)
      setIsLoading(false)
    }, 1500)

    return () => window.clearTimeout(timer)
  }, [])

  const matchingStudents = students.filter((student) => {
    const searchText = query.trim().toLowerCase()
    return student.name.toLowerCase().includes(searchText)
      || student.major.toLowerCase().includes(searchText)
  })

  const displayedStudents = [...matchingStudents]

  if (sortBy === 'name') {
    displayedStudents.sort((first, second) => first.name.localeCompare(second.name))
  }

  if (sortBy === 'gpa') {
    displayedStudents.sort((first, second) => second.gpa - first.gpa)
  }

  const averageGpa = students.length === 0
    ? 0
    : students.reduce((total, student) => total + student.gpa, 0) / students.length

  useEffect(() => {
    document.title = `Dashboard -- ${displayedStudents.length} Students`
  }, [displayedStudents.length])

  function handleFavoriteChange(studentId: string, isFavorite: boolean) {
    setFavoriteIds((currentIds) => {
      if (isFavorite && !currentIds.includes(studentId)) {
        return [...currentIds, studentId]
      }

      return isFavorite ? currentIds : currentIds.filter((id) => id !== studentId)
    })
  }

  return (
    <div className="app-shell">
      <DashboardHeader
        title="Student Dashboard"
        tagline="A clear view of your class, all in one place."
        links={navigationLinks}
        favoriteCount={favoriteIds.length}
      />
      <main>
        <OverviewSection studentCount={students.length} averageGpa={averageGpa} />
        <StudentsSection
          students={displayedStudents}
          favoriteIds={favoriteIds}
          isLoading={isLoading}
          query={query}
          onQueryChange={setQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onFavoriteChange={handleFavoriteChange}
        />
      </main>
      <footer className="page-footer">Student Dashboard <span>·</span> Fall 2026</footer>
    </div>
  )
}

Object.assign(App, { propTypes: {} })

export default App
