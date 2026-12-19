import PropTypes from 'prop-types'

type StudentAvatarProps = { initials: string }

export default function StudentAvatar({ initials }: StudentAvatarProps) {
  return <div className="student-avatar" aria-label={`Student initials: ${initials}`}>{initials}</div>
}

Object.assign(StudentAvatar, { propTypes: { initials: PropTypes.string.isRequired } })
