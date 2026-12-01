import { ArrowRight, Search } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import CategoryFilter from '../components/CategoryFilter'
import PeopleTile from '../components/PeopleTile'
import { CATEGORIES, categoryLabel } from '../lib/data'
import { useApp } from '../lib/store'
import { usePeople } from '../lib/people'
import { useAccount } from '../lib/account'
import { useEffect, useState } from 'react'

export default function Explore({ savedOnly = false }: { savedOnly?: boolean }) {
  const PEOPLE = usePeople()
  const user=useAccount(s=>s.user),refresh=useAccount(s=>s.refresh)
  const [refreshError,setRefreshError]=useState('')
  useEffect(()=>{if(user)void refresh().catch(e=>setRefreshError(e.message))},[user?.id,refresh])
  const [params, setParams] = useSearchParams()
  const savedPeople = useApp((state) => state.savedPeople)
  const category = CATEGORIES.find((item) => item.key === params.get('cat'))?.key
  const query = params.get('q') ?? ''
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const people = PEOPLE.filter((person) => {
    if (savedOnly) return savedPeople.includes(person.id)
    const haystack = [person.name, person.major, ...person.tags, ...person.categories.map(categoryLabel)].join(' ').toLowerCase()
    return (!category || person.categories.includes(category)) && terms.every((term) => haystack.includes(term))
  })

  function update(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  return (
    <main className="magazine-section magazine-directory">
      <header className="people-directory-heading">
        <div><h1>{savedOnly ? '저장한 동료' : '동료 찾기'}</h1><p>{savedOnly ? '관심 있는 동료의 프로필을 다시 확인하세요.' : '필요한 분야의 동료를 찾아보세요.'}</p></div>
      </header>
      {refreshError && <p role="alert">{refreshError}</p>}
      {user && <button className="account-text-button" onClick={()=>void refresh().then(()=>setRefreshError('')).catch(e=>setRefreshError(e.message))}>동료 목록 새로고침</button>}
      {!savedOnly && <>
        <label className="magazine-search"><Search size={21} /><input type="search" aria-label="이름, 학과, 도움 분야 검색" placeholder="이름, 학과, 도움 분야 검색" value={query} onChange={(event) => update('q', event.target.value)} /></label>
        <CategoryFilter value={category} onChange={(value) => update('cat', value ?? '')} />
      </>}
      <div className="magazine-directory-count" aria-live="polite">{people.length}명</div>
      {people.length > 0 ? <div className="people-grid">{people.map((person) => <PeopleTile key={person.id} person={person} />)}</div> : (
        <p className="py-8 text-sm text-neutral-600">{savedOnly ? '프로필의 하트를 누르면 여기에 모여요.' : '검색 조건에 맞는 사람이 없어요.'}</p>
      )}
      <Link className={savedOnly ? 'btn-primary mt-8' : 'btn-primary mt-8 help-request-action'} to={savedOnly ? '/explore' : category ? '/request?cat=' + category : '/request'}>
        {savedOnly ? '사람 찾아보기' : '도움 요청하기'} <ArrowRight size={17} />
      </Link>
    </main>
  )
}
