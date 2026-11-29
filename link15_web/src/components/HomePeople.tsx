import { useState } from 'react'
import { Heart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PEOPLE, categoryLabel } from '../lib/data'
import { profilePhoto } from '../lib/profileImages'
import { useApp } from '../lib/store'
import './HomePeople.css'

const introductions: Record<string, string> = {
  p1: '발표의 핵심이\n잘 전달되도록.',
  p2: '내 프로젝트의 강점을\n발견하는 시간.',
  p3: '외운 문장을 넘어,\n자연스러운 대화로.',
  p4: '내 작업을 바라보는\n또 하나의 시선.',
  p5: '막힌 개념을 풀어가는\n나만의 공부 방법.',
  p6: '중국어도 부담 없이,\n대화부터 시작해요.',
}
const colleagues = PEOPLE

export default function HomePeople() {
  const [selected, setSelected] = useState(colleagues[0].id)
  const person = colleagues.find(candidate => candidate.id === selected) ?? colleagues[0]
  const saved = useApp(state => state.savedPeople.includes(person.id))
  const toggleSaved = useApp(state => state.toggleSavedPerson)
  return <div className="colleague-scroll-chapter"><section className="web-section landing-people colleague-editorial" aria-labelledby="colleague-heading">
    <div className="colleague-feature" id="home-colleague-panel" role="tabpanel" aria-labelledby={'home-colleague-' + person.id}>
      <header className="colleague-heading">
        <h2 id="colleague-heading">함께할 동료를<br/><em>만나보세요.</em></h2>
        <p className="colleague-highlight" key={person.id}>{introductions[person.id]}</p>
        <Link to="/explore">모든 동료 보기</Link>
      </header>
      <div className="colleague-profile">
        <div className="colleague-profile-head" key={person.id + '-head'}>
          <div className="colleague-portrait"><Link to={'/person/' + person.id} aria-label={person.name + ' 프로필 보기'}><img src={profilePhoto(person.id)} alt={person.name + ' 예시 프로필 사진'} width="420" height="420"/></Link></div>
          <div className="colleague-introduction"><span className="colleague-example-badge">예시 프로필</span>
            <span className="colleague-field">{categoryLabel(person.categories[0])}</span>
            <div className="colleague-person"><strong>{person.name}</strong><span>{person.major} · {person.year}</span></div>
            <div className="colleague-rating"><Star size={14} fill="currentColor" aria-hidden="true"/><strong>{person.rating.toFixed(1)}</strong><span>후기 {person.reviewCount}</span></div>
          </div>
        </div>
        <p className="colleague-bio" key={person.id + '-bio'}>{person.bio}</p>
        <div className="colleague-actions">
          <Link to={'/person/' + person.id}>프로필 살펴보기</Link>
          <button type="button" aria-label={person.name + ' 저장'} aria-pressed={saved} onClick={() => toggleSaved(person.id)}><Heart size={18} strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'}/><span>{saved ? '저장됨' : '저장'}</span></button>
        </div>
      </div>
    </div>
    <div className="colleague-selector" role="tablist" aria-label="소개할 동료 선택">
      {colleagues.map(candidate => <button key={candidate.id} id={'home-colleague-' + candidate.id} type="button" role="tab" aria-selected={candidate.id === person.id} aria-controls="home-colleague-panel" tabIndex={candidate.id === person.id ? 0 : -1} onClick={() => setSelected(candidate.id)} onKeyDown={event => {
        const index = colleagues.findIndex(item => item.id === candidate.id)
        const next = event.key === 'ArrowRight' ? (index + 1) % colleagues.length : event.key === 'ArrowLeft' ? (index + colleagues.length - 1) % colleagues.length : event.key === 'Home' ? 0 : event.key === 'End' ? colleagues.length - 1 : -1
        if (next < 0) return
        event.preventDefault()
        setSelected(colleagues[next].id)
        document.getElementById('home-colleague-' + colleagues[next].id)?.focus()
      }}><img src={profilePhoto(candidate.id)} alt="" width="48" height="48" loading="lazy"/><span><strong>{candidate.name}</strong><small>{categoryLabel(candidate.categories[0])}</small></span></button>)}
    </div>
    <small className="colleague-example-note">홈에 소개된 인물·후기·활동 수는 서비스 설명을 위한 예시입니다. 실제 승인된 동료는 ‘동료 찾기’에서 확인해 주세요.</small>
  </section></div>
}
