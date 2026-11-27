import { useEffect, useRef, useState } from 'react'
import { CATEGORIES } from '../lib/data'
import { useRequestCatalog } from './RequestCatalogProvider'
import type { Category } from '../lib/types'

export default function CategoryFilter({ value, onChange, includeAll = true, moreAfter, onCatalogSelect }: {
  value?: Category
  onChange: (value?: Category) => void
  includeAll?: boolean
  moreAfter?: number
  onCatalogSelect?: (category: Category) => void
}) {
  const { openCatalog } = useRequestCatalog()
  const root = useRef<HTMLDivElement>(null)
  const [compact, setCompact] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(max-width:600px)')
    const update = () => setCompact(media.matches)
    update(); media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  const limit = moreAfter ? (compact ? Math.min(moreAfter, 2) : moreAfter) : CATEGORIES.length
  let visible = CATEGORIES.slice(0, limit)
  const selected = CATEGORIES.find((category) => category.key === value)
  if (selected && !visible.includes(selected)) visible = [...visible.slice(0, -1), selected]
  const remaining = CATEGORIES.filter((category) => !visible.includes(category))
  useEffect(() => {
    const element = root.current
    const selected = element?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (!element || !selected || element.scrollWidth <= element.clientWidth) return
    const delta = selected.getBoundingClientRect().left - element.getBoundingClientRect().left
    element.scrollTo({ left: element.scrollLeft + delta - (element.clientWidth - selected.clientWidth) / 2, behavior: 'instant' })
  }, [value, compact])
  function choose(category?: Category) { onChange(category) }
  return <div className="category-selector">
    <div ref={root} className="category-filter" role="group" aria-label="도움 분야 선택">
      {includeAll && <button type="button" aria-pressed={!value} onClick={() => choose()}>전체</button>}
      {visible.map((category) => <button type="button" key={category.key} data-category={category.key} aria-pressed={value === category.key} onClick={() => choose(category.key)}>{category.label}</button>)}
      {remaining.length > 0 && <button type="button" className="category-more-toggle" aria-haspopup="dialog" aria-controls="category-catalog" onClick={() => openCatalog(onCatalogSelect)}>더보기 <span aria-hidden="true">+</span></button>}
    </div>

  </div>
}
