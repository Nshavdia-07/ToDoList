function NoteItem({
  note,
  isEditing,
  editText,
  onToggleComplete,
  onEditTextChange,
  onSaveEdit,
  onStartEdit,
  onDelete,
}) {
  return (
    <li className="note-item">
      <button
        type="button"
        className={`checkbox ${note.completed ? 'checked' : ''}`}
        onClick={() => onToggleComplete(note.id)}
        aria-label="Toggle complete"
      >
        {note.completed && (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <polyline points="5 12 10 17 19 7" fill="none" stroke="currentColor" strokeWidth="3" />
          </svg>
        )}
      </button>

      {isEditing ? (
        <input
          className="edit-input"
          value={editText}
          onChange={(e) => onEditTextChange(e.target.value)}
          onBlur={() => onSaveEdit(note.id)}
          onKeyDown={(e) => e.key === 'Enter' && onSaveEdit(note.id)}
          autoFocus
        />
      ) : (
        <span className={`note-text ${note.completed ? 'done' : ''}`}>
          {note.text}
        </span>
      )}

      <div className="note-actions">
        <button
          type="button"
          className="edit-btn"
          onClick={() => onStartEdit(note)}
          title="Edit"
          aria-label="Edit note"
        >
          <span className="action-icon edit-icon" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="delete-btn"
          onClick={() => onDelete(note.id)}
          title="Delete"
          aria-label="Delete note"
        >
          <span className="action-icon delete-icon" aria-hidden="true" />
        </button>
      </div>
    </li>
  )
}

export default NoteItem
