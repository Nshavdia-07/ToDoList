import FilterDropdown from './FilterDropdown'
import SearchBar from './SearchBar'
import ThemeToggle from './ThemeToggle'

function Toolbar({ search, onSearchChange, filter, onFilterChange, darkMode, onToggleTheme }) {
  return (
    <div className="toolbar">
      <SearchBar search={search} onSearchChange={onSearchChange} />

      <div className="toolbar-actions">
        <FilterDropdown filter={filter} onFilterChange={onFilterChange} />
        <ThemeToggle darkMode={darkMode} onToggle={onToggleTheme} />
      </div>
    </div>
  )
}

export default Toolbar
