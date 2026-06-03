function Fab({ onClick }) {
  return (
    <button
      type="button"
      className="fab"
      onClick={onClick}
      title="Add note"
      aria-label="Add note"
    >
      +
    </button>
  )
}

export default Fab
