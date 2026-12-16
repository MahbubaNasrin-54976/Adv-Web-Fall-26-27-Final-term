import PropTypes from 'prop-types'
import type { SortOption, Student } from '../types'
import LoadingSpinner from './LoadingSpinner'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import StudentList from './StudentList'

type StudentsSectionProps = {
  students: Student[]
  favoriteIds: string[]
  isLoading: boolean
  query: string
  onQueryChange: (query: string) => void
  sortBy: SortOption
  onSortChange: (sortBy: SortOption) => void
  onFavoriteChange: (studentId: string, isFavorite: boolean) => void
}

export default function StudentsSection({ students, favoriteIds, isLoading, query, onQueryChange, sortBy, onSortChange, onFavoriteChange }: StudentsSectionProps) {
  return (
    <section id="students" className="students-section" aria-labelledby="students-title">
      <div className="section-heading">
        <div><p className="eyebrow">YOUR CLASS</p><h2 id="students-title">Students</h2></div>
        <p className="section-note">Meet the students in your program</p>
      </div>
      <div className="student-tools">
        <SearchBar query={query} onQueryChange={onQueryChange} />
        {!isLoading && <SortControls sortBy={sortBy} onSortChange={onSortChange} />}
      </div>
      {isLoading ? <LoadingSpinner /> : students.length === 0 ? (
        <p className="empty-state" role="status">No students match your search.</p>
      ) : <StudentList students={students} favoriteIds={favoriteIds} onFavoriteChange={onFavoriteChange} />}
    </section>
  )
}

Object.assign(StudentsSection, { propTypes: {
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
  isLoading: PropTypes.bool.isRequired,
  query: PropTypes.string.isRequired,
  onQueryChange: PropTypes.func.isRequired,
  sortBy: PropTypes.oneOf(['default', 'name', 'gpa'] as const).isRequired,
  onSortChange: PropTypes.func.isRequired,
  onFavoriteChange: PropTypes.func.isRequired,
} })
