import { useCallback, useEffect, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CATEGORIES } from '../lib/data'
import { categoryEditorial } from '../lib/categoryEditorial'
import { categoryPrompts } from '../lib/categoryCards'
import { useRequestCatalog } from './RequestCatalogProvider'
import './CategoryShelf.css'

export default function CategoryShelf() {
  const { openCatalog } = useRequestCatalog()
  const rail = useRef<HTMLUListElement>(null)
  const [position, setPosition] = useState({ overflow: false, start: true, end: false, progress: 0 })
  const update = useCallback(() => {
    const element = rail.current
    if (!element) return
    setPosition({ overflow: element.scrollWidth > element.clientWidth + 2, start: element.scrollLeft < 2, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2, progress: Math.round(element.scrollLeft / Math.max(1, element.scrollWidth - element.clientWidth) * 1000) })
  }, [])
  useEffect(() => {
    const element = rail.current
    if (!element) return
    const observer = new ResizeObserver(update)
    observer.observe(element)
    update()
    return () => observer.disconnect()
  }, [update])
  function move(direction: number) {
    const element = rail.current
    if (!element) return
    const gap = parseFloat(getComputedStyle(element).columnGap) || 16
    const width = (element.firstElementChild?.getBoundingClientRect().width ?? element.clientWidth) + gap
    const count = Math.max(1, Math.floor((element.clientWidth + gap) / width))
    element.scrollBy({ left: direction * width * count, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  return <section id="fields" className="web-section category-editorial" aria-labelledby="category-shelf-title">
    <div className="category-shelf-heading"><div><h2 id="category-shelf-title">도움 요청 분야</h2><p>분야를 선택하고 질문을 남겨보세요.</p></div>
      {position.overflow && <div className="category-shelf-paging"><button type="button" disabled={position.start} aria-label="이전 분야 보기" aria-controls="category-shelf-list" onClick={() => move(-1)}>이전</button><button type="button" disabled={position.end} aria-label="다음 분야 보기" aria-controls="category-shelf-list" onClick={() => move(1)}>다음</button></div>}
    </div>
    <ul id="category-shelf-list" ref={rail} className="category-shelf-list" style={{ gridTemplateColumns: `repeat(${Math.ceil(CATEGORIES.length / 2)}, var(--card-width)) 64px` }} onScroll={update} tabIndex={0} aria-label="도움 요청 분야">
      {CATEGORIES.map(({ key, label }) => <li key={key} data-field={key}><Link to={'/request?cat=' + key} className="category-editorial-link" aria-label={label + ' 도움 요청 작성'}>
        <img className="category-card-photo" src={categoryEditorial[key].image} alt="" loading="lazy" decoding="async" /><h3>{label}</h3><div className="category-photo-tags">{categoryPrompts[key].tags.map(tag => <span key={tag}>#{tag.replaceAll(' ', '')}</span>)}</div>
      </Link></li>)}
      <li className="category-shelf-more"><button type="button" aria-label="모든 분야 보기" title="모든 분야 보기" aria-haspopup="dialog" aria-controls="category-catalog" onClick={() => openCatalog()}><Plus size={28} strokeWidth={1.4} aria-hidden="true" /></button></li>
    </ul>
    {position.overflow && <input className="category-shelf-scrollbar" type="range" min="0" max="1000" value={position.progress} aria-label="도움 분야 가로 스크롤" aria-controls="category-shelf-list" onChange={event => {
      const element = rail.current
      if (!element) return
      element.scrollLeft = (element.scrollWidth - element.clientWidth) * Number(event.target.value) / 1000
      update()
    }} />}
  </section>
}
