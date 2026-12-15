import PropTypes from 'prop-types'
import type { Student } from '../types'
import CourseList from './CourseList'
import StatBadge from './StatBadge'
import StudentIdentity from './StudentIdentity'

type StudentCardProps = Student

export default function StudentCard({ name, id, avatar, gpa, major, courses }: StudentCardProps) {
  return (
    <article className="student-card">
      <StudentIdentity name={name} id={id} avatar={avatar} />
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
} })
