function ThemeToggle({ darkMode, onToggle }) {
  return (
    <button
      type="button"
      className="theme-btn"
      onClick={onToggle}
      title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label="Toggle dark mode"
    >
      <img
        src={darkMode ? '/sun.svg' : '/Vector.svg'}
        alt=""
        className="theme-icon"
      />
    </button>
  )
}

export default ThemeToggle
