import PropTypes from 'prop-types'
import './App.css'

type Course = {
  name: string
  color: 'blue' | 'green' | 'orange'
}

type Student = {
  name: string
  id: string
  avatar: string
  gpa: number
  major: string
  courses: Course[]
}

const students: Student[] = [
  { name: 'Mr. Cat', id: '23-54955-3', avatar: 'MC', gpa: 3.92, major: 'Information Systems', courses: [{ name: 'Data Mining', color: 'blue' }, { name: 'Web technologies', color: 'green' }] },
  { name: 'Miss. ABC', id: '23-26101-2', avatar: 'AB', gpa: 3.68, major: 'Software Engineering', courses: [{ name: 'Web technologies', color: 'green' }, { name: 'Discrete Math', color: 'orange' }] },
  { name: 'Mr. DEG', id: '23-26098-1', avatar: 'DG', gpa: 3.84, major: 'Information Systems', courses: [{ name: 'Machine Learning', color: 'blue' }, { name: 'Introduction to Database ', color: 'orange' }] },
  { name: 'Mr. HIJ', id: '24-26112-2', avatar: 'HJ', gpa: 3.51, major: 'Information Systems', courses: [{ name: 'Data Structures', color: 'blue' }, { name: 'Introduction to Database', color: 'green' }] },
]

function checkProps(name: string, rules: object, props: object) {
  PropTypes.checkPropTypes(rules, props, 'prop', name)
}

function DashboardHeader({ title, tagline, links }: { title: string; tagline: string; links: string[] }) {
  const props = { title, tagline, links }
  checkProps('DashboardHeader', { title: PropTypes.string.isRequired, tagline: PropTypes.string.isRequired, links: PropTypes.arrayOf(PropTypes.string).isRequired }, props)

  return (
    <header className="header">
      <div className="header-title">
        <h1>{title}</h1>
        <p>{tagline}</p>
      </div>
      <nav aria-label="Dashboard navigation">
        {links.map((link) => <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>)}
      </nav>
    </header>
  )
}

function StatBadge({ label, value }: { label: string; value: string }) {
  const props = { label, value }
  checkProps('StatBadge', { label: PropTypes.string.isRequired, value: PropTypes.string.isRequired }, props)

  return <div className="stat"><span>{label}</span><strong>{value}</strong></div>
}

function CourseTag({ courseName, color }: { courseName: string; color: Course['color'] }) {
  const props = { courseName, color }
  checkProps('CourseTag', { courseName: PropTypes.string.isRequired, color: PropTypes.oneOf(['blue', 'green', 'orange']).isRequired }, props)

  return <span className={`course-tag ${color}`}>{courseName}</span>
}

function StudentCard({ name, id, avatar, gpa, major, courses }: Student) {
  const props = { name, id, avatar, gpa, major, courses }
  checkProps('StudentCard', {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    courses: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      color: PropTypes.oneOf(['blue', 'green', 'orange']).isRequired,
    })).isRequired,
  }, props)

  return (
    <article className="student-card">
      <div className="student-heading">
        <div className="avatar">{avatar}</div>
        <div><h3>{name}</h3><p className="muted">ID: {id}</p></div>
      </div>
      <p>Major: {major}</p>
      <StatBadge label="GPA" value={`${gpa.toFixed(2)} / 4.00`} />
      <div className="courses">
        <h4>Enrolled courses</h4>
        {courses.map((course) => <CourseTag key={course.name} courseName={course.name} color={course.color} />)}
      </div>
    </article>
  )
}

function App() {
  checkProps('App', {}, {})
  const averageGpa = students.reduce((sum, student) => sum + student.gpa, 0) / students.length

  return (
    <div className="app">
      <DashboardHeader title="Student Dashboard" tagline="Administrator" links={['Overview', 'Students', 'Courses']} />
      <main>
        <h2>Overview</h2>
        <p className="intro">A simple summary of your students.</p>
        <section className="summary" aria-label="Student summary">
          <StatBadge label="Total students" value={String(students.length)} />
          <StatBadge label="Average GPA" value={averageGpa.toFixed(2)} />
        </section>
        <section id="students">
          <h2>Students</h2>
          <div className="student-list">
            {students.map((student) => <StudentCard key={student.id} {...student} />)}
          </div>
        </section>
      </main>
    </div>
  )
}

Object.assign(DashboardHeader, { propTypes: {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(PropTypes.string).isRequired,
} })
Object.assign(StatBadge, { propTypes: { label: PropTypes.string.isRequired, value: PropTypes.string.isRequired } })
Object.assign(CourseTag, { propTypes: { courseName: PropTypes.string.isRequired, color: PropTypes.oneOf(['blue', 'green', 'orange']).isRequired } })
Object.assign(StudentCard, { propTypes: {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(PropTypes.shape({ name: PropTypes.string.isRequired, color: PropTypes.oneOf(['blue', 'green', 'orange']).isRequired })).isRequired,
} })
Object.assign(App, { propTypes: {} })

export default App
