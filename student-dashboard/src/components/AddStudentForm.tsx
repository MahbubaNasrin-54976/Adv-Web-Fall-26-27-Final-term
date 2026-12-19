import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useStudents } from '../contexts/StudentContext'
import type { CourseColor } from '../types'

type FormValues = {
  name: string
  id: string
  major: string
  gpa: string
  courses: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const emptyForm: FormValues = { name: '', id: '', major: '', gpa: '', courses: '' }
const courseColors: CourseColor[] = ['blue', 'green', 'orange']

export default function AddStudentForm() {
  const { students, addStudent } = useStudents()
  const [form, setForm] = useState<FormValues>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    if (!successMessage) return

    const timer = window.setTimeout(() => setSuccessMessage(''), 3000)
    return () => window.clearTimeout(timer)
  }, [successMessage])

  function updateField(field: keyof FormValues, value: string) {
    setForm((currentForm) => ({ ...currentForm, [field]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: FormErrors = {}
    const name = form.name.trim()
    const id = form.id.trim()
    const major = form.major.trim()
    const gpa = Number(form.gpa)

    if (!name) nextErrors.name = 'Enter the student name.'
    if (!/^[0-9]+$/.test(id)) nextErrors.id = 'Student ID must contain numbers only.'
    else if (students.some((student) => student.id === id)) nextErrors.id = 'This student ID is already in use.'
    if (!major) nextErrors.major = 'Enter the student major.'
    if (form.gpa.trim() === '' || !Number.isFinite(gpa) || gpa < 0 || gpa > 4) {
      nextErrors.gpa = 'GPA must be between 0 and 4.0.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const initials = name
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()

    const courses = form.courses
      .split(',')
      .map((course) => course.trim())
      .filter(Boolean)
      .map((course, index) => ({ name: course, color: courseColors[index % courseColors.length] }))

    addStudent({ name, id, major, gpa, avatar: initials, courses })
    setForm(emptyForm)
    setErrors({})
    setSuccessMessage(`${name} was added to the dashboard.`)
  }

  return (
    <section className="add-student-section" aria-labelledby="add-student-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">REGISTRATION</p>
          <h2 id="add-student-title">Add a student</h2>
        </div>
        <p className="section-note">New students appear in the dashboard right away</p>
      </div>

      {successMessage && <p className="success-message" role="status">{successMessage}</p>}

      <form className="student-form" noValidate onSubmit={handleSubmit}>
        <label>
          Full name
          <input value={form.name} onChange={(event) => updateField('name', event.target.value)} aria-invalid={Boolean(errors.name)} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </label>
        <label>
          Student ID
          <input inputMode="numeric" value={form.id} onChange={(event) => updateField('id', event.target.value)} aria-invalid={Boolean(errors.id)} />
          {errors.id && <span className="field-error">{errors.id}</span>}
        </label>
        <label>
          Major
          <input value={form.major} onChange={(event) => updateField('major', event.target.value)} aria-invalid={Boolean(errors.major)} />
          {errors.major && <span className="field-error">{errors.major}</span>}
        </label>
        <label>
          GPA
          <input type="number" min="0" max="4" step="0.01" value={form.gpa} onChange={(event) => updateField('gpa', event.target.value)} aria-invalid={Boolean(errors.gpa)} />
          {errors.gpa && <span className="field-error">{errors.gpa}</span>}
        </label>
        <label className="courses-field">
          Courses <span>(comma-separated)</span>
          <input value={form.courses} onChange={(event) => updateField('courses', event.target.value)} placeholder="Web Development, Database Systems" />
        </label>
        <button className="primary-button" type="submit">Add student</button>
      </form>
    </section>
  )
}

