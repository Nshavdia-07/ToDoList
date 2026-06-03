import { useEffect, useRef, useState } from 'react'

const filterOptions = [
  { value: 'all', label: 'All' },
  { value: 'completed', label: 'Complete' },
  { value: 'incomplete', label: 'Incomplete' },
]

function FilterDropdown({ filter, onFilterChange }) {
  const [filterOpen, setFilterOpen] = useState(false)
  const filterRef = useRef(null)

  const activeFilter = filterOptions.find((option) => option.value === filter)

  useEffect(() => {
    function handleClickOutside(event) {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setFilterOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function selectFilter(value) {
    onFilterChange(value)
    setFilterOpen(false)
  }

  return (
    <div
      className={`filter-dropdown ${filterOpen ? 'open' : ''}`}
      ref={filterRef}
    >
      <button
        type="button"
        className="filter-toggle"
        onClick={() => setFilterOpen(!filterOpen)}
        aria-expanded={filterOpen}
        aria-haspopup="listbox"
        aria-label="Filter notes"
      >
        {(activeFilter?.label ?? 'All').toUpperCase()}
        <svg className="filter-chevron" viewBox="0 0 12 12" aria-hidden="true">
          <path fill="currentColor" d="M2 4l4 4 4-4" />
        </svg>
      </button>

      {filterOpen && (
        <ul className="filter-menu" role="listbox">
          {filterOptions.map((option) => (
            <li key={option.value} role="option" aria-selected={filter === option.value}>
              <button type="button" onClick={() => selectFilter(option.value)}>
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default FilterDropdown
