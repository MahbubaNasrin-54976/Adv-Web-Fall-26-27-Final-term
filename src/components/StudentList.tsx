import PropTypes from 'prop-types'
import type { Student } from '../types'
import StudentCard from './StudentCard'

type StudentListProps = {
  students: Student[]
  favoriteIds: string[]
  onFavoriteChange: (studentId: string, isFavorite: boolean) => void
}

export default function StudentList({ students, favoriteIds, onFavoriteChange }: StudentListProps) {
  return <div className="student-list">{students.map((student) => <StudentCard key={student.id} {...student} initiallyFavorite={favoriteIds.includes(student.id)} onFavoriteChange={onFavoriteChange} />)}</div>
}

Object.assign(StudentList, { propTypes: {
  students: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    courses: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.oneOf(['blue', 'green', 'orange'] as const).isRequired,
    }).isRequired).isRequired,
  }).isRequired).isRequired,
  favoriteIds: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
  onFavoriteChange: PropTypes.func.isRequired,
} })
