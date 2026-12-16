/* eslint-disable react-refresh/only-export-components */
import PropTypes from 'prop-types'
import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { students as startingStudents } from '../data/students'
import type { SortOption, Student } from '../types'

type StudentContextValue = {
  students: Student[]
  visibleStudents: Student[]
  isLoading: boolean
  query: string
  setQuery: (query: string) => void
  sortBy: SortOption
  setSortBy: (sortBy: SortOption) => void
  favoriteIds: string[]
  toggleFavorite: (studentId: string) => void
  addStudent: (student: Student) => void
  removeStudent: (studentId: string) => void
}

const StudentContext = createContext<StudentContextValue | null>(null)
const STORAGE_KEY = 'student-dashboard-students'

function isStudentList(value: unknown): value is Student[] {
  return Array.isArray(value) && value.every((student) => (
    typeof student.name === 'string'
    && typeof student.id === 'string'
    && typeof student.avatar === 'string'
    && typeof student.gpa === 'number'
    && typeof student.major === 'string'
    && Array.isArray(student.courses)
  ))
}

function readSavedStudents(): Student[] | null {
  if (typeof window === 'undefined') return null

  try {
    const savedStudents = localStorage.getItem(STORAGE_KEY)
    if (!savedStudents) return null

    const parsedStudents: unknown = JSON.parse(savedStudents)
    return isStudentList(parsedStudents) ? parsedStudents : null
  } catch {
    return null
  }
}

export function StudentProvider({ children }: { children: ReactNode }) {
  const [savedStudents] = useState(readSavedStudents)
  const [students, setStudents] = useState<Student[]>(savedStudents ?? [])
  const [isLoading, setIsLoading] = useState(savedStudents === null)
  const [hasLoaded, setHasLoaded] = useState(savedStudents !== null)
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('default')
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])

  useEffect(() => {
    if (savedStudents !== null) return

    const timer = window.setTimeout(() => {
      setStudents(startingStudents)
      setIsLoading(false)
      setHasLoaded(true)
    }, 1500)

    return () => window.clearTimeout(timer)
  }, [savedStudents])

  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
    }
  }, [hasLoaded, students])

  const searchText = query.trim().toLowerCase()
  const visibleStudents = students.filter((student) => (
    student.name.toLowerCase().includes(searchText)
    || student.major.toLowerCase().includes(searchText)
  ))

  if (sortBy === 'name') {
    visibleStudents.sort((first, second) => first.name.localeCompare(second.name))
  }

  if (sortBy === 'gpa') {
    visibleStudents.sort((first, second) => second.gpa - first.gpa)
  }

  function toggleFavorite(studentId: string) {
    setFavoriteIds((currentIds) => currentIds.includes(studentId)
      ? currentIds.filter((id) => id !== studentId)
      : [...currentIds, studentId])
  }

  function addStudent(student: Student) {
    setStudents((currentStudents) => [...currentStudents, student])
  }

  function removeStudent(studentId: string) {
    setStudents((currentStudents) => currentStudents.filter((student) => student.id !== studentId))
    setFavoriteIds((currentIds) => currentIds.filter((id) => id !== studentId))
  }

  const value: StudentContextValue = {
    students,
    visibleStudents,
    isLoading,
    query,
    setQuery,
    sortBy,
    setSortBy,
    favoriteIds,
    toggleFavorite,
    addStudent,
    removeStudent,
  }

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
}

Object.assign(StudentProvider, { propTypes: { children: PropTypes.node.isRequired } })

export function useStudents() {
  const context = useContext(StudentContext)

  if (!context) {
    throw new Error('useStudents must be used inside StudentProvider')
  }

  return context
}
