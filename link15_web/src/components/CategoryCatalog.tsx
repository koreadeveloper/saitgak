import { forwardRef, useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CATEGORIES } from '../lib/data'
import type { Category } from '../lib/types'
import { categoryEditorial } from '../lib/categoryEditorial'

const CategoryCatalog = forwardRef<HTMLDialogElement, { onDismiss: () => void; onSelect: (category: Category) => boolean }>(function CategoryCatalog({ onDismiss, onSelect }, ref) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous; requestAnimationFrame(onDismiss) }
  }, [open, onDismiss])
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const fields = CATEGORIES.filter(({ key, label }) => {
    const content = [label, categoryEditorial[key].title, categoryEditorial[key].description].join(' ').toLowerCase()
    return terms.every((term) => content.includes(term))
  })
  return <dialog ref={ref} id="category-catalog" className="category-catalog" aria-labelledby="category-catalog-title"
    onToggle={(event) => { const isOpen = event.currentTarget.open; setOpen(isOpen); if (isOpen) setQuery('') }}
    onClose={() => setOpen(false)}
    onClick={(event) => {
      if (event.target !== event.currentTarget) return
      const box = event.currentTarget.getBoundingClientRect()
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) event.currentTarget.close()
    }}>
    <div className="category-catalog-shell">
      <header className="category-catalog-header"><div><h2 id="category-catalog-title">도움 요청 분야</h2></div><form method="dialog"><button type="submit" aria-label="분야 선택 패널 닫기">닫기</button></form></header>
      <div className="category-catalog-search"><Search size={20} aria-hidden="true" /><input id="category-catalog-query" type="search" aria-label="도움 분야 검색" value={query} onChange={(event) => setQuery(event.target.value)} /></div>
      <p className="sr-only" role="status">{query ? `검색 결과 ${fields.length}개` : `${fields.length}개 분야에서 선택`}</p>
      <div className="category-catalog-results">
        {fields.length ? <ul>{fields.map(({ key, label }) => {
          const editorial = categoryEditorial[key]
          return <li key={key}><Link to={'/request?cat=' + key} onClick={(event) => { if (onSelect(key)) event.preventDefault(); event.currentTarget.closest('dialog')?.close() }}>
            <h3>{label}</h3><p>{editorial.description}</p>
          </Link></li>
        })}</ul> : <div className="category-catalog-empty"><p>‘{query}’에 해당하는 분야가 없어요.</p><button type="button" onClick={() => setQuery('')}>모든 분야 보기</button></div>}
      </div>
    </div>
  </dialog>
})
export default CategoryCatalog
