import PropTypes from 'prop-types'
import type { Student } from '../types'
import StudentList from './StudentList'

type StudentsSectionProps = { students: Student[] }

export default function StudentsSection({ students }: StudentsSectionProps) {
  return (
    <section id="students" className="students-section" aria-labelledby="students-title">
      <div className="section-heading">
        <div><p className="eyebrow">YOUR CLASS</p><h2 id="students-title">Students</h2></div>
        <p className="section-note">Meet the students in your program</p>
      </div>
      <StudentList students={students} />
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
} })
