// src/utils/useLoginModal.jsx
import { useState } from 'react'
import AuthModal from '../components/AuthModal.jsx'

export function useLoginModal() {
  const [isOpen, setIsOpen] = useState(false)

  const openModal  = () => setIsOpen(true)
  const closeModal = () => setIsOpen(false)

  const ModalComponent = () =>
    isOpen ? <AuthModal onClose={closeModal} /> : null

  return { openModal, closeModal, ModalComponent }
}