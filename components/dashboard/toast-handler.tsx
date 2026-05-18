'use client'

import { useEffect } from 'react'
import { toast } from 'sonner'

interface ToastHandlerProps {
  success?: boolean
  error?: string
  successMessage?: string
}

export function ToastHandler({ success, error, successMessage }: ToastHandlerProps) {
  useEffect(() => {
    if (success) toast.success(successMessage ?? 'Guardado com sucesso!')
    if (error) toast.error(error)
  }, [success, error, successMessage])

  return null
}