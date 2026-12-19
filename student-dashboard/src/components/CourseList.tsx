import PropTypes from 'prop-types'
import type { Course } from '../types'
import CourseTag from './CourseTag'

type CourseListProps = { courses: Course[] }

export default function CourseList({ courses }: CourseListProps) {
  return (
    <div className="course-list">
      <h4>Enrolled courses</h4>
      <div>{courses.map((course) => <CourseTag key={course.name} courseName={course.name} color={course.color} />)}</div>
    </div>
  )
}

Object.assign(CourseList, { propTypes: {
  courses: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequired,
    color: PropTypes.oneOf(['blue', 'green', 'orange'] as const).isRequired,
  }).isRequired).isRequired,
} })
