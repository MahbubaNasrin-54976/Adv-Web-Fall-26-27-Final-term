import PropTypes from 'prop-types'

type SearchBarProps = {
  query: string
  onQueryChange: (query: string) => void
}

export default function SearchBar({ query, onQueryChange }: SearchBarProps) {
  return (
    <label className="search-control">
      <span>Search students</span>
      <input
        type="search"
        value={query}
        placeholder="Name or major..."
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </label>
  )
}

Object.assign(SearchBar, { propTypes: {
  query: PropTypes.string.isRequired,
  onQueryChange: PropTypes.func.isRequired,
} })
