import PropTypes from 'prop-types'
import type { CourseColor } from '../types'

type CourseTagProps = { courseName: string; color: CourseColor }

export default function CourseTag({ courseName, color }: CourseTagProps) {
  return <span className={`course-tag ${color}`}>{courseName}</span>
}

Object.assign(CourseTag, { propTypes: {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.oneOf(['blue', 'green', 'orange'] as const).isRequired,
} })
