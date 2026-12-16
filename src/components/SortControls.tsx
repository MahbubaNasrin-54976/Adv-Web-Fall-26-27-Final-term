import PropTypes from 'prop-types'
import type { SortOption } from '../types'

type SortControlsProps = {
  sortBy: SortOption
  onSortChange: (sortBy: SortOption) => void
}

const options: { value: SortOption; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'gpa', label: 'GPA high to low' },
]

export default function SortControls({ sortBy, onSortChange }: SortControlsProps) {
  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <span>Sort by</span>
      {options.map((option) => (
        <button
          key={option.value}
          className={sortBy === option.value ? 'is-selected' : ''}
          type="button"
          aria-pressed={sortBy === option.value}
          onClick={() => onSortChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

Object.assign(SortControls, { propTypes: {
  sortBy: PropTypes.oneOf(['default', 'name', 'gpa'] as const).isRequired,
  onSortChange: PropTypes.func.isRequired,
} })
