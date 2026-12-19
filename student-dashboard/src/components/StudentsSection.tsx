import { useStudents } from '../contexts/StudentContext'
import LoadingSpinner from './LoadingSpinner'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import StudentList from './StudentList'

export default function StudentsSection() {
  const { visibleStudents, isLoading } = useStudents()

  return (
    <section id="students" className="students-section" aria-labelledby="students-title">
      <div className="section-heading">
        <div><p className="eyebrow">YOUR CLASS</p><h2 id="students-title">Students</h2></div>
        <p className="section-note">Meet the students in your program</p>
      </div>
      <div className="student-tools">
        <SearchBar />
        {!isLoading && <SortControls />}
      </div>
      {isLoading ? <LoadingSpinner /> : visibleStudents.length === 0 ? (
        <p className="empty-state" role="status">No students match your search.</p>
      ) : <StudentList students={visibleStudents} />}
    </section>
  )
}

