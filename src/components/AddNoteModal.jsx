import { useEffect, useRef } from 'react'
import { closeModal, openModal, setupModal } from '../modal.js'

function AddNoteModal({ isOpen, noteText, onNoteTextChange, onClose, onSubmit }) {
  const modalRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    function handleClose() {
      closeModal(modalRef.current)
      onClose()
    }

    const cleanup = setupModal(modalRef.current, { onClose: handleClose })

    openModal(modalRef.current)

    return () => {
      cleanup()
      closeModal(modalRef.current)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  function handleClose() {
    closeModal(modalRef.current)
    onClose()
  }

  return (
    <div className="modal-overlay" ref={modalRef}>
      <div className="modal" role="dialog" aria-labelledby="modal-title" aria-modal="true">
        <h2 id="modal-title">NEW NOTE</h2>
        <form onSubmit={onSubmit}>
          <input
            type="text"
            placeholder="Input your note..."
            value={noteText}
            onChange={(e) => onNoteTextChange(e.target.value)}
            autoFocus
          />
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={handleClose}>
              CANCEL
            </button>
            <button type="submit" className="btn-apply">
              APPLY
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddNoteModal
