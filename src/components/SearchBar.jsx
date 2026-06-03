function SearchBar({ search, onSearchChange }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Search note..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search notes"
      />
      <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
        <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" strokeWidth="2" />
      </svg>
    </div>
  )
}

export default SearchBar
