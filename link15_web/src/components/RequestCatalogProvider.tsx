import { createContext, useCallback, useContext, useRef } from 'react'
import type { ReactNode } from 'react'
import type { Category } from '../lib/types'
import CategoryCatalog from './CategoryCatalog'
import './CategoryCatalog.css'

type CategoryPicker = (category: Category) => void
const RequestCatalogContext = createContext<{ openCatalog: (onSelect?: CategoryPicker) => void } | null>(null)

export function useRequestCatalog() {
  const context = useContext(RequestCatalogContext)
  if (!context) throw new Error('RequestCatalogProvider is required')
  return context
}

export default function RequestCatalogProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const origin = useRef({ url: '', scroll: 0 })
  const picker = useRef<CategoryPicker | undefined>(undefined)
  const openCatalog = useCallback((onSelect?: CategoryPicker) => {
    if (!dialog.current || dialog.current.open) return
    origin.current = { url: window.location.pathname + window.location.search + window.location.hash, scroll: window.scrollY }
    picker.current = onSelect
    dialog.current.showModal()
  }, [])
  const onDismiss = useCallback(() => {
    const url = window.location.pathname + window.location.search + window.location.hash
    if (url === origin.current.url) window.scrollTo({ top: origin.current.scroll, behavior: 'instant' })
    picker.current = undefined
  }, [])
  const onSelect = useCallback((category: Category) => {
    if (!picker.current) return false
    picker.current(category)
    return true
  }, [])
  return <RequestCatalogContext.Provider value={{ openCatalog }}>
    {children}
    <CategoryCatalog ref={dialog} onDismiss={onDismiss} onSelect={onSelect} />
  </RequestCatalogContext.Provider>
}
