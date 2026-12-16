import { useStudents } from '../contexts/StudentContext'
import type { SortOption } from '../types'

const options: { value: SortOption; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'gpa', label: 'GPA high to low' },
]

export default function SortControls() {
  const { sortBy, setSortBy } = useStudents()

  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <span>Sort by</span>
      {options.map((option) => (
        <button
          key={option.value}
          className={sortBy === option.value ? 'is-selected' : ''}
          type="button"
          aria-pressed={sortBy === option.value}
          onClick={() => setSortBy(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

