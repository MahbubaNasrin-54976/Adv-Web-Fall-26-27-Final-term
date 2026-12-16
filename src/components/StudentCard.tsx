import PropTypes from 'prop-types'
import { useState } from 'react'
import type { Student } from '../types'
import CourseList from './CourseList'
import StatBadge from './StatBadge'
import StudentIdentity from './StudentIdentity'

type StudentCardProps = Student & {
  initiallyFavorite: boolean
  onFavoriteChange: (studentId: string, isFavorite: boolean) => void
}

export default function StudentCard({ name, id, avatar, gpa, major, courses, initiallyFavorite, onFavoriteChange }: StudentCardProps) {
  const [isFavorite, setIsFavorite] = useState(initiallyFavorite)

  function toggleFavorite() {
    const nextFavoriteState = !isFavorite
    setIsFavorite(nextFavoriteState)
    onFavoriteChange(id, nextFavoriteState)
  }

  return (
    <article className="student-card">
      <div className="student-card-heading">
        <StudentIdentity name={name} id={id} avatar={avatar} />
        <button
          className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`}
          type="button"
          aria-pressed={isFavorite}
          aria-label={`${isFavorite ? 'Remove' : 'Add'} ${name} ${isFavorite ? 'from' : 'to'} favorites`}
          onClick={toggleFavorite}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>
      <p className="student-major"><span>Major</span>{major}</p>
      <StatBadge label="GPA" value={`${gpa.toFixed(2)} / 4.00`} />
      <CourseList courses={courses} />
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
  initiallyFavorite: PropTypes.bool.isRequired,
  onFavoriteChange: PropTypes.func.isRequired,
} })
