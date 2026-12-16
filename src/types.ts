export type CourseColor = 'blue' | 'green' | 'orange'

export type Course = {
  name: string
  color: CourseColor
}

export type Student = {
  name: string
  id: string
  avatar: string
  gpa: number
  major: string
  courses: Course[]
}

export type NavigationLink = {
  label: string
  href: string
}

export type SortOption = 'default' | 'name' | 'gpa'
