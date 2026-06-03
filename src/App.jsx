import { useEffect, useState } from 'react'
import AddNoteModal from './components/AddNoteModal'
import EmptyState from './components/EmptyState'
import Fab from './components/Fab'
import Header from './components/Header'
import NoteList from './components/NoteList'
import Toolbar from './components/Toolbar'
import './App.css'

function App() {
  const [notes, setNotes] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [darkMode, setDarkMode] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')
  const [newNoteText, setNewNoteText] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('todo-dark-mode')
    if (savedTheme === 'true') setDarkMode(true)
  }, [])

  useEffect(() => {
    localStorage.setItem('todo-dark-mode', darkMode)
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  function openAddModal() {
    setNewNoteText('')
    setShowAddModal(true)
  }

  function closeAddModal() {
    setShowAddModal(false)
    setNewNoteText('')
  }

  function handleAddNote(event) {
    event.preventDefault()
    const text = newNoteText.trim()
    if (!text) return

    setNotes([...notes, { id: Date.now(), text, completed: false }])
    closeAddModal()
  }

  function toggleComplete(id) {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, completed: !note.completed } : note
      )
    )
  }

  function deleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id))
  }

  function startEdit(note) {
    setEditingId(note.id)
    setEditText(note.text)
  }

  function saveEdit(id) {
    if (editText.trim()) {
      setNotes(
        notes.map((note) =>
          note.id === id ? { ...note, text: editText.trim() } : note
        )
      )
    }
    setEditingId(null)
    setEditText('')
  }

  const visibleNotes = notes.filter((note) => {
    const matchesSearch = note.text
      .toLowerCase()
      .includes(search.toLowerCase())

    if (filter === 'incomplete') return matchesSearch && !note.completed
    if (filter === 'completed') return matchesSearch && note.completed
    return matchesSearch
  })

  return (
    <div className="app">
      <Header />

      <Toolbar
        search={search}
        onSearchChange={setSearch}
        filter={filter}
        onFilterChange={setFilter}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
      />

      {notes.length === 0 ? (
        <EmptyState />
      ) : (
        <NoteList
          notes={visibleNotes}
          editingId={editingId}
          editText={editText}
          onToggleComplete={toggleComplete}
          onEditTextChange={setEditText}
          onSaveEdit={saveEdit}
          onStartEdit={startEdit}
          onDelete={deleteNote}
        />
      )}

      {notes.length > 0 && visibleNotes.length === 0 && (
        <p className="empty">No notes found.</p>
      )}

      <Fab onClick={openAddModal} />

      <AddNoteModal
        isOpen={showAddModal}
        noteText={newNoteText}
        onNoteTextChange={setNewNoteText}
        onClose={closeAddModal}
        onSubmit={handleAddNote}
      />
    </div>
  )
}

export default App
