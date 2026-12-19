import PropTypes from 'prop-types'
import type { Student } from '../types'
import { useStudents } from '../contexts/StudentContext'
import CourseList from './CourseList'
import StatBadge from './StatBadge'
import StudentIdentity from './StudentIdentity'

type StudentCardProps = Student

export default function StudentCard({ name, id, avatar, gpa, major, courses }: StudentCardProps) {
  const { favoriteIds, toggleFavorite, removeStudent } = useStudents()
  const isFavorite = favoriteIds.includes(id)

  return (
    <article className="student-card">
      <div className="student-card-heading">
        <StudentIdentity name={name} id={id} avatar={avatar} />
        <button
          className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`}
          type="button"
          aria-pressed={isFavorite}
          aria-label={`${isFavorite ? 'Remove' : 'Add'} ${name} ${isFavorite ? 'from' : 'to'} favorites`}
          onClick={() => toggleFavorite(id)}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>
      <p className="student-major"><span>Major</span>{major}</p>
      <StatBadge label="GPA" value={`${gpa.toFixed(2)} / 4.00`} />
      <CourseList courses={courses} />
      <button className="remove-button" type="button" onClick={() => removeStudent(id)}>
        Remove student
      </button>
    </article>
  )
}

Object.assign(StudentCard, { propTypes: {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequired,
    color: PropTypes.oneOf(['blue', 'green', 'orange'] as const).isRequired,
  }).isRequired).isRequired,
} })
