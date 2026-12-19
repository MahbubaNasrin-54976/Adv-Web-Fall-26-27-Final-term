import { useStudents } from '../contexts/StudentContext'

export default function SearchBar() {
  const { query, setQuery } = useStudents()

  return (
    <label className="search-control">
      <span>Search students</span>
      <input
        type="search"
        value={query}
        placeholder="Name or major..."
        onChange={(event) => setQuery(event.target.value)}
      />
    </label>
  )
}

