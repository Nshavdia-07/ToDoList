// Pure JavaScript modal helpers (no React needed here)

export function openModal(overlay) {
  if (!overlay) return
  overlay.classList.add('modal-open')
  document.body.classList.add('modal-active')
  const input = overlay.querySelector('input, textarea')
  if (input) {
    setTimeout(() => input.focus(), 50)
  }
}

export function closeModal(overlay) {
  if (!overlay) return
  overlay.classList.remove('modal-open')
  document.body.classList.remove('modal-active')
}

export function setupModal(overlay, { onClose } = {}) {
  if (!overlay) return () => {}

  function handleOverlayClick(event) {
    if (event.target === overlay) {
      closeModal(overlay)
      onClose?.()
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape' && overlay.classList.contains('modal-open')) {
      closeModal(overlay)
      onClose?.()
    }
  }

  overlay.addEventListener('click', handleOverlayClick)
  document.addEventListener('keydown', handleKeyDown)

  return () => {
    overlay.removeEventListener('click', handleOverlayClick)
    document.removeEventListener('keydown', handleKeyDown)
  }
}
