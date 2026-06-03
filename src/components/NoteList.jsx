import NoteItem from './NoteItem'

function NoteList({
  notes,
  editingId,
  editText,
  onToggleComplete,
  onEditTextChange,
  onSaveEdit,
  onStartEdit,
  onDelete,
}) {
  return (
    <ul className="note-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          isEditing={editingId === note.id}
          editText={editText}
          onToggleComplete={onToggleComplete}
          onEditTextChange={onEditTextChange}
          onSaveEdit={onSaveEdit}
          onStartEdit={onStartEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default NoteList
