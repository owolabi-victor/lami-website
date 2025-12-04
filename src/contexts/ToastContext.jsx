import { createContext, useContext, useState, useCallback } from 'react'
import { ToastContainer, useToast } from '../components/molecules/Toast'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const { toasts, showToast, removeToast } = useToast()

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  )
}

export function useToastContext() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToastContext must be used within a ToastProvider')
  }
  return context
}

