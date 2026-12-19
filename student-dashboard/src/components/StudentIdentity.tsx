import PropTypes from 'prop-types'
import StudentAvatar from './StudentAvatar'

type StudentIdentityProps = { name: string; id: string; avatar: string }

export default function StudentIdentity({ name, id, avatar }: StudentIdentityProps) {
  return (
    <div className="student-identity">
      <StudentAvatar initials={avatar} />
      <div><h3>{name}</h3><p className="student-id">ID: {id}</p></div>
    </div>
  )
}

Object.assign(StudentIdentity, { propTypes: {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
} })
